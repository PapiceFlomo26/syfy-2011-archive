import test from 'node:test';
import assert from 'node:assert/strict';
import { db } from '../../server/db';
import { seedArchiveDatabase } from '../../server/seed-data';

test('database seeds broadcasts covering all 12 months of 2011', () => {
  seedArchiveDatabase();

  const countRow = db.prepare('SELECT COUNT(*) as c FROM broadcasts').get() as { c: number };
  assert.ok(countRow.c >= 12, 'Expected at least 12 airchecks in database');

  const monthsRow = db.prepare('SELECT COUNT(DISTINCT month_index) as m FROM broadcasts').get() as { m: number };
  assert.equal(monthsRow.m, 12, 'All 12 months of 2011 must be represented in database');
});

test('24-hour long duration airchecks exist in SQLite database', () => {
  const blocks24h = db.prepare('SELECT COUNT(*) as c FROM broadcasts WHERE is_24_hour = 1').get() as { c: number };
  assert.ok(blocks24h.c >= 8, 'Expected multiple full 24-hour long duration broadcast captures');
});

test('WOC verification rate is tracked and commercials are indexed', () => {
  const commercialsCount = db.prepare('SELECT COUNT(*) as c FROM commercials').get() as { c: number };
  assert.ok(commercialsCount.c >= 20, 'Expected extensive commercial break index in SQLite database');

  const wocCheck = db.prepare('SELECT COUNT(*) as c FROM broadcasts WHERE is_woc_verified = 1').get() as { c: number };
  assert.ok(wocCheck.c >= 12, 'All seeded broadcasts are marked WOC verified');
});

test('SQL query execution works accurately against real SQLite database', () => {
  const query = "SELECT id, title, month, filesize_formatted FROM broadcasts WHERE month = 'July'";
  const rows = db.prepare(query).all() as any[];
  assert.ok(rows.length > 0);
  assert.ok(rows[0].title.includes('Syfy 2011'));
  assert.equal(rows[0].month, 'July');
});
