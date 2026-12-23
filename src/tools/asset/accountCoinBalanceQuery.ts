// accountCoinBalanceQuery.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const accountCoinBalanceQuery = {
  name: 'accountCoinBalanceQuery',
  description: "Query the balance of a specific coin in a specific account type. Supports querying sub UID balance with master API key.\n- `accountType` and `coin` are required\n- `memberId` is required when querying sub UID balance with master API key\n- `toMemberId` + `toAccountType` are required for cross-account transferable balance queries\n- `withLtvTransferSafeAmount=1` requires `toAccountType` to be set",
  inputSchema: z.object({
    accountType: z.string(),
    coin: z.string(),
    memberId: z.number().int().optional(),
    toMemberId: z.number().int().optional(),
    toAccountType: z.string().optional(),
    withBonus: z.enum(["0", "1"]).optional().meta({ default: "0" }),
    withTransferSafeAmount: z.enum(["0", "1"]).optional().meta({ default: "0" }),
    withLtvTransferSafeAmount: z.enum(["0", "1"]).optional().meta({ default: "0" }),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/asset/transfer/query-account-coin-balance", input, context);
  },
};
