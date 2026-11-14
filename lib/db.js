import { Pool } from "pg";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name     TEXT NOT NULL DEFAULT '',
  phone         TEXT NOT NULL DEFAULT '',
  city          TEXT NOT NULL DEFAULT '',
  bio           TEXT NOT NULL DEFAULT '',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL
);
`;

function getPool() {
  if (!globalThis.__pgPool) {
    const connectionString =
      process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!connectionString) {
      throw new Error(
        "DATABASE_URL is not set. Add a Postgres database and set DATABASE_URL."
      );
    }
    globalThis.__pgPool = new Pool({ connectionString, max: 3 });
  }
  return globalThis.__pgPool;
}

// Tables are created on first use, so there is no separate migration step.
function ensureSchema() {
  if (!globalThis.__pgSchemaReady) {
    globalThis.__pgSchemaReady = getPool()
      .query(SCHEMA)
      .catch((err) => {
        globalThis.__pgSchemaReady = null;
        throw err;
      });
  }
  return globalThis.__pgSchemaReady;
}

export async function query(text, params) {
  await ensureSchema();
  return getPool().query(text, params);
}
