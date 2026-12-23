// getCryptoLoanFlexibleOngoingCoin.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getCryptoLoanFlexibleOngoingCoin = {
  name: 'getCryptoLoanFlexibleOngoingCoin',
  description: "Query current flexible borrow positions by currency.\n\n**Features:**\n- View current debt and interest\n- Check hourly interest rate\n- Monitor accrued interest\n- Rate limit: 5 requests per UID\n\n**Use Cases:**\n- Check current debt amount\n- Monitor interest accumulation\n- Calculate repayment amount needed\n\nAgent hint: Omitting positionId or passing an empty string returns all positions. Use the returned positionId when requesting repayment for a specific position.",
  inputSchema: z.object({
    positionId: z.string().optional(),
    loanCurrency: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/crypto-loan-flexible/ongoing-coin", input, context);
  },
};
