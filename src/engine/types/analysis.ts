import { z } from 'zod';

export const analysisResultSchema = z.object({
  action: z.enum(['buy', 'sell', 'hold']),
  reason: z.string(),
  sleepTime: z.number().describe('sleep time to next analysis, milliseconds unit'),
  timestamp: z.string()
});

export type AnalysisResult = z.infer<typeof analysisResultSchema>;
