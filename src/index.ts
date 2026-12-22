import { checkIntegrityAtStartup } from './version-check.js';

try {
  await checkIntegrityAtStartup();
  const { startServer } = await import('./server.js');
  await startServer();
} catch (err) {
  console.error('[trading-mcp] Startup failed:', err instanceof Error ? err.message : String(err));
  process.exit(1);
}
