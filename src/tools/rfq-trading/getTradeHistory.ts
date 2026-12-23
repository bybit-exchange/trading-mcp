// getTradeHistory.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getTradeHistory = {
  name: 'getTradeHistory',
  description: "Query RFQ trade execution history with optional filtering by IDs, trader type, and status.\nSupports cursor-based pagination. Results include detailed per-leg execution information.\n\nField query priority: rfqId > rfqLinkId, quoteId > quoteLinkId.\nThe `rfqLinkId` and `quoteLinkId` parameters restrict results to the last 3 months.\n\n**Rate Limit:** 50 requests per second.\n\nAgent hint: Use this to check trade execution results after calling Execute Quote.\nContains detailed per-leg info including orderId, execFee, markPrice, and rejection details.\nrfqLinkId and quoteLinkId only search the last 3 months.\nTradFi: use category=spot for xStock execution records, category=linear for equity/commodity perpetual executions.",
  inputSchema: z.object({
    rfqId: z.string().optional(),
    rfqLinkId: z.string().optional(),
    quoteId: z.string().optional(),
    quoteLinkId: z.string().optional(),
    traderType: z.enum(["quote", "request"]).optional().meta({ default: "quote" }),
    status: z.enum(["Filled", "Failed"]).optional(),
    limit: z.number().int().min(1).max(100).optional().meta({ default: 50 }),
    cursor: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/rfq/trade-list", input, context);
  },
};
