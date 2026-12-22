// queryBalance.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const queryBalance = {
  name: 'queryBalance',
  description: "Query fiat or crypto account balances.\n\n**Query Parameters:**\n- accountCategory: Account type (fiat/crypto), defaults to fiat\n- currency: Currency code, omit to return all balances\n\n**Balance Information:**\n- totalBalance: Total balance\n- balance: Available balance\n- frozenBalance: Frozen (locked) balance\n\n**Use Cases:**\n- Display available balance before trading\n- Validate sufficient funds before quote application\n- Show detailed balance breakdown to users",
  inputSchema: z.object({
    accountCategory: z.enum(["fiat", "crypto"]).optional().meta({ default: "fiat" }),
    currency: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/fiat/balance-query", input, context);
  },
};
