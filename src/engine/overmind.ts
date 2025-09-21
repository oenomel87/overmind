import { Agent, Runner, tool } from '@openai/agents';
import { z } from 'zod';

import { analyzeBtcMarket } from './tools/analyze.js';
import {
  getBlockchainMarkets,
  getCurrentTicker,
  getCandlesForMinutes,
  getCandlesForDaily,
  getCandlesForWeekly
} from './tools/market.js';
import {
  analysisHistoryTool,
  saveAnalysisResult
} from './tools/analysis-history.js';
import { analysisResultSchema } from './types/analysis.js';

const analyzeMarketTool = tool({
  name: 'analyzeMarket',
  description: 'Analyze the market',
  parameters: z.object({
    market: z.string()
  }),
  async execute({ market }) {
    return await analyzeBtcMarket(market);
  },
})

const  getBlockchainMarketsTool = tool({
  name: 'getBlockchainMarkets',
  description: 'Get the market data',
  parameters: z.object({
    limit: z.number().nullable().optional()
  }),
  async execute({ limit }) {
    return await getBlockchainMarkets(limit);
  },
});

const getCurrentTickerTool = tool({
  name: 'getCurrentTicker',
  description: 'Get the current ticker',
  parameters: z.object({
    market: z.string()
  }),
  async execute({ market }) {
    return await getCurrentTicker(market);
  },
})

const getCandlesForMinutesTool = tool({
  name: 'getCandlesForMinutes',
  description: `
  Get a list of minute candlesticks for Bitcoin in KRW from Upbit API.
  This function fetches the candlestick data for the specified minute interval and count.
  - minutes: The minute interval to get the candles for (1, 3, 5, 15, 10, 30, 60, 240)
  - count: The count of the candles to get (maximum 200)
  - market: The market to get the candles for
  - returns: The list of candlestick data
  `,
  parameters: z.object({
    market: z.string(),
    minutes: z.number(),
    count: z.number()
  }),
  async execute({ market, minutes, count }) {
    return await getCandlesForMinutes(minutes, count, market);
  },
})

const getCandlesForDailyTool = tool({
  name: 'getCandlesForDaily',
  description: `
  Get a list of daily candlesticks for Bitcoin in KRW from Upbit API.
  This function fetches the candlestick data for the specified daily interval and count.
  - count: The count of the candles to get (maximum 200)
  - market: The market to get the candles for
  - returns: The list of candlestick data
  `,
  parameters: z.object({
    market: z.string(),
    count: z.number()
  }),
  async execute({ market, count }) {
    return await getCandlesForDaily(count, market);
  },
})

const getCandlesForWeeklyTool = tool({
  name: 'getCandlesForWeekly',
  description: `
  Get a list of weekly candlesticks for Bitcoin in KRW from Upbit API.
  This function fetches the candlestick data for the specified weekly interval and count.
  - count: The count of the candles to get (maximum 200)
  - market: The market to get the candles for
  - returns: The list of candlestick data
  `,
  parameters: z.object({
    market: z.string(),
    count: z.number()
  }),
  async execute({ market, count }) {
    return await getCandlesForWeekly(count, market);
  },
})

const output = analysisResultSchema;

const overmind = new Agent({
  name: 'Overmind',
  instructions: 'You are a helpful assistant that can analyze the market and help with tasks.',
  model: 'gpt-5-mini',
  outputType: output,
  tools: [
    analyzeMarketTool,
    getBlockchainMarketsTool,
    getCurrentTickerTool,
    getCandlesForMinutesTool,
    getCandlesForDailyTool,
    getCandlesForWeeklyTool,
    analysisHistoryTool
  ]
})

async function anlayze() {
  const input = `당신은 분단 위로 투자를 하는 초단기 투자 봇 입니다. 현재 ₩6,087,000 평단갸로 0.082 ETH 를 소유하고 있습니다. 가용 가능한 현금은 50만원 입니다.
  제공한 도구를 사용해 현재 이더리움 시장을 분석하고 매수/매도/관망 중 하나를 선택하세요. 최소 매수 금액은 ₩5,000 원입니다.
  현재 시간은 ${new Date().toISOString()} 입니다.`;
  const runner = new Runner({
    modelSettings: {
      providerData: {
        reasoning: {
          effort: 'minimal'
        },
        text: {
          verbosity: 'low'
        }
      }
    }
  })
  
  const result = await runner.run(
    overmind,
    input
  )

  console.log(`> ${input}`);
  console.log(result.finalOutput);

  if (result.finalOutput) {
    saveAnalysisResult(result.finalOutput);
  }

  return result.finalOutput;
}

async function runOvermind() {
  while (true) {
    const result = await anlayze();

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    await sleep(result?.sleepTime ?? 0);
  }
}

export default runOvermind;
