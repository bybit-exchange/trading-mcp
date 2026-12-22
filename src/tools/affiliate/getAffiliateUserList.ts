// getAffiliateUserList.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getAffiliateUserList = {
  name: 'getAffiliateUserList',
  description: "Query the list of all direct client users under the current affiliate account.\nSupports cursor-based pagination. Trading volume, deposit amount, and commission data\nfor 30-day, 365-day, and custom date ranges can be returned on demand.\n\n**Notes:**\n- Must use an API Key with `affiliate` permission bound to a Master UID.\n- For `cursor`, pass `\"\"` or `\"0\"` on the first request; pass the `nextPageCursor` from the previous response for subsequent pages.\n- `need30`, `need365`, and `needDeposit` default to `false`; enable as needed to avoid unnecessary performance overhead.\n- When `startDate` / `endDate` are provided, the response includes custom-range fields (`takerVol`, `makerVol`, `tradeVol`, `tradfiTradeVol`, `commissionsVol`) and **omits** the 30-day / 365-day fields.\n- The commission map always returns five fixed currencies: `BTC`, `ETH`, `MNT`, `USDC`, `USDT`.",
  inputSchema: z.object({
    cursor: z.string().optional().meta({ default: "" }),
    size: z.number().int().min(0).max(100).optional().meta({ default: 0 }),
    needDeposit: z.boolean().optional().meta({ default: false }),
    need30: z.boolean().optional().meta({ default: false }),
    need365: z.boolean().optional().meta({ default: false }),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/affiliate/aff-user-list", input, context);
  },
};
