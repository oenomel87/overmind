import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import 'dotenv/config'

import { initializeSqlite } from './db/sqlite.js'
import runOvermind from './engine/overmind.js'

try {
  await initializeSqlite();
  console.log('SQLite 연결 준비 완료');
} catch (error) {
  console.error('SQLite 초기화 실패', error);
  process.exit(1);
}

const app = new Hono()

app.get('/', async (c) => {
  return c.text('Hello Hono!')
})

serve({
  fetch: app.fetch,
  port: 3000
}, async (info) => {
  console.log(`Overmind is running on http://localhost:${info.port}`)
  console.log('### run overmind ###')
  await runOvermind();
})
