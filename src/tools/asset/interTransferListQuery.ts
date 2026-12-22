// interTransferListQuery.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const interTransferListQuery = {
  name: 'interTransferListQuery',
  description: "Query the internal transfer records between different account types under the same UID.\n**Time range rules:**\n- No time params:  last 30 days (default)",
  inputSchema: z.object({
    transferId: z.string().optional(),
    coin: z.string().optional(),
    status: z.string().optional(),
    startTime: z.number().int().optional(),
    endTime: z.number().int().optional(),
    limit: z.number().int().min(1).max(50).optional().meta({ default: 20 }),
    cursor: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/asset/transfer/query-inter-transfer-list", input, context);
  },
};
