// getIsolatedCollateralRatio.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getIsolatedCollateralRatio = {
  name: 'getIsolatedCollateralRatio',
  description: "Returns current-site collateral ratios for enabled margin currencies with\nan isolated collateral ratio configured. Omit `currency` or pass an empty\nstring to query all qualifying currencies. A non-empty value is converted\nto uppercase before exact matching. An unmatched currency returns an\nempty list.\n\nAgent hint: Availability: currently verified on Bybit Testnet (BYBIT_TESTNET=true).",
  inputSchema: z.object({
    currency: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.get("/v5/spot-margin-trade/isolatedCollateral", input, context);
  },
};
