// QuoteApply.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../../client/rest-client.js';
import type { ToolExecutionContext } from '../../../utils/tool-context.js';

export const QuoteApply = {
  name: 'QuoteApply',
  description: "Apply for a conversion quote via OpenAPI, get conversion rate and quote ID.\n- OpenAPI interface, requires API Key authentication\n- ACL permission: RESOURCE_GROUP_EXCHANGE_HISTORY + PERMISSION_WRITE\n- Rate limit: 5/user/s, 200/path/s globally\n- Requires KYC verification",
  inputSchema: z.object({
    requestId: z.string().optional(),
    accountType: z.string(),
    fromCoin: z.string(),
    fromCoinType: z.string().optional().meta({ default: "crypto" }),
    toCoin: z.string(),
    toCoinType: z.string().optional().meta({ default: "crypto" }),
    requestAmount: z.string(),
    requestCoin: z.string(),
    paramType: z.string().optional(),
    paramValue: z.string().optional(),
  }),
  annotations: {"readOnlyHint":false,"destructiveHint":true,"openWorldHint":true},
  requiresApproval: true,
  approvalTarget: "/v5/asset/exchange/quote-apply",
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.postAuth("/v5/asset/exchange/quote-apply", input, context);
  },
};
