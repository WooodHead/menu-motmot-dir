CREATE TABLE IF NOT EXISTS mm_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  locations INTEGER NOT NULL,
  terminals INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_mm_presets_owner_time ON mm_presets(owner_user_id, created_at DESC);
