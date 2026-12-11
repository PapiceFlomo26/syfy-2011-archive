import React from 'react';
import { Clock, HardDrive, ShieldCheck, Film, Calendar, Flame } from 'lucide-react';
import { ArchiveStats } from '../lib/types';

interface ArchiveStatsBarProps {
  stats: ArchiveStats | null;
  onFilter24h: () => void;
  is24hActive: boolean;
}

export const ArchiveStatsBar: React.FC<ArchiveStatsBarProps> = ({
  stats,
  onFilter24h,
  is24hActive,
}) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {/* Stat 1: 24h Blocks */}
      <button
        onClick={onFilter24h}
        className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden group ${
          is24hActive
            ? 'bg-purple-900/40 border-purple-500 shadow-lg shadow-purple-600/20 ring-1 ring-purple-400'
            : 'bg-slate-900/80 border-slate-800 hover:border-purple-600/50 hover:bg-slate-800/80'
        }`}
      >
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-purple-300 font-medium uppercase tracking-wider">
            24-Hour Blocks
          </span>
          <Clock className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {stats.twentyFourHourBlocks}{' '}
          <span className="text-xs font-normal text-purple-300/80">masters</span>
        </div>
        <div className="text-[10px] text-purple-400/90 mt-1 flex items-center gap-1">
          {is24hActive ? '✓ Filtering 24h only' : 'Click to filter 24h only'}
        </div>
      </button>

      {/* Stat 2: Total Hours */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-blue-300 font-medium uppercase tracking-wider">
            Broadcast Hours
          </span>
          <Film className="w-4 h-4 text-blue-400" />
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {stats.totalHours}{' '}
          <span className="text-xs font-normal text-blue-300/80">hours</span>
        </div>
        <div className="text-[10px] text-slate-400 mt-1">
          Unbroken continuous airchecks
        </div>
      </div>

      {/* Stat 3: Total Master File Size */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-cyan-300 font-medium uppercase tracking-wider">
            Archival Storage
          </span>
          <HardDrive className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {stats.totalFormattedSize}
        </div>
        <div className="text-[10px] text-slate-400 mt-1">
          Full-resolution MP4 masters
        </div>
      </div>

      {/* Stat 4: Months Covered */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-amber-300 font-medium uppercase tracking-wider">
            Broadcast Year
          </span>
          <Calendar className="w-4 h-4 text-amber-400" />
        </div>
        <div className="text-xl font-bold font-mono text-white">
          12 / 12{' '}
          <span className="text-xs font-normal text-amber-300/80">months</span>
        </div>
        <div className="text-[10px] text-slate-400 mt-1">
          Jan - Dec 2011 complete
        </div>
      </div>

      {/* Stat 5: WOC Commercials Indexed */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-emerald-300 font-medium uppercase tracking-wider">
            Commercials Indexed
          </span>
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {stats.totalCommercialsIndexed}+{' '}
          <span className="text-xs font-normal text-emerald-300/80">spots</span>
        </div>
        <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          100% WOC with original ads
        </div>
      </div>

      {/* Stat 6: Total Aircheck Catalog */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-pink-300 font-medium uppercase tracking-wider">
            Preserved Vault
          </span>
          <Flame className="w-4 h-4 text-pink-400" />
        </div>
        <div className="text-xl font-bold font-mono text-white">
          {stats.totalAirchecks}{' '}
          <span className="text-xs font-normal text-pink-300/80">captures</span>
        </div>
        <div className="text-[10px] text-slate-400 mt-1">
          SQLite persisted records
        </div>
      </div>
    </div>
  );
};
