// getIsolatedPositionTiers.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getIsolatedPositionTiers = {
  name: 'getIsolatedPositionTiers',
  description: "Returns effective isolated position tiers for the current site. Omit\n`symbol` or pass an empty string to query all configured trading pairs.\nA non-empty value is matched exactly and is case-sensitive. An unmatched\nsymbol returns an empty list.\n\nAgent hint: Availability: currently verified on Bybit Testnet (BYBIT_TESTNET=true).",
  inputSchema: z.object({
    symbol: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.get("/v5/spot-margin-trade/isolatedMarginTier", input, context);
  },
};
