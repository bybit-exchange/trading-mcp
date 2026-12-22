// getCryptoLoanCommonLoanPositionList.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getCryptoLoanCommonLoanPositionList = {
  name: 'getCryptoLoanCommonLoanPositionList',
  description: "Returns active normal positions, including positions with zero LTV.\nOmit positionId to return all active normal positions. Rate limit: 5 requests per UID.",
  inputSchema: z.object({
    positionId: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/crypto-loan-common/loan-position-list", input, context);
  },
};
