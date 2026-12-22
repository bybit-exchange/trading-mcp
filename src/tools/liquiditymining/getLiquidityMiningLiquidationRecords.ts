// getLiquidityMiningLiquidationRecords.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getLiquidityMiningLiquidationRecords = {
  name: 'getLiquidityMiningLiquidationRecords',
  description: "Query liquidation records for Liquidity Mining positions with cursor-based pagination.\n\n**Rate Limit:** 10 req/s (UID)",
  inputSchema: z.object({
    baseCoin: z.string().optional(),
    quoteCoin: z.string().optional(),
    startTime: z.number().int().optional(),
    endTime: z.number().int().optional(),
    limit: z.number().int().min(1).max(50).optional().meta({ default: 20 }),
    cursor: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/earn/liquidity-mining/liquidation-records", input, context);
  },
};
