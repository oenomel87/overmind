import Database from 'better-sqlite3';
import type { Database as SqliteDatabase } from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export interface SqliteConfig {
  filepath: string;
}

let db: SqliteDatabase | null = null;

export function loadSqliteConfig(): SqliteConfig {
  const filepath = process.env.SQLITE_PATH ?? './data/overmind.sqlite';

  return {
    filepath
  };
}

export function getSqlite(): SqliteDatabase {
  if (!db) {
    const { filepath } = loadSqliteConfig();
    const absolutePath = resolve(filepath);
    const directory = dirname(absolutePath);

    if (directory && directory !== '.') {
      mkdirSync(directory, { recursive: true });
    }

    db = new Database(absolutePath);
    db.pragma('journal_mode = WAL');
  }

  return db;
}

export async function initializeSqlite(): Promise<void> {
  const connection = getSqlite();
  connection.prepare('SELECT 1').get();
}
