// getFixedTermOrder.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getFixedTermOrder = {
  name: 'getFixedTermOrder',
  description: "Query fixed term order history. Supports cursor-based pagination.\n\n**Notes:**\n- When querying by `productId`, `category` must also be provided\n- Returns all order types if `orderType` is not specified\n\n**Rate limit:** 10 req/s (UID)",
  inputSchema: z.object({
    orderType: z.enum(["Stake", "Redeem", "Reinvest"]).optional(),
    productId: z.string().optional(),
    category: z.enum(["FixedTermSaving", "FundPool", "FundPoolPremium"]).optional(),
    orderId: z.string().optional(),
    startTime: z.number().int().optional(),
    endTime: z.number().int().optional(),
    limit: z.number().int().min(1).max(50).optional().meta({ default: 20 }),
    cursor: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/earn/fixed-term/order", input, context);
  },
};
