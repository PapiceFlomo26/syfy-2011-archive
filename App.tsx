import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ArchiveStatsBar } from './components/ArchiveStatsBar';
import { ArchiveCatalog } from './components/ArchiveCatalog';
import { BroadcastPlayer } from './components/BroadcastPlayer';
import { DatabaseConsole } from './components/DatabaseConsole';
import { InternetArchiveSync } from './components/InternetArchiveSync';
import { PreservationGuide } from './components/PreservationGuide';
import { DownloadModal } from './components/DownloadModal';
import { FullYearDownloadModal } from './components/FullYearDownloadModal';
import { BroadcastAircheck, ArchiveStats } from './lib/types';
import { Tv, Radio, ShieldCheck, Database, HardDrive, Sparkles, Download } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'player' | 'database' | 'ia-sync' | 'guide'>('catalog');
  const [broadcasts, setBroadcasts] = useState<BroadcastAircheck[]>([]);
  const [stats, setStats] = useState<ArchiveStats | null>(null);
  const [selectedBroadcast, setSelectedBroadcast] = useState<BroadcastAircheck | null>(null);
  const [downloadModalBroadcast, setDownloadModalBroadcast] = useState<BroadcastAircheck | null>(null);
  const [isFullYearModalOpen, setIsFullYearModalOpen] = useState<boolean>(false);

  // Filters
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [is24hOnly, setIs24hOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('date_desc');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch Stats
  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to load archive stats:', err);
    }
  };

  // Fetch Broadcasts
  const fetchBroadcasts = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedMonth && selectedMonth !== 'All') {
        params.append('month', selectedMonth);
      }
      if (is24hOnly) {
        params.append('is24Hour', '1');
      }
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim());
      }
      if (sortBy) {
        params.append('sort', sortBy);
      }

      const res = await fetch(`/api/broadcasts?${params.toString()}`);
      if (res.ok) {
        const data: BroadcastAircheck[] = await res.json();
        setBroadcasts(data);

        // Default selected broadcast if none selected
        if (!selectedBroadcast && data.length > 0) {
          fetchBroadcastDetails(data[0].id);
        }
      }
    } catch (err) {
      console.error('Failed to load broadcasts:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch Single Broadcast Details (with segments and commercials)
  const fetchBroadcastDetails = async (id: string, switchToPlayer = false) => {
    try {
      const res = await fetch(`/api/broadcasts/${id}`);
      if (res.ok) {
        const data: BroadcastAircheck = await res.json();
        setSelectedBroadcast(data);
        if (switchToPlayer) {
          setActiveTab('player');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    } catch (err) {
      console.error('Failed to load broadcast details:', err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    fetchBroadcasts();
  }, [selectedMonth, is24hOnly, searchQuery, sortBy]);

  const handleSelectBroadcast = (id: string) => {
    fetchBroadcastDetails(id, true);
  };

  const handleOpenDownload = (broadcast: BroadcastAircheck) => {
    setDownloadModalBroadcast(broadcast);
  };

  return (
    <div className="min-h-screen bg-[#08090e] text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      {/* Sticky Archival Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        stats={stats}
        onOpenPlayerWithFirst={() => {
          if (broadcasts.length > 0) {
            handleSelectBroadcast(broadcasts[0].id);
          }
        }}
        onOpenFullYearDownload={() => setIsFullYearModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {/* Top Hero Banner */}
        <div className="relative rounded-2xl bg-gradient-to-r from-purple-950/70 via-[#100d26] to-slate-900 border border-purple-800/40 p-6 sm:p-8 mb-6 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

          <div className="relative z-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="font-mono text-xs uppercase bg-purple-900/60 text-purple-200 px-2.5 py-0.5 rounded-full border border-purple-700/50 font-bold flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                NBCUniversal Cable Network
              </span>
              <span className="font-mono text-xs text-purple-300/80 bg-slate-950/70 px-2 py-0.5 rounded-full border border-purple-900/30">
                Broadcast Year: January 1, 2011 – December 31, 2011
              </span>
              <span className="font-mono text-xs bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-700/40 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> WOC (With Original Commercials)
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-2">
              Syfy 2011 Broadcast Aircheck Archive
            </h1>

            <p className="text-sm sm:text-base text-purple-200/90 leading-relaxed mb-4">
              Complete preservation vault of the 2011 broadcast year for Syfy. Featuring 24-hour continuous master airchecks, daytime marathons, prime-time flagships (<em>Warehouse 13</em>, <em>Eureka</em>, <em>Alphas</em>, <em>Stargate Universe</em> finale, <em>Being Human</em>, <em>WWE SmackDown</em>, Syfy Saturday Original Movies), and intact original 2011 commercial pods.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsFullYearModalOpen(true)}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xl shadow-purple-600/40 flex items-center gap-2 border border-purple-400/40 transition-all ring-1 ring-purple-400/30"
              >
                <Download className="w-4 h-4 text-purple-200" />
                Download Full Year 2011 Single MP4 ({stats?.totalFormattedSize || '731.13 GB'})
              </button>

              <button
                onClick={() => {
                  if (broadcasts.length > 0) {
                    handleSelectBroadcast(broadcasts[0].id);
                  }
                }}
                className="px-4 py-2 bg-slate-900/90 hover:bg-slate-800 text-purple-200 font-semibold rounded-xl text-xs sm:text-sm border border-purple-800/50 shadow-md transition-all flex items-center gap-2"
              >
                <Tv className="w-4 h-4 text-purple-400" />
                24-Hour Broadcast Player
              </button>

              <button
                onClick={() => setActiveTab('database')}
                className="px-4 py-2 bg-slate-900/80 hover:bg-slate-800 text-purple-200 border border-purple-700/40 rounded-xl text-xs sm:text-sm font-mono font-medium transition-colors flex items-center gap-2"
              >
                <Database className="w-4 h-4 text-purple-400" />
                Query Real SQLite Database
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Tab Views */}
        {activeTab === 'catalog' && (
          <div>
            <ArchiveStatsBar
              stats={stats}
              onFilter24h={() => setIs24hOnly(!is24hOnly)}
              is24hActive={is24hOnly}
            />

            <ArchiveCatalog
              broadcasts={broadcasts}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              is24hOnly={is24hOnly}
              setIs24hOnly={setIs24hOnly}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              onSelectBroadcast={handleSelectBroadcast}
              onOpenDownload={handleOpenDownload}
              onOpenNewBroadcastModal={() => setActiveTab('database')}
              onOpenFullYearDownload={() => setIsFullYearModalOpen(true)}
              isLoading={isLoading}
            />
          </div>
        )}

        {activeTab === 'player' && (
          <div>
            <BroadcastPlayer
              broadcast={selectedBroadcast}
              onOpenDownload={handleOpenDownload}
              onSelectBroadcast={handleSelectBroadcast}
              allBroadcasts={broadcasts}
            />

            {/* Quick Switcher Carousel below player */}
            <div className="mt-8">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-3 flex items-center gap-2">
                <Tv className="w-4 h-4 text-purple-400" />
                Switch to Another 2011 Broadcast Aircheck:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {broadcasts.slice(0, 6).map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handleSelectBroadcast(b.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedBroadcast?.id === b.id
                        ? 'bg-purple-950/70 border-purple-500 shadow-md ring-1 ring-purple-400'
                        : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-purple-300 mb-1">
                      <span>{b.airDate}</span>
                      <span className="font-bold">{b.durationFormatted}</span>
                    </div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{b.title}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                      {b.featuredShows.join(', ')}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'database' && (
          <DatabaseConsole
            onRefreshArchive={() => {
              fetchBroadcasts();
              fetchStats();
            }}
          />
        )}

        {activeTab === 'ia-sync' && <InternetArchiveSync />}

        {activeTab === 'guide' && <PreservationGuide />}
      </main>

      {/* Download Suite Modal (Single Broadcast) */}
      {downloadModalBroadcast && (
        <DownloadModal
          broadcast={downloadModalBroadcast}
          onClose={() => setDownloadModalBroadcast(null)}
        />
      )}

      {/* Full Year 2011 Single Master MP4 Modal */}
      {isFullYearModalOpen && (
        <FullYearDownloadModal
          stats={stats}
          onClose={() => setIsFullYearModalOpen(false)}
        />
      )}

      {/* Archival Footer */}
      <footer className="bg-[#05060a] border-t border-purple-950/60 py-6 px-4 text-xs font-mono text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-slate-300 font-bold mb-1">
              Syfy 2011 Broadcast Aircheck Vault (WOC) • NBCUniversal Cable Preservation
            </div>
            <p className="text-[11px] text-slate-400">
              Preserved under Digital Millennium Copyright Act (DMCA) Section 108 & Fair Use for non-profit educational and broadcast preservation purposes.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-purple-300">
            <span>node:sqlite persistent database</span>
            <span>•</span>
            <span>Internet Archive metadata compatible</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">100% WOC</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
