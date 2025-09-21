import { tool } from '@openai/agents';
import { z } from 'zod';

import {
  analysisResultSchema,
  type AnalysisResult
} from '../types/analysis.js';

const analysisHistory: AnalysisResult[] = [];

export function saveAnalysisResult(result: AnalysisResult) {
  analysisHistory.push(result);
}

export function getLatestAnalysisResult() {
  return analysisHistory.at(-1) ?? null;
}

export const analysisHistoryTool = tool({
  name: 'analysisHistory',
  description: 'Save analyze() outputs or retrieve the most recent stored result.',
  parameters: z.object({
    operation: z.enum(['save', 'latest']),
    result: analysisResultSchema.nullable().optional()
  }),
  async execute({ operation, result }) {
    if (operation === 'save') {
      if (!result) {
        throw new Error('result 값이 필요합니다.');
      }
      saveAnalysisResult(result);
      return { status: 'saved', totalCount: analysisHistory.length };
    }

    if (analysisHistory.length === 0) {
      return null;
    }

    return getLatestAnalysisResult();
  }
});
