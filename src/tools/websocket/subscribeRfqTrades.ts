// subscribeRfqTrades.ts — auto-generated, do not edit
import { z } from 'zod';
import { wsClient } from '../../client/ws-client.js';
import type { WsCategory } from '../../client/ws-client.js';

export const subscribeRfqTrades = {
  name: 'subscribeRfqTrades',
  description: "订阅 RFQ 成交（需要鉴权）",
  inputSchema: z.object({

    messageCount: z.number().int().min(1).optional().meta({ default: 1 }),
    timeoutMs: z.number().int().min(100).optional().meta({ default: 5000 }),
  }),
  annotations: {"readOnlyHint":true,"openWorldHint":true},
  handler: async (input: Record<string, unknown>) => {
    const topic = "rfq.trades";
    const category = 'spread' as WsCategory;
    return wsClient.snapshot({
      category,
      topic,
      requiresAuth: true,
      messageCount: (input.messageCount as number) ?? 1,
      timeoutMs: (input.timeoutMs as number) ?? 5000,
    });
  },
};
