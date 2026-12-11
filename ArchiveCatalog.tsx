import React, { useState } from 'react';
import {
  Search,
  Filter,
  Play,
  Download,
  Clock,
  HardDrive,
  ShieldCheck,
  ExternalLink,
  Sparkles,
  Tv,
  Calendar,
  Layers,
  FileSpreadsheet,
} from 'lucide-react';
import { BroadcastAircheck } from '../lib/types';

interface ArchiveCatalogProps {
  broadcasts: BroadcastAircheck[];
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  is24hOnly: boolean;
  setIs24hOnly: (val: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  onSelectBroadcast: (id: string) => void;
  onOpenDownload: (broadcast: BroadcastAircheck) => void;
  onOpenNewBroadcastModal: () => void;
  onOpenFullYearDownload?: () => void;
  isLoading?: boolean;
}

const MONTHS = [
  'All',
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const ArchiveCatalog: React.FC<ArchiveCatalogProps> = ({
  broadcasts,
  selectedMonth,
  setSelectedMonth,
  is24hOnly,
  setIs24hOnly,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onSelectBroadcast,
  onOpenDownload,
  onOpenNewBroadcastModal,
  onOpenFullYearDownload,
  isLoading,
}) => {
  // Count airchecks per month
  const monthCounts: Record<string, number> = {};
  broadcasts.forEach((b) => {
    monthCounts[b.month] = (monthCounts[b.month] || 0) + 1;
  });

  return (
    <div className="space-y-6">
      {/* 2011 Full Year Month Navigation Bar */}
      <div className="bg-slate-900/80 border border-purple-900/30 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              2011 Broadcast Year Calendar (January - December)
            </h3>
          </div>
          <span className="text-xs font-mono text-purple-300">
            {selectedMonth === 'All' ? 'Showing Full 2011 Year' : `Month: ${selectedMonth} 2011`}
          </span>
        </div>

        {/* Month Pills Horizontal Scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {MONTHS.map((m) => {
            const count = m === 'All' ? broadcasts.length : (monthCounts[m] || 0);
            const isSelected = selectedMonth === m;

            return (
              <button
                key={m}
                onClick={() => setSelectedMonth(m)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium font-mono shrink-0 transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30 ring-1 ring-purple-400'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 hover:text-white'
                }`}
              >
                <span>{m === 'All' ? 'Full 2011 Year' : m.slice(0, 3)}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? 'bg-purple-950 text-purple-200' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Full Year Single MP4 Master Omnibus Banner */}
        {selectedMonth === 'All' && onOpenFullYearDownload && (
          <div className="mt-4 pt-3 border-t border-purple-900/40 flex flex-wrap items-center justify-between gap-3 bg-purple-950/40 rounded-xl p-3 border border-purple-700/40">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-purple-900/80 border border-purple-600/50 flex items-center justify-center text-purple-300 shrink-0">
                <HardDrive className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  Full Year 2011 Single Master MP4 (January – December Omnibus)
                  <span className="text-[10px] font-mono bg-emerald-950 text-emerald-400 px-1.5 py-0.2 rounded border border-emerald-700/40">
                    100% WOC
                  </span>
                </div>
                <p className="text-[11px] text-purple-200/80">
                  Download the complete full-year 2011 broadcast airchecks as a single consolidated MP4 master (~731.13 GB / 490+ hours).
                </p>
              </div>
            </div>

            <button
              onClick={onOpenFullYearDownload}
              className="px-3.5 py-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-lg text-xs shadow-md shadow-purple-600/40 flex items-center gap-1.5 transition-all shrink-0 border border-purple-400/40"
            >
              <Download className="w-3.5 h-3.5" />
              Download Full Year 2011 Single MP4
            </button>
          </div>
        )}
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[260px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search shows (Warehouse 13, Stargate, Twilight Zone) or ads (Geico, Skyrim, PS3)..."
            className="w-full bg-slate-950/80 border border-slate-700/80 focus:border-purple-500 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* 24-Hour Only Toggle */}
          <button
            onClick={() => setIs24hOnly(!is24hOnly)}
            className={`px-3 py-2 rounded-xl text-xs font-mono font-medium transition-all flex items-center gap-1.5 border ${
              is24hOnly
                ? 'bg-purple-950 text-purple-200 border-purple-500 shadow-sm'
                : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-purple-400" />
            24-Hour Only {is24hOnly && '✓'}
          </button>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-300">
            <span className="text-slate-400 font-mono">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
            >
              <option value="date_desc" className="bg-slate-900 text-white">Date (Latest First)</option>
              <option value="date_asc" className="bg-slate-900 text-white">Date (Earliest 2011 First)</option>
              <option value="duration_desc" className="bg-slate-900 text-white">Duration (24h First)</option>
              <option value="downloads_desc" className="bg-slate-900 text-white">Most Downloaded</option>
              <option value="views_desc" className="bg-slate-900 text-white">Most Viewed</option>
            </select>
          </div>

          {/* Add New Aircheck to SQLite */}
          <button
            onClick={onOpenNewBroadcastModal}
            className="px-3.5 py-2 bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white text-xs font-semibold rounded-xl shadow-md shadow-purple-900/30 transition-all flex items-center gap-1.5"
          >
            + Add Aircheck to DB
          </button>
        </div>
      </div>

      {/* Catalog Results Grid */}
      {isLoading ? (
        <div className="bg-slate-900/40 border border-purple-900/30 rounded-2xl p-12 text-center text-slate-400 animate-pulse">
          <Tv className="w-12 h-12 mx-auto text-purple-400 mb-3 animate-spin" />
          <h4 className="text-base font-bold text-white mb-1">Loading Syfy 2011 Aircheck Catalog...</h4>
          <p className="text-xs text-purple-300/80 font-mono">Querying real SQLite database records & cue sheets</p>
        </div>
      ) : broadcasts.length === 0 ? (
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
          <Tv className="w-12 h-12 mx-auto text-purple-400/50 mb-3" />
          <h4 className="text-lg font-bold text-white mb-1">No Broadcast Airchecks Found</h4>
          <p className="text-xs max-w-sm mx-auto mb-4">
            Try clearing your search query "{searchQuery}" or selecting "Full 2011 Year".
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedMonth('All');
              setIs24hOnly(false);
            }}
            className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-medium hover:bg-purple-500"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {broadcasts.map((b) => (
            <div
              key={b.id}
              className="bg-[#0b0c14] border border-purple-900/30 hover:border-purple-600/60 rounded-2xl p-5 shadow-xl transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Card Top Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg border ${
                        b.is24Hour
                          ? 'bg-purple-950 text-purple-200 border-purple-700/60 shadow-sm shadow-purple-900/40'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      {b.is24Hour ? '24:00:00 MASTER AIRCHECK' : `${b.durationFormatted} BLOCK`}
                    </span>
                    <span className="text-xs font-mono text-purple-300 font-semibold">
                      {b.airDate} ({b.dayOfWeek})
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono font-semibold bg-emerald-950/70 text-emerald-400 px-2 py-0.5 rounded border border-emerald-700/40 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> WOC 100%
                    </span>
                    <span className="text-[11px] font-mono font-bold bg-slate-900 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800/40">
                      {b.filesizeFormatted}
                    </span>
                  </div>
                </div>

                {/* Broadcast Title */}
                <h3
                  onClick={() => onSelectBroadcast(b.id)}
                  className="text-base font-bold text-white group-hover:text-purple-300 cursor-pointer transition-colors leading-snug mb-2"
                >
                  {b.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                  {b.description}
                </p>

                {/* Featured Shows Pills */}
                <div className="mb-3">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block mb-1">
                    Featured Programming:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {b.featuredShows.map((show, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-slate-900/90 text-slate-200 px-2 py-0.5 rounded-md border border-slate-800"
                      >
                        {show}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Commercial Highlights */}
                {b.commercialHighlights.length > 0 && (
                  <div className="bg-amber-950/20 border border-amber-900/30 rounded-xl p-2.5 mb-4 text-xs">
                    <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[11px] font-semibold mb-1">
                      <Sparkles className="w-3 h-3" />
                      Original 2011 Commercial Breaks:
                    </div>
                    <div className="text-slate-300 text-[11px] leading-snug">
                      {b.commercialHighlights.join(' • ')}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Actions Bar */}
              <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="text-[11px] text-slate-400 font-mono">
                  <span>Source: {b.sourceMedia.slice(0, 32)}...</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectBroadcast(b.id)}
                    className="px-3 py-1.5 bg-purple-950/80 hover:bg-purple-900 text-purple-200 font-medium rounded-lg border border-purple-700/50 flex items-center gap-1 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Inspect & Play
                  </button>

                  <button
                    onClick={() => onOpenDownload(b)}
                    className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-lg shadow-md shadow-purple-600/30 flex items-center gap-1.5 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Master MP4
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
