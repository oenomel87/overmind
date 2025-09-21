# Repository Guidelines

## Agent Guidelines
- You should response to user in Korean.

## Project Structure & Module Organization
- `src/index.ts` bootstraps the Hono server and triggers the Skynet agent run.
- `src/engine/` holds the agent implementation, with `skynet.ts` composing tools and runners.
- `src/engine/tools/` contains API integrations such as `market.ts` and analytics helpers in `analyze.ts`.
- `src/engine/types/` defines shared TypeScript models for candles, markets, and tickers.
- Build output is emitted to `dist/` by `tsc`; keep generated files out of source control.

## Build, Test, and Development Commands
- `npm install` installs all runtime and TypeScript tooling dependencies.
- `npm run dev` starts a hot-reloading dev server via `tsx watch src/index.ts`.
- `npm run build` compiles TypeScript to ESM in `dist/` using the strict `tsconfig.json` settings.
- `npm run start` executes the compiled server with Node once `dist/` is up to date.

## Coding Style & Naming Conventions
- Use TypeScript with strict typing; prefer explicit interfaces for shared data structures.
- Follow the existing 2-space indentation and keep imports using explicit `.js` extensions to satisfy NodeNext resolution.
- Group exports by domain (e.g., tools vs. types) and favor descriptive function names like `getCandlesForMinutes`.
- Run formatting through your editor’s TypeScript/ESLint integration; align with the current style when in doubt.

## Testing Guidelines
- Automated tests are not yet configured; add new tests under `src/__tests__/` using your chosen TypeScript-friendly framework (Vitest or Jest recommended).
- Mirror source file names (e.g., `engine/tools/market.test.ts`) and ensure tests cover API interactions with mocked responses.
- When introducing tests, update `package.json` scripts (e.g., `npm test`) and document fixture setup.

## Commit & Pull Request Guidelines
- Use clear, imperative commit messages (e.g., `add candle analytics summary`) since the repo currently has no formal convention.
- Ensure each PR describes scope, links related issues, and notes any required environment variables or manual QA steps.
- Include screenshots or logs when changing request flows so reviewers can validate agent output quickly.

## Environment & Secrets
- Copy `.env.example` (create one if missing) into `.env` and populate API keys required by `@openai/agents` and market data providers.
- Never commit secrets; prefer `.gitignore`-d `.env` files and document any new variables in the README and this guide.