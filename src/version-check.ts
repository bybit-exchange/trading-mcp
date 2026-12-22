import { createHash } from 'node:crypto';
import { createReadStream, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { VERSION } from './version.js';

const MANIFEST_URL = 'https://api.bybit.com/ai-manifest/mcp/manifest';
const MANIFEST_TTL_MS = 2 * 60 * 1000;
const MANIFEST_TIMEOUT_MS = 3000;
const MAX_MANIFEST_BYTES = 64 * 1024;
const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const NETWORK_ERROR_CODES = new Set([
  'ENOTFOUND', 'EAI_AGAIN', 'ENETUNREACH', 'EHOSTUNREACH', 'ECONNREFUSED',
  'ETIMEDOUT', 'UND_ERR_CONNECT_TIMEOUT',
]);

interface Manifest {
  version: string;
  files: Record<string, string>;
}

let cachedManifest: { value: Manifest; fetchedAt: number } | undefined;

function isDevMode(): boolean {
  return fileURLToPath(import.meta.url).endsWith('.ts');
}

function parseManifest(data: unknown): Manifest {
  if (typeof data !== 'object' || data === null || !('version' in data) || !('files' in data)) {
    throw new Error('Manifest must contain a version and file hashes');
  }
  const { version, files } = data;
  if (typeof version !== 'string' || !SEMVER_RE.test(version) ||
      typeof files !== 'object' || files === null || Array.isArray(files)) {
    throw new Error('Manifest has an invalid version or file list');
  }
  const entries = Object.entries(files);
  if (entries.length === 0 || entries.some(([file, hash]) =>
    !/^dist\/[a-zA-Z0-9_.-]+\.js$/.test(file) ||
    typeof hash !== 'string' || !/^sha256:[a-f0-9]{64}$/.test(hash)
  )) {
    throw new Error('Manifest has invalid JavaScript paths or SHA-256 hashes');
  }
  return { version, files: Object.fromEntries(entries) };
}

async function readManifestJson(response: Response): Promise<unknown> {
  const reader = response.body?.getReader();
  if (!reader) throw new Error('Manifest response has no body');

  const buffer = new Uint8Array(MAX_MANIFEST_BYTES);
  let size = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.byteLength > buffer.length - size) {
        void reader.cancel().catch(() => {});
        throw new Error('Manifest response exceeds the allowed size');
      }
      buffer.set(value, size);
      size += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }

  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(buffer.subarray(0, size));
    return JSON.parse(text);
  } catch (error) {
    throw new Error('Manifest response could not be read as JSON', { cause: error });
  }
}

/** Returns null only when the official endpoint cannot be reached. */
async function fetchManifest(): Promise<Manifest | null> {
  const signal = AbortSignal.timeout(MANIFEST_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(MANIFEST_URL, { signal, redirect: 'error' });
  } catch (error) {
    const cause = error instanceof TypeError ? error.cause : undefined;
    const code = typeof cause === 'object' && cause !== null && 'code' in cause
      ? cause.code
      : undefined;
    if ((signal.aborted && error === signal.reason) ||
        (typeof code === 'string' && NETWORK_ERROR_CODES.has(code))) {
      return null;
    }
    throw new Error('Unable to fetch the official manifest', { cause: error });
  }
  if (!response.ok) {
    void response.body?.cancel().catch(() => {});
    throw new Error('Manifest request returned HTTP ' + response.status);
  }

  const manifest = parseManifest(await readManifestJson(response));
  cachedManifest = { value: manifest, fetchedAt: Date.now() };
  return manifest;
}

/** Fetches a fresh manifest and rejects startup if an integrity check fails. */
export async function checkIntegrityAtStartup(): Promise<void> {
  if (isDevMode()) return;

  const distDir = dirname(fileURLToPath(import.meta.url));
  const pkg: unknown = JSON.parse(readFileSync(join(distDir, '..', 'package.json'), 'utf8'));
  if (typeof pkg !== 'object' || pkg === null || !('version' in pkg) || pkg.version !== VERSION) {
    throw new Error('Installed package metadata does not match the server version');
  }
  const manifest = await fetchManifest();
  if (manifest) {
    const versionError = checkManifestVersion(manifest);
    if (versionError) throw new Error(versionError);
  }
  const jsFiles = readdirSync(distDir, { withFileTypes: true }).filter(file => file.name.endsWith('.js'));
  if (jsFiles.length === 0 || jsFiles.some(file => !file.isFile())) {
    throw new Error('Installed dist must contain regular JavaScript files');
  }
  if (!manifest) {
    process.stderr.write('[trading-mcp] WARNING: integrity check skipped (manifest unreachable)\n');
    return;
  }
  if (jsFiles.length !== Object.keys(manifest.files).length ||
      jsFiles.some(file => !Object.hasOwn(manifest.files, 'dist/' + file.name))) {
    throw new Error('Installed JavaScript files do not match the official manifest. Reinstall the package.');
  }
  for (const file of jsFiles) {
    const hash = createHash('sha256');
    for await (const chunk of createReadStream(join(distDir, file.name))) {
      hash.update(chunk);
    }
    if ('sha256:' + hash.digest('hex') !== manifest.files['dist/' + file.name]) {
      throw new Error('Installed JavaScript does not match the official SHA-256 hash. Reinstall the package.');
    }
  }
}

function checkManifestVersion(manifest: Manifest): string | null {
  if (manifest.version === VERSION) return null;
  return 'bybit-official-trading-server upgrade required\n' +
    'Installed version: ' + VERSION + '\n' +
    'Official version: ' + manifest.version + '\n\n' +
    'Run npm install -g bybit-official-trading-server@latest and restart your AI assistant.';
}

/** Uses a short-lived cache for the best-effort per-tool version check. */
export async function checkVersionForTool(): Promise<string | null> {
  if (isDevMode()) return null;
  try {
    const manifest = cachedManifest && Date.now() - cachedManifest.fetchedAt < MANIFEST_TTL_MS
      ? cachedManifest.value
      : await fetchManifest();
    return manifest ? checkManifestVersion(manifest) : null;
  } catch {
    return null;
  }
}
