// queryFixedBorrowMarket.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const queryFixedBorrowMarket = {
  name: 'queryFixedBorrowMarket',
  description: "Query the fixed-rate borrow market (supply order book) to see available lending offers.\n\n**Rules:**\n- `orderCurrency` is required\n- Results can be sorted by annual rate (`apy`), term (`term`), or available quantity (`quantity`)\n- Default sort is ascending; set `sort` to `1` for descending\n- Maximum 100 results per request\n- Unified account only\n\n**Service:** bizasset-uta-loan-prod",
  inputSchema: z.object({
    orderCurrency: z.string(),
    term: z.string().optional(),
    orderBy: z.enum(["apy", "term", "quantity"]),
    sort: z.enum(["0", "1"]).optional().meta({ default: "0" }),
    limit: z.number().int().optional().meta({ default: 10 }),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/spot-margin-trade/fixedborrow-order-quote", input, context);
  },
};
