// getPublicTrades.ts — auto-generated, do not edit
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';
import type { ToolExecutionContext } from '../../utils/tool-context.js';

export const getPublicTrades = {
  name: 'getPublicTrades',
  description: "Query publicly available RFQ trade data with optional time range filtering\nand cursor-based pagination. The `startTime` and `endTime` window must not exceed 30 days.\n\n**Rate Limit:** 50 requests per second.\n\nAgent hint: This endpoint returns public (anonymized) RFQ trade data. Authentication via API key\nheaders is required. The time window between startTime and endTime must not exceed 30 days.",
  inputSchema: z.object({
    startTime: z.number().int().optional(),
    endTime: z.number().int().optional(),
    limit: z.number().int().min(1).max(100).optional().meta({ default: 50 }),
    cursor: z.string().optional(),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>, context: ToolExecutionContext = {}) => {
    return restClient.getAuth("/v5/rfq/public-trades", input, context);
  },
};
