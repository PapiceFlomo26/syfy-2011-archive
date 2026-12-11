import React, { useState, useEffect } from 'react';
import {
  Database,
  Play,
  Terminal,
  Table,
  Layers,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileCode,
  Download,
  PlusCircle,
  RefreshCw,
} from 'lucide-react';
import { SqlQueryResult } from '../lib/types';

interface DatabaseConsoleProps {
  onRefreshArchive: () => void;
}

const QUERY_TEMPLATES = [
  {
    name: '24-Hour Continuous Broadcasts',
    sql: 'SELECT id, title, air_date, duration_formatted, filesize_formatted, resolution FROM broadcasts WHERE is_24_hour = 1 ORDER BY air_date ASC;',
  },
  {
    name: 'Month-by-Month Broadcast Hours & Filesize',
    sql: 'SELECT month, count(*) as aircheck_count, ROUND(sum(duration_seconds)/3600.0, 1) as total_hours, count(DISTINCT is_woc_verified) as woc_verified FROM broadcasts GROUP BY month_index ORDER BY month_index ASC;',
  },
  {
    name: 'Original 2011 Commercial Breaks (WOC)',
    sql: 'SELECT c.advertiser, c.spot_title, c.category, c.duration_sec, b.title as aired_during FROM commercials c JOIN broadcasts b ON c.broadcast_id = b.id LIMIT 25;',
  },
  {
    name: 'Most Popular Airchecks by Downloads',
    sql: 'SELECT title, air_date, download_count, view_count, filesize_formatted FROM broadcasts ORDER BY download_count DESC LIMIT 10;',
  },
  {
    name: 'Curator & Audit Logs',
    sql: 'SELECT id, action, target_id, details, created_at FROM curator_logs ORDER BY id DESC LIMIT 15;',
  },
];

export const DatabaseConsole: React.FC<DatabaseConsoleProps> = ({ onRefreshArchive }) => {
  const [sqlInput, setSqlInput] = useState<string>(QUERY_TEMPLATES[0].sql);
  const [queryResult, setQueryResult] = useState<SqlQueryResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'console' | 'schema' | 'add_record'>('console');

  // Form state for adding new aircheck to SQLite
  const [newTitle, setNewTitle] = useState<string>('Syfy 2011 Haven & Sanctuary Special Aircheck WOC');
  const [newAirDate, setNewAirDate] = useState<string>('2011-08-19');
  const [newDurationHours, setNewDurationHours] = useState<number>(24);
  const [newShows, setNewShows] = useState<string>('Haven, Sanctuary, Stargate SG-1');
  const [newAds, setNewAds] = useState<string>('Geico, PlayStation 3, Subway, Syfy Imagine Greater ID');
  const [newSource, setNewSource] = useState<string>('Hauppauge HD-PVR Master Digital QAM Capture');
  const [newDesc, setNewDesc] = useState<string>('Continuous uncompressed 2011 broadcast aircheck with full commercials intact.');
  const [formStatus, setFormStatus] = useState<string | null>(null);

  const executeSql = async (sqlToRun?: string) => {
    const query = sqlToRun || sqlInput;
    if (!query.trim()) return;

    setIsLoading(true);
    setFormStatus(null);
    try {
      const res = await fetch('/api/sql/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sql: query }),
      });
      const data = await res.json();
      if (!res.ok) {
        setQueryResult({
          columns: [],
          rows: [],
          rowCount: 0,
          executionTimeMs: 0,
          error: data.error || 'SQL Error',
        });
      } else {
        setQueryResult(data);
      }
    } catch (err: any) {
      setQueryResult({
        columns: [],
        rows: [],
        rowCount: 0,
        executionTimeMs: 0,
        error: err.message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Run initial query on mount
  useEffect(() => {
    executeSql(QUERY_TEMPLATES[0].sql);
  }, []);

  const handleAddNewRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFormStatus(null);

    try {
      const durationSeconds = newDurationHours * 3600;
      const res = await fetch('/api/broadcasts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle,
          airDate: newAirDate,
          durationSeconds,
          featuredShows: newShows.split(',').map((s) => s.trim()).filter(Boolean),
          commercialHighlights: newAds.split(',').map((s) => s.trim()).filter(Boolean),
          sourceMedia: newSource,
          description: newDesc,
          isWocVerified: true,
          hasStationIds: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFormStatus(`Error: ${data.error}`);
      } else {
        setFormStatus('Success: New aircheck successfully committed to SQLite database file!');
        onRefreshArchive();
        executeSql("SELECT * FROM broadcasts ORDER BY created_at DESC LIMIT 5;");
      }
    } catch (err: any) {
      setFormStatus(`Error: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Console Top Header */}
      <div className="bg-slate-900/90 border border-purple-900/40 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950 border border-purple-700/50 flex items-center justify-center text-purple-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white tracking-tight">
                  Real SQLite Database Engine
                </h3>
                <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800/40 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Live node:sqlite
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Disk File: <span className="text-purple-300">data/syfy2011_archive.db</span> • Real ACID Transactions
              </p>
            </div>
          </div>

          {/* Sub tabs */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('console')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                activeTab === 'console'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              SQL Query Console
            </button>
            <button
              onClick={() => setActiveTab('schema')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                activeTab === 'schema'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Schema Inspector
            </button>
            <button
              onClick={() => setActiveTab('add_record')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors ${
                activeTab === 'add_record'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              + Add Record to DB
            </button>
          </div>
        </div>

        {/* Tab 1: SQL Console */}
        {activeTab === 'console' && (
          <div className="space-y-4">
            {/* Quick Query Templates */}
            <div>
              <span className="text-[11px] font-mono uppercase text-slate-400 block mb-1.5">
                Pre-Loaded Archival SQL Queries:
              </span>
              <div className="flex flex-wrap gap-2">
                {QUERY_TEMPLATES.map((tmpl, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSqlInput(tmpl.sql);
                      executeSql(tmpl.sql);
                    }}
                    className="text-xs bg-slate-950/80 hover:bg-purple-950/60 text-purple-300 hover:text-purple-200 border border-purple-900/40 hover:border-purple-600 rounded-lg px-2.5 py-1 font-mono transition-colors"
                  >
                    {tmpl.name}
                  </button>
                ))}
              </div>
            </div>

            {/* SQL Input Area */}
            <div className="relative">
              <textarea
                value={sqlInput}
                onChange={(e) => setSqlInput(e.target.value)}
                rows={3}
                className="w-full bg-black/90 border border-slate-800 focus:border-purple-500 rounded-xl p-3 font-mono text-xs text-purple-200 focus:outline-none transition-colors"
                placeholder="Enter SQL (SELECT, INSERT, UPDATE, PRAGMA)..."
              />
              <button
                onClick={() => executeSql()}
                disabled={isLoading}
                className="absolute bottom-3 right-3 px-4 py-1.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 text-white font-mono text-xs font-semibold rounded-lg shadow-md shadow-purple-600/30 flex items-center gap-1.5 transition-all"
              >
                {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                Execute SQL
              </button>
            </div>

            {/* Results Table */}
            {queryResult && (
              <div className="bg-black/90 border border-slate-800 rounded-xl overflow-hidden">
                <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-3">
                    <span>
                      Returned: <strong className="text-white">{queryResult.rowCount}</strong> rows
                    </span>
                    <span>•</span>
                    <span>
                      Execution Time: <strong className="text-emerald-400">{queryResult.executionTimeMs} ms</strong>
                    </span>
                  </div>

                  {queryResult.error ? (
                    <span className="text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {queryResult.error}
                    </span>
                  ) : (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Valid Query
                    </span>
                  )}
                </div>

                <div className="max-h-80 overflow-auto">
                  {queryResult.rows.length === 0 ? (
                    <div className="p-6 text-center text-xs font-mono text-slate-400">
                      No records matched this SQL query.
                    </div>
                  ) : (
                    <table className="w-full text-left text-xs font-mono border-collapse">
                      <thead>
                        <tr className="bg-slate-900 border-b border-slate-800 text-slate-300 sticky top-0">
                          {queryResult.columns.map((col) => (
                            <th key={col} className="p-2.5 font-bold uppercase tracking-wider text-[11px] whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60">
                        {queryResult.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-purple-950/20 text-slate-300">
                            {queryResult.columns.map((col) => (
                              <td key={col} className="p-2.5 whitespace-nowrap max-w-xs truncate text-[11px]">
                                {row[col] !== null && row[col] !== undefined
                                  ? typeof row[col] === 'object'
                                    ? JSON.stringify(row[col])
                                    : String(row[col])
                                  : <span className="text-slate-600">NULL</span>}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Schema Inspector */}
        {activeTab === 'schema' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-black/80 rounded-xl border border-slate-800 font-mono text-xs">
              <h4 className="text-purple-300 font-bold mb-2 flex items-center gap-1.5">
                <Table className="w-4 h-4" /> TABLE: broadcasts (Master Airchecks)
              </h4>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                <li><strong className="text-cyan-300">id</strong> TEXT PRIMARY KEY</li>
                <li><strong className="text-cyan-300">title</strong> TEXT NOT NULL</li>
                <li><strong className="text-cyan-300">air_date</strong> TEXT NOT NULL (YYYY-MM-DD)</li>
                <li><strong className="text-cyan-300">month</strong> TEXT (e.g. 'January')</li>
                <li><strong className="text-cyan-300">duration_seconds</strong> INTEGER (e.g. 86400)</li>
                <li><strong className="text-cyan-300">filesize_bytes</strong> INTEGER</li>
                <li><strong className="text-cyan-300">is_24_hour</strong> INTEGER (1 = Yes)</li>
                <li><strong className="text-cyan-300">is_woc_verified</strong> INTEGER (1 = Yes)</li>
                <li><strong className="text-cyan-300">ia_identifier</strong> TEXT</li>
                <li><strong className="text-cyan-300">featured_shows</strong> TEXT (JSON)</li>
                <li><strong className="text-cyan-300">commercial_highlights</strong> TEXT (JSON)</li>
              </ul>
            </div>

            <div className="p-4 bg-black/80 rounded-xl border border-slate-800 font-mono text-xs">
              <h4 className="text-amber-300 font-bold mb-2 flex items-center gap-1.5">
                <Table className="w-4 h-4" /> TABLE: commercials (Original 2011 Ads)
              </h4>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                <li><strong className="text-cyan-300">id</strong> TEXT PRIMARY KEY</li>
                <li><strong className="text-cyan-300">broadcast_id</strong> TEXT (FK broadcasts.id)</li>
                <li><strong className="text-cyan-300">timestamp</strong> TEXT (HH:MM:SS)</li>
                <li><strong className="text-cyan-300">seconds</strong> INTEGER</li>
                <li><strong className="text-cyan-300">advertiser</strong> TEXT (e.g. 'Geico')</li>
                <li><strong className="text-cyan-300">spot_title</strong> TEXT</li>
                <li><strong className="text-cyan-300">category</strong> TEXT</li>
                <li><strong className="text-cyan-300">duration_sec</strong> INTEGER</li>
                <li><strong className="text-cyan-300">year_aired</strong> INTEGER (2011)</li>
              </ul>
            </div>

            <div className="p-4 bg-black/80 rounded-xl border border-slate-800 font-mono text-xs">
              <h4 className="text-sky-300 font-bold mb-2 flex items-center gap-1.5">
                <Table className="w-4 h-4" /> TABLE: segments (EPG Cue Sheet)
              </h4>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                <li><strong className="text-cyan-300">id</strong> TEXT PRIMARY KEY</li>
                <li><strong className="text-cyan-300">broadcast_id</strong> TEXT (FK broadcasts.id)</li>
                <li><strong className="text-cyan-300">start_time</strong> TEXT / <strong className="text-cyan-300">end_time</strong> TEXT</li>
                <li><strong className="text-cyan-300">type</strong> TEXT ('show', 'commercial_pod', 'station_id')</li>
                <li><strong className="text-cyan-300">title</strong> TEXT</li>
                <li><strong className="text-cyan-300">details</strong> TEXT</li>
              </ul>
            </div>

            <div className="p-4 bg-black/80 rounded-xl border border-slate-800 font-mono text-xs">
              <h4 className="text-emerald-300 font-bold mb-2 flex items-center gap-1.5">
                <Table className="w-4 h-4" /> TABLE: curator_logs (Audit Trail)
              </h4>
              <ul className="space-y-1 text-slate-300 text-[11px]">
                <li><strong className="text-cyan-300">id</strong> INTEGER PRIMARY KEY AUTOINCREMENT</li>
                <li><strong className="text-cyan-300">action</strong> TEXT</li>
                <li><strong className="text-cyan-300">target_id</strong> TEXT</li>
                <li><strong className="text-cyan-300">details</strong> TEXT</li>
                <li><strong className="text-cyan-300">created_at</strong> TEXT</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab 3: Add Record Form */}
        {activeTab === 'add_record' && (
          <form onSubmit={handleAddNewRecord} className="space-y-4 text-xs font-mono">
            {formStatus && (
              <div
                className={`p-3 rounded-xl border text-xs font-mono ${
                  formStatus.startsWith('Success')
                    ? 'bg-emerald-950/70 border-emerald-700/50 text-emerald-300'
                    : 'bg-red-950/70 border-red-700/50 text-red-300'
                }`}
              >
                {formStatus}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 mb-1">Aircheck Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Broadcast Air Date (in 2011)</label>
                <input
                  type="date"
                  value={newAirDate}
                  onChange={(e) => setNewAirDate(e.target.value)}
                  min="2011-01-01"
                  max="2011-12-31"
                  required
                  className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Duration (Hours)</label>
                <select
                  value={newDurationHours}
                  onChange={(e) => setNewDurationHours(Number(e.target.value))}
                  className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
                >
                  <option value={24}>24 Hours (Full-Day Continuous Master)</option>
                  <option value={16}>16 Hours (Day & Primetime Marathon)</option>
                  <option value={12}>12 Hours (Half-Day Block)</option>
                  <option value={8}>8 Hours (Primetime Showcase)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Source Media / Hardware</label>
                <input
                  type="text"
                  value={newSource}
                  onChange={(e) => setNewSource(e.target.value)}
                  className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Featured Programs (Comma separated)</label>
              <input
                type="text"
                value={newShows}
                onChange={(e) => setNewShows(e.target.value)}
                className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Original 2011 Commercial Highlights</label>
              <input
                type="text"
                value={newAds}
                onChange={(e) => setNewAds(e.target.value)}
                className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Archival Description</label>
              <textarea
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                rows={2}
                className="w-full bg-black/80 border border-slate-700 rounded-lg p-2.5 text-white focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-800 text-white font-bold rounded-xl shadow-lg shadow-purple-600/30 flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              Commit Aircheck to Real SQLite Database
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
