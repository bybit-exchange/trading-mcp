// queryCardAssetRecords.ts — hand-written tool for POST /v5/card/transaction/query-asset-records
// Source: https://bybit-exchange.github.io/docs/v5/bybit-card/asset-records
//
// The handler strips the internal `uid` and card BIN `pan6` from each record before returning
// (see the Privacy note in the tool description below).
import { z } from 'zod';
import { restClient } from '../../client/rest-client.js';

export const queryCardAssetRecords = {
  name: 'queryCardAssetRecords',
  description:
    'Query Bybit Card asset (transaction) records for the authenticated account. ' +
    'Requires **Card** read permission on the API key.\n\n' +
    'POST /v5/card/transaction/query-asset-records — paginated, supports filters by ' +
    'status code, last 2 or 4 digits of card number (pan4), merchant name (fuzzy), ' +
    'query type (SIDE_QUERY_AUTH/FINANCIAL/REFUND), transaction or order ID (exact), ' +
    'card token, and time range.\n\n' +
    'Conditional requirement: `type` is required when neither `txnId` nor `orderNo` ' +
    'is provided. This restriction does not apply when either `txnId` or `orderNo` ' +
    'is present.\n\n' +
    'Privacy: the MCP layer removes the internal `uid` and the card BIN `pan6` from ' +
    'each record before returning. The card last digits (`pan4`), merchant info, ' +
    'amounts, fees, status, and timestamps are returned unchanged.\n\n' +
    'Agent hint: use `pan4` (last 2 or 4 digits) to identify the user-facing card. ' +
    'Do not ask the user for `uid` or `pan6` — they are not exposed.',
  inputSchema: z.object({
    statusCode: z.enum(['0', '1', '2']).optional(),
    limit: z.number().int().min(1).max(500).optional().meta({ default: 100 }),
    page: z.number().int().min(1).optional().meta({ default: 1 }),
    pan4: z.string().optional(),
    createBeginTime: z.number().int().optional(),
    createEndTime: z.number().int().optional(),
    merchName: z.string().optional(),
    type: z
      .enum(['SIDE_QUERY_AUTH', 'SIDE_QUERY_FINANCIAL', 'SIDE_QUERY_REFUND'])
      .optional(),
    txnId: z.string().optional(),
    cardToken: z.string().optional(),
    orderNo: z.string().optional(),
  }),
  annotations: { readOnlyHint: true, openWorldHint: true },
  handler: async (input: Record<string, unknown>) => {
    const result = (await restClient.postAuth(
      '/v5/card/transaction/query-asset-records',
      input,
    )) as any;
    result?.result?.data?.forEach((r: any) => {
      delete r.uid;
      delete r.pan6;
    });
    return result;
  },
};
