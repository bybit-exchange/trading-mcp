// getCryptoLoanCommonSupplyPosition.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getCryptoLoanCommonSupplyPosition = {
  name: 'getCryptoLoanCommonSupplyPosition',
  description: "Returns supply assets aggregated by currency for the current user.\nReturns an empty supplyList and totalSupply of \"0\" when no supply assets exist.\nRate limit: 5 requests per UID.",
  inputSchema: z.object({

  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/crypto-loan-common/supply-position", input, context);
  },
};
