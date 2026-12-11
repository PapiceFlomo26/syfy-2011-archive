import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSecondsToTime,
  parseTimeToSeconds,
  formatFileSize,
  estimateAircheckFileSize,
  generateIaDublinCoreXml,
  generateWebVttChapters,
  generateCsvCueSheet,
  generateBatchDownloadScript,
  generateFullYearBatchDownloadScript,
  generateFullYearMasterXml,
} from './broadcast-utils';
import { BroadcastAircheck, ProgramSegment } from './types';

const mockBroadcast: BroadcastAircheck = {
  id: 'syfy-2011-01-01-24h',
  title: 'Syfy 2011 New Year 24-Hour Broadcast Aircheck WOC',
  airDate: '2011-01-01',
  month: 'January',
  monthIndex: 1,
  dayOfWeek: 'Saturday',
  durationSeconds: 86400,
  durationFormatted: '24:00:00',
  filesizeBytes: 37800000000,
  filesizeFormatted: '35.20 GB',
  bitrateMbps: 3.5,
  resolution: '1080i HD Cable',
  aspectRatio: '16:9',
  audioFormat: 'AC3 5.1',
  sourceMedia: 'Hauppauge HD-PVR Master Capture',
  is24Hour: true,
  isWocVerified: true,
  hasStationIds: true,
  iaIdentifier: 'syfy-2011-01-01-24h-woc',
  iaCollection: 'syfy-broadcast-archives-2011',
  iaItemUrl: 'https://archive.org/details/syfy-2011-01-01-24h-woc',
  directMp4Url: 'https://archive.org/download/syfy-2011-01-01-24h-woc/syfy-2011-01-01-24h-woc.mp4',
  torrentUrl: 'https://archive.org/download/syfy-2011-01-01-24h-woc/syfy-2011-01-01-24h-woc_archive.torrent',
  featuredShows: ['The Twilight Zone', 'Being Human Teaser', 'Ghost Hunters'],
  commercialHighlights: ['Geico', 'Snickers', 'Syfy Imagine Greater Station ID'],
  description: 'Full 24-hour continuous broadcast of Syfy NBCUniversal cable network.',
  tags: ['WOC', 'Syfy', 'Twilight Zone', '2011 Aircheck'],
  downloadCount: 142,
  viewCount: 890,
  createdAt: '2011-01-02T06:00:00Z',
};

const mockSegments: ProgramSegment[] = [
  {
    id: 'seg-1',
    broadcastId: 'syfy-2011-01-01-24h',
    startTime: '00:00:00',
    endTime: '00:30:00',
    startSeconds: 0,
    endSeconds: 1800,
    type: 'show',
    title: 'The Twilight Zone - Episode: Where Is Everybody?',
    details: 'Season 1 opener, with original commercial breaks and 2011 Syfy promos.',
    seasonEpisode: 'S01E01',
  },
  {
    id: 'seg-2',
    broadcastId: 'syfy-2011-01-01-24h',
    startTime: '00:30:00',
    endTime: '00:34:00',
    startSeconds: 1800,
    endSeconds: 2040,
    type: 'commercial_pod',
    title: 'Commercial Break #1 - Geico & Being Human Series Premiere Promo',
    details: 'Syfy Imagine Greater bumper into commercial pod.',
    commercialHighlights: ['Geico Caveman', 'Being Human Jan 17 Premiere'],
  },
];

test('formatSecondsToTime converts seconds to HH:MM:SS format', () => {
  assert.equal(formatSecondsToTime(0), '00:00:00');
  assert.equal(formatSecondsToTime(3665), '01:01:05');
  assert.equal(formatSecondsToTime(86400), '24:00:00');
});

test('parseTimeToSeconds accurately parses HH:MM:SS and MM:SS', () => {
  assert.equal(parseTimeToSeconds('24:00:00'), 86400);
  assert.equal(parseTimeToSeconds('01:30:00'), 5400);
  assert.equal(parseTimeToSeconds('45:00'), 2700);
});

test('formatFileSize formats byte amounts into human-readable strings', () => {
  assert.equal(formatFileSize(1024), '1024 B');
  assert.equal(formatFileSize(5 * 1024 * 1024), '5.00 MB');
  assert.equal(formatFileSize(35 * 1024 * 1024 * 1024), '35.00 GB');
});

test('estimateAircheckFileSize calculates approximate 24-hour file size', () => {
  const size24h = estimateAircheckFileSize(86400, 3.5);
  // 3.5 Mbps for 86400s is ~37.8 GB
  assert.ok(size24h > 35_000_000_000);
  assert.ok(size24h < 40_000_000_000);
});

test('generateIaDublinCoreXml creates valid Dublin Core XML format', () => {
  const xml = generateIaDublinCoreXml(mockBroadcast);
  assert.ok(xml.includes('<identifier>syfy-2011-01-01-24h-woc</identifier>'));
  assert.ok(xml.includes('<creator>Syfy (NBCUniversal Cable Network)</creator>'));
  assert.ok(xml.includes('<date>2011-01-01</date>'));
  assert.ok(xml.includes('<collection>syfy-broadcast-archives-2011</collection>'));
});

test('generateWebVttChapters produces valid chapter marks', () => {
  const vtt = generateWebVttChapters(mockSegments);
  assert.ok(vtt.startsWith('WEBVTT'));
  assert.ok(vtt.includes('00:00:00.000 --> 00:30:00.000'));
  assert.ok(vtt.includes('[SHOW]'));
  assert.ok(vtt.includes('[COMMERCIAL_POD]'));
});

test('generateCsvCueSheet produces structured CSV log', () => {
  const csv = generateCsvCueSheet(mockBroadcast, mockSegments);
  assert.ok(csv.includes('Broadcast ID,Air Date,Start Time'));
  assert.ok(csv.includes('The Twilight Zone - Episode: Where Is Everybody?'));
  assert.ok(csv.includes('Commercial Break #1'));
});

test('generateBatchDownloadScript outputs executable bash script', () => {
  const script = generateBatchDownloadScript(mockBroadcast, 'http://localhost:3000');
  assert.ok(script.includes('#!/usr/bin/env bash'));
  assert.ok(script.includes('aria2c -c -x 8'));
  assert.ok(script.includes('curl -L -C -'));
  assert.ok(script.includes('syfy-2011-01-01-24h-woc.mp4'));
});

test('generateFullYearBatchDownloadScript outputs script for single full-year omnibus MP4', () => {
  const script = generateFullYearBatchDownloadScript('http://localhost:3000', '731.13 GB', 490);
  assert.ok(script.includes('#!/usr/bin/env bash'));
  assert.ok(script.includes('syfy_2011_full_year_january_december_woc_master.mp4'));
  assert.ok(script.includes('aria2c -c -x 16'));
  assert.ok(script.includes('/api/download/full-year-2011/mp4'));
});

test('generateFullYearMasterXml generates Dublin Core XML for full-year archive collection', () => {
  const xml = generateFullYearMasterXml(26, 490, '731.13 GB');
  assert.ok(xml.includes('<identifier>syfy-2011-full-year-january-december-woc-omnibus</identifier>'));
  assert.ok(xml.includes('<date>2011-01-01/2011-12-31</date>'));
  assert.ok(xml.includes('<size>731.13 GB</size>'));
});

