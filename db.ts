import fs from 'fs';
import path from 'path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.resolve(dataDir, 'syfy2011_archive.db');
const db = new DatabaseSync(dbPath);

// Initialize schema
db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS broadcasts (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    air_date TEXT NOT NULL,
    month TEXT NOT NULL,
    month_index INTEGER NOT NULL,
    day_of_week TEXT NOT NULL,
    duration_seconds INTEGER NOT NULL,
    duration_formatted TEXT NOT NULL,
    filesize_bytes INTEGER NOT NULL,
    filesize_formatted TEXT NOT NULL,
    bitrate_mbps REAL NOT NULL,
    resolution TEXT NOT NULL,
    aspect_ratio TEXT NOT NULL,
    audio_format TEXT NOT NULL,
    source_media TEXT NOT NULL,
    is_24_hour INTEGER NOT NULL DEFAULT 0,
    is_woc_verified INTEGER NOT NULL DEFAULT 1,
    has_station_ids INTEGER NOT NULL DEFAULT 1,
    ia_identifier TEXT NOT NULL,
    ia_collection TEXT NOT NULL,
    ia_item_url TEXT NOT NULL,
    direct_mp4_url TEXT NOT NULL,
    torrent_url TEXT NOT NULL,
    featured_shows TEXT NOT NULL, -- JSON string array
    commercial_highlights TEXT NOT NULL, -- JSON string array
    description TEXT NOT NULL,
    tags TEXT NOT NULL, -- JSON string array
    download_count INTEGER NOT NULL DEFAULT 0,
    view_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS segments (
    id TEXT PRIMARY KEY,
    broadcast_id TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    start_seconds INTEGER NOT NULL,
    end_seconds INTEGER NOT NULL,
    type TEXT NOT NULL,
    title TEXT NOT NULL,
    details TEXT NOT NULL,
    season_episode TEXT,
    commercial_highlights TEXT, -- JSON string array
    FOREIGN KEY(broadcast_id) REFERENCES broadcasts(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS commercials (
    id TEXT PRIMARY KEY,
    broadcast_id TEXT NOT NULL,
    timestamp TEXT NOT NULL,
    seconds INTEGER NOT NULL,
    advertiser TEXT NOT NULL,
    spot_title TEXT NOT NULL,
    category TEXT NOT NULL,
    duration_sec INTEGER NOT NULL,
    year_aired INTEGER NOT NULL DEFAULT 2011,
    notes TEXT NOT NULL,
    FOREIGN KEY(broadcast_id) REFERENCES broadcasts(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS curator_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    action TEXT NOT NULL,
    target_id TEXT NOT NULL,
    details TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

export { db, dbPath };
