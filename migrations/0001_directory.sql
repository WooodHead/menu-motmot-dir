CREATE TABLE IF NOT EXISTS mm_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  event_name TEXT NOT NULL,
  route_path TEXT NOT NULL,
  locale TEXT NOT NULL,
  meta_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_mm_events_name_time ON mm_events(event_name, created_at DESC);

CREATE TABLE IF NOT EXISTS mm_submissions (
  id TEXT PRIMARY KEY,
  tool_slug TEXT NOT NULL,
  tool_name TEXT NOT NULL,
  website TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  pricing_model TEXT NOT NULL,
  starting_price TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  owner_user_id TEXT,
  tier TEXT NOT NULL,
  status TEXT NOT NULL,
  badge_verified INTEGER NOT NULL DEFAULT 0,
  dofollow INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_mm_submissions_status_time ON mm_submissions(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_mm_submissions_owner ON mm_submissions(owner_user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS discovered_restaurant_tools (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  website TEXT NOT NULL,
  github_url TEXT NOT NULL,
  description TEXT NOT NULL,
  topic TEXT NOT NULL,
  stars INTEGER NOT NULL,
  license TEXT NOT NULL,
  source_updated_at TEXT NOT NULL,
  status TEXT NOT NULL,
  discovered_at TEXT NOT NULL,
  refreshed_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_discovered_restaurant_status_stars ON discovered_restaurant_tools(status, stars DESC);
