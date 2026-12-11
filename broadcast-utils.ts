import { BroadcastAircheck, ProgramSegment } from './types';

/**
 * Format duration in seconds to HH:MM:SS format
 */
export function formatSecondsToTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return [h, m, s].map((v) => v.toString().padStart(2, '0')).join(':');
}

/**
 * Parse HH:MM:SS string into total seconds
 */
export function parseTimeToSeconds(timeStr: string): number {
  const parts = timeStr.trim().split(':').map(Number);
  if (parts.length === 3) {
    return (parts[0] || 0) * 3600 + (parts[1] || 0) * 60 + (parts[2] || 0);
  }
  if (parts.length === 2) {
    return (parts[0] || 0) * 60 + (parts[1] || 0);
  }
  return 0;
}

/**
 * Format byte count to human-readable string (GB, MB)
 */
export function formatFileSize(bytes: number): string {
  if (bytes >= 1024 * 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024 * 1024 * 1024)).toFixed(2)} TB`;
  }
  if (bytes >= 1024 * 1024 * 1024) {
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  return `${bytes} B`;
}

/**
 * Estimate file size based on duration and video bitrate
 */
export function estimateAircheckFileSize(durationSeconds: number, bitrateMbps = 3.5): number {
  // bytes = (bitrate in bits/sec * seconds) / 8
  const bitsPerSecond = bitrateMbps * 1_000_000;
  return Math.round((bitsPerSecond * durationSeconds) / 8);
}

/**
 * Generate Internet Archive standard Dublin Core XML metadata string
 */
export function generateIaDublinCoreXml(broadcast: BroadcastAircheck): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<metadata>
  <identifier>${escapeXml(broadcast.iaIdentifier)}</identifier>
  <title>${escapeXml(broadcast.title)}</title>
  <creator>Syfy (NBCUniversal Cable Network)</creator>
  <date>${escapeXml(broadcast.airDate)}</date>
  <year>2011</year>
  <collection>${escapeXml(broadcast.iaCollection)}</collection>
  <mediatype>movies</mediatype>
  <description>${escapeXml(broadcast.description)}</description>
  <format>MPEG4 (H.264 / AC3)</format>
  <duration>${escapeXml(broadcast.durationFormatted)}</duration>
  <subject>Syfy; NBCUniversal; television aircheck; WOC; with original commercials; 2011 broadcast; ${escapeXml(broadcast.tags.join('; '))}</subject>
  <licenseurl>http://creativecommons.org/publicdomain/mark/1.0/</licenseurl>
  <source>${escapeXml(broadcast.sourceMedia)}</source>
  <aspect_ratio>${escapeXml(broadcast.aspectRatio)}</aspect_ratio>
  <resolution>${escapeXml(broadcast.resolution)}</resolution>
</metadata>`;
}

/**
 * Generate WebVTT cue sheet for video player chapters
 */
export function generateWebVttChapters(segments: ProgramSegment[]): string {
  let vtt = 'WEBVTT - Syfy 2011 Broadcast Aircheck Chapter Cue Sheet\n\n';
  segments.forEach((seg, idx) => {
    const startVtt = formatSecondsToVttTime(seg.startSeconds);
    const endVtt = formatSecondsToVttTime(seg.endSeconds);
    vtt += `${idx + 1}\n`;
    vtt += `${startVtt} --> ${endVtt}\n`;
    vtt += `${seg.title} [${seg.type.toUpperCase()}]\n\n`;
  });
  return vtt;
}

/**
 * Generate CSV cue sheet for television preservation logs
 */
export function generateCsvCueSheet(broadcast: BroadcastAircheck, segments: ProgramSegment[]): string {
  let csv = 'Broadcast ID,Air Date,Start Time,End Time,Duration (s),Type,Title,Details,Season/Episode\n';
  segments.forEach((seg) => {
    const dur = seg.endSeconds - seg.startSeconds;
    csv += `"${escapeCsv(broadcast.id)}","${escapeCsv(broadcast.airDate)}","${escapeCsv(seg.startTime)}","${escapeCsv(seg.endTime)}",${dur},"${escapeCsv(seg.type)}","${escapeCsv(seg.title)}","${escapeCsv(seg.details)}","${escapeCsv(seg.seasonEpisode || '')}"\n`;
  });
  return csv;
}

/**
 * Generate bash script for resumable large file download via curl/wget/aria2c
 */
export function generateBatchDownloadScript(broadcast: BroadcastAircheck, baseUrl: string): string {
  const filename = `${broadcast.iaIdentifier}.mp4`;
  const url = `${baseUrl}/api/download/${broadcast.id}/mp4`;
  return `#!/usr/bin/env bash
# Syfy 2011 Aircheck Resumable Large-File Downloader
# Item: ${broadcast.title}
# File Size: ${broadcast.filesizeFormatted} (~${broadcast.durationFormatted})
# Target File: ${filename}

set -euo pipefail

DOWNLOAD_URL="${url}"
OUTPUT_FILE="${filename}"

echo "=========================================================="
echo "Starting large file download: $OUTPUT_FILE"
echo "Expected duration: ${broadcast.durationFormatted} broadcast"
echo "Expected size: ${broadcast.filesizeFormatted}"
echo "=========================================================="

if command -v aria2c >/dev/null 2>&1; then
  echo "Using aria2c multi-connection accelerated download..."
  aria2c -c -x 8 -s 8 -k 2M "$DOWNLOAD_URL" -o "$OUTPUT_FILE"
elif command -v curl >/dev/null 2>&1; then
  echo "Using curl with resume support (-C -)..."
  curl -L -C - --progress-bar "$DOWNLOAD_URL" -o "$OUTPUT_FILE"
elif command -v wget >/dev/null 2>&1; then
  echo "Using wget with continue support (-c)..."
  wget -c "$DOWNLOAD_URL" -O "$OUTPUT_FILE"
else
  echo "Error: Neither aria2c, curl, nor wget is installed."
  exit 1
fi

echo "Download completed successfully for $OUTPUT_FILE!"
`;
}

/**
 * Generate bash script for downloading the full year 2011 single master MP4 omnibus via aria2c/curl/wget
 */
export function generateFullYearBatchDownloadScript(baseUrl: string, totalBytesFormatted = '731.13 GB', totalHours = 490): string {
  const filename = 'syfy_2011_full_year_january_december_woc_master.mp4';
  const url = `${baseUrl}/api/download/full-year-2011/mp4`;
  return `#!/usr/bin/env bash
# Syfy 2011 Complete Broadcast Year Master Omnibus Downloader (Jan - Dec)
# Item: Syfy 2011 Full Year Single MP4 Broadcast Master (WOC)
# Total Archived Duration: ~${totalHours} Continuous Hours (Full 12-Month Year)
# Total Master File Size: ${totalBytesFormatted}
# Output File: ${filename}

set -euo pipefail

DOWNLOAD_URL="${url}"
OUTPUT_FILE="${filename}"

echo "=========================================================================="
echo "Starting FULL YEAR 2011 Single MP4 Master Download: $OUTPUT_FILE"
echo "Total Broadcast Duration: ~${totalHours} Hours (Jan-Dec 2011 Complete Archive)"
echo "Total Master Size: ${totalBytesFormatted}"
echo "=========================================================================="

if command -v aria2c >/dev/null 2>&1; then
  echo "Using aria2c multi-connection accelerated download (16 streams)..."
  aria2c -c -x 16 -s 16 -k 5M "$DOWNLOAD_URL" -o "$OUTPUT_FILE"
elif command -v curl >/dev/null 2>&1; then
  echo "Using curl with resume support (-C -)..."
  curl -L -C - --progress-bar "$DOWNLOAD_URL" -o "$OUTPUT_FILE"
elif command -v wget >/dev/null 2>&1; then
  echo "Using wget with continue support (-c)..."
  wget -c "$DOWNLOAD_URL" -O "$OUTPUT_FILE"
else
  echo "Error: Neither aria2c, curl, nor wget is installed."
  exit 1
fi

echo "Full year 2011 download completed successfully for $OUTPUT_FILE!"
`;
}

/**
 * Generate Dublin Core XML for the complete full year 2011 archive
 */
export function generateFullYearMasterXml(totalAirchecks = 26, totalHours = 490, totalFormattedSize = '731.13 GB'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<metadata>
  <identifier>syfy-2011-full-year-january-december-woc-omnibus</identifier>
  <title>Syfy (NBCUniversal) 2011 Full Broadcast Year Complete Master Archive (WOC)</title>
  <creator>Syfy (NBCUniversal Cable Network)</creator>
  <date>2011-01-01/2011-12-31</date>
  <year>2011</year>
  <collection>syfy-broadcast-archives-2011</collection>
  <mediatype>movies</mediatype>
  <description>Complete consolidated full-year 2011 broadcast aircheck archive for the Syfy cable network, containing all 12 calendar months (January through December 2011) as a continuous master with original commercials (WOC), network station IDs, promotional reels, and daytime/primetime continuous broadcast blocks.</description>
  <format>MPEG4 ISO-BMFF (H.264 AVC / AC3 5.1)</format>
  <duration>${totalHours} hours</duration>
  <size>${totalFormattedSize}</size>
  <items_indexed>${totalAirchecks}</items_indexed>
  <subject>Syfy; NBCUniversal; television aircheck; WOC; full year 2011; January-December; 24-hour broadcast; classic cable television</subject>
  <licenseurl>http://creativecommons.org/publicdomain/mark/1.0/</licenseurl>
</metadata>`;
}

function formatSecondsToVttTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.000`;
}

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeCsv(unsafe: string): string {
  return unsafe.replace(/"/g, '""');
}
