// getCryptoLoanFixedBorrowOrderInfo.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getCryptoLoanFixedBorrowOrderInfo = {
  name: 'getCryptoLoanFixedBorrowOrderInfo',
  description: "Query borrow order details and history.\n\n**Rate limit:** 5 requests per UID",
  inputSchema: z.object({
    positionId: z.string().optional(),
    orderId: z.string().optional(),
    orderCurrency: z.string().optional(),
    state: z.string().optional(),
    term: z.string().optional(),
    limit: z.number().int().optional(),
    cursor: z.number().int().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/crypto-loan-fixed/borrow-order-info", input, context);
  },
};
