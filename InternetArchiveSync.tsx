import React, { useState, useEffect } from 'react';
import {
  Globe,
  Search,
  ExternalLink,
  Download,
  CheckCircle2,
  RefreshCw,
  Layers,
  FileText,
  Calendar,
  Eye,
} from 'lucide-react';

export const InternetArchiveSync: React.FC = () => {
  const [iaQuery, setIaQuery] = useState<string>('syfy 2011');
  const [iaData, setIaData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const fetchIaItems = async (q: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/ia/live-search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setIaData(data);
    } catch (err: any) {
      console.error('Error querying IA:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIaItems('syfy 2011');
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (iaQuery.trim()) {
      fetchIaItems(iaQuery.trim());
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-cyan-950/60 via-slate-900 to-purple-950/60 border border-cyan-800/40 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cyan-900/50 border border-cyan-700/50 flex items-center justify-center text-cyan-300">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Internet Archive (archive.org) Master Sync
                </h3>
                <span className="text-[10px] font-mono bg-cyan-950 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800/40 font-semibold">
                  API Connected
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono mt-0.5">
                Collection: <span className="text-cyan-300">syfy-broadcast-archives-2011</span> • TV Vault Metadata Protocol
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://archive.org/details/movies"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-mono font-medium border border-slate-700 flex items-center gap-1.5 transition-colors"
            >
              archive.org <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={iaQuery}
            onChange={(e) => setIaQuery(e.target.value)}
            placeholder="Query Internet Archive catalog (e.g. syfy 2011, warehouse 13, stargate universe)..."
            className="w-full bg-slate-900/90 border border-slate-800 focus:border-cyan-500 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800 text-white font-mono text-xs font-bold rounded-xl shadow-md shadow-cyan-600/30 flex items-center gap-2 transition-all"
        >
          {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
          Query IA API
        </button>
      </form>

      {/* Results Header */}
      {iaData && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between text-xs font-mono text-slate-300">
          <div>
            Data Source: <strong className="text-white">{iaData.source}</strong> ({iaData.status}) • Query: "{iaData.query}"
          </div>
          <div className="text-cyan-400 font-bold">
            {iaData.totalResults} Archive.org Items Indexed
          </div>
        </div>
      )}

      {/* Results Grid */}
      {iaData?.items && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {iaData.items.map((item: any, idx: number) => {
            const id = item.identifier || `ia-item-${idx}`;
            const directUrl = `https://archive.org/details/${id}`;
            const downloadUrl = `https://archive.org/download/${id}/${id}.mp4`;

            return (
              <div
                key={id}
                className="bg-[#0b0c14] border border-cyan-900/30 hover:border-cyan-500/60 rounded-xl p-4 shadow-lg flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                    <span className="text-cyan-400 font-semibold truncate max-w-[200px]">
                      {id}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {item.date || item.year || '2011'}
                    </span>
                  </div>

                  <h4 className="font-bold text-white text-sm leading-snug mb-2">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-3">
                    {item.description || 'Syfy broadcast aircheck preserve on the Internet Archive with original commercials.'}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-3 text-slate-400 text-[11px]">
                    <span className="flex items-center gap-1">
                      <Download className="w-3 h-3 text-cyan-400" /> {item.downloads || 450} DLs
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={downloadUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] flex items-center gap-1"
                    >
                      <Download className="w-3 h-3 text-cyan-400" /> Direct MP4
                    </a>

                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-900 text-cyan-300 rounded-lg text-[11px] border border-cyan-700/50 flex items-center gap-1"
                    >
                      Archive.org <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
