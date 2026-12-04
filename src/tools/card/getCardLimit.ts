// getCardLimit.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getCardLimit = {
  name: 'getCardLimit',
  description: "Query limits for a Bybit Card owned by the authenticated user. cardId must be a nonblank string; obtain it from listCard. A nonexistent card and a card owned by another user return the same CARD_NOT_EXISTS error. Limits depend on the card and its limit profile. Amounts are JSON numbers in each item's baseFiat currency; null means unavailable and must not be interpreted as zero. itemType may be SPENDING, ATM_WITHDRAW or another string. An empty limitItems array does not mean unlimited spending. This authenticated POST is read-only and cannot change limits or card state. User identity comes from authentication and cannot be supplied as an input. Business failures surface as MCP tool errors.",
  inputSchema: z.object({
    cardId: z.string().regex(/\S/),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.postAuth("/v5/card/limit/get", input, context);
  },
};
