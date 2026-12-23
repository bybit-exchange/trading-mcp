// listCard.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const listCard = {
  name: 'listCard',
  description: "Query virtual and physical Bybit Cards owned by the authenticated user. includeFinalCards is an optional boolean or null: true includes cancelled and disabled cards; false, null or omission uses the default selection of non-final cards and cards still processing. Returns a single-page result; no matching cards produces an empty data array. Card information is masked and excludes full card numbers, CVV, PIN, card tokens and delivery addresses. Missing wallet availability configuration returns false. This authenticated POST is a read-only query and cannot change card state. User identity comes from authentication and cannot be supplied as an input. Business failures surface as MCP tool errors.",
  inputSchema: z.object({
    includeFinalCards: z.boolean().nullable().optional().meta({ default: false }),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.postAuth("/v5/card/list", input, context);
  },
};
