// getHoldToEarnYieldHistory.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getHoldToEarnYieldHistory = {
  name: 'getHoldToEarnYieldHistory',
  description: "Query personal yield distribution history for Hold-to-Earn products.\nRequires **Earn** permission on the API key.\n\nResults are sorted by distribution date newest first.\n\n**Pagination:** Cursor-based. Omit `cursor` on the first request;\npass the `nextCursor` from the previous response for subsequent pages.\nAn empty `nextCursor` in the response indicates the last page.",
  inputSchema: z.object({
    timeStart: z.number().int().optional(),
    timeEnd: z.number().int().optional(),
    limit: z.number().int().min(1).max(49).optional().meta({ default: 20 }),
    cursor: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/earn/hold-to-earn/yield-history", input, context);
  },
};
