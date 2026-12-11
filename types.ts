export interface ProgramSegment {
  id: string;
  broadcastId: string;
  startTime: string; // "HH:MM:SS"
  endTime: string;
  startSeconds: number;
  endSeconds: number;
  type: 'show' | 'commercial_pod' | 'station_id' | 'promo_reel' | 'movie' | 'marathon_intro';
  title: string;
  details: string;
  seasonEpisode?: string;
  commercialHighlights?: string[];
}

export interface CommercialPod {
  id: string;
  broadcastId: string;
  timestamp: string;
  seconds: number;
  advertiser: string;
  spotTitle: string;
  category: 'Cable Promo' | 'Movie Trailer' | 'Consumer Product' | 'Tech/Gaming' | 'Syfy Bumper' | 'Auto' | 'Food & Beverage';
  durationSec: number;
  yearAired: number;
  notes: string;
}

export interface BroadcastAircheck {
  id: string;
  title: string;
  airDate: string; // YYYY-MM-DD
  month: string;
  monthIndex: number; // 1-12
  dayOfWeek: string;
  durationSeconds: number;
  durationFormatted: string;
  filesizeBytes: number;
  filesizeFormatted: string;
  bitrateMbps: number;
  resolution: string;
  aspectRatio: string;
  audioFormat: string;
  sourceMedia: string;
  is24Hour: boolean;
  isWocVerified: boolean;
  hasStationIds: boolean;
  iaIdentifier: string;
  iaCollection: string;
  iaItemUrl: string;
  directMp4Url: string;
  torrentUrl: string;
  featuredShows: string[];
  commercialHighlights: string[];
  description: string;
  tags: string[];
  downloadCount: number;
  viewCount: number;
  createdAt: string;
  segments?: ProgramSegment[];
  commercials?: CommercialPod[];
}

export interface ArchiveStats {
  totalAirchecks: number;
  totalHours: number;
  totalBytes: number;
  totalFormattedSize: string;
  totalCommercialsIndexed: number;
  totalSegmentsIndexed: number;
  monthsCovered: number;
  wocVerifiedPercentage: number;
  twentyFourHourBlocks: number;
}

export interface SqlQueryResult {
  columns: string[];
  rows: Record<string, any>[];
  rowCount: number;
  executionTimeMs: number;
  error?: string;
}
