import React from 'react';
import { Tv, Database, Download, Globe, BookOpen, Film, Radio } from 'lucide-react';
import { ArchiveStats } from '../lib/types';

interface NavbarProps {
  activeTab: 'catalog' | 'player' | 'database' | 'ia-sync' | 'guide';
  setActiveTab: (tab: 'catalog' | 'player' | 'database' | 'ia-sync' | 'guide') => void;
  stats: ArchiveStats | null;
  onOpenPlayerWithFirst: () => void;
  onOpenFullYearDownload: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  stats,
  onOpenPlayerWithFirst,
  onOpenFullYearDownload,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#090a10]/95 backdrop-blur-md border-b border-purple-900/40 text-white">
      {/* Top NBCUniversal Broadcast Bar */}
      <div className="bg-gradient-to-r from-purple-950/80 via-slate-900 to-purple-950/80 border-b border-purple-800/30 px-4 py-1.5 text-xs flex flex-wrap items-center justify-between text-purple-200">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-mono text-[11px] bg-purple-900/60 text-purple-200 px-2 py-0.5 rounded border border-purple-700/50">
            <Radio className="w-3 h-3 text-purple-400 animate-pulse" />
            NBCUNIVERSAL CABLE ARCHIVE
          </span>
          <span className="hidden sm:inline text-purple-300/80">
            Syfy 2011 Broadcast Year Preservation Vault • WOC (With Original Commercials)
          </span>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px] text-purple-300">
          {stats && (
            <>
              <span className="hidden md:inline">
                <strong className="text-purple-100">{stats.twentyFourHourBlocks}</strong> 24h Blocks
              </span>
              <span className="hidden sm:inline">
                <strong className="text-purple-100">{stats.totalHours}</strong> Total Hours
              </span>
              <span>
                <strong className="text-purple-100">{stats.totalFormattedSize}</strong> Master Data
              </span>
              <span className="bg-emerald-950/70 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-700/40 text-[10px] font-semibold">
                100% WOC VERIFIED
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div
          onClick={() => setActiveTab('catalog')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative">
            {/* Syfy 2011 Stylized Logo Badge */}
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-purple-600 via-purple-800 to-indigo-950 p-0.5 shadow-lg shadow-purple-600/30 group-hover:shadow-purple-500/50 transition-all flex items-center justify-center">
              <div className="w-full h-full bg-[#0a0a14] rounded-[7px] flex items-center justify-center font-black tracking-tighter text-xl text-purple-300 group-hover:text-purple-200">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
                  Syfy
                </span>
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-purple-500 rounded-full animate-ping opacity-75" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                SYFY AIRCHECKS <span className="text-purple-400 font-mono text-sm bg-purple-950/70 px-1.5 py-0.5 rounded border border-purple-800/40">2011</span>
              </span>
            </div>
            <p className="text-[11px] font-medium tracking-wide text-purple-300/70 uppercase">
              Imagine Greater • Internet Archive Full Master Vault
            </p>
          </div>
        </div>

        {/* Tab Links */}
        <nav className="flex items-center gap-1 sm:gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'catalog'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Film className="w-4 h-4" />
            2011 Aircheck Archive
          </button>

          <button
            onClick={() => setActiveTab('player')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'player'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Tv className="w-4 h-4" />
            Aircheck Player
          </button>

          <button
            onClick={() => setActiveTab('database')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'database'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Database className="w-4 h-4 text-purple-400" />
            Real SQLite Database
          </button>

          <button
            onClick={() => setActiveTab('ia-sync')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'ia-sync'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Globe className="w-4 h-4 text-cyan-400" />
            Internet Archive Sync
          </button>

          <button
            onClick={() => setActiveTab('guide')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 ${
              activeTab === 'guide'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            WOC Standards
          </button>

          <button
            onClick={onOpenFullYearDownload}
            className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-md shadow-purple-600/40 flex items-center gap-1.5 border border-purple-400/40 transition-all ml-1"
            title="Download full 2011 calendar year (January - December) as single MP4 file"
          >
            <Download className="w-3.5 h-3.5 text-purple-200" />
            Full Year Single MP4
          </button>
        </nav>
      </div>
    </header>
  );
};
