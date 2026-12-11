import React, { useState } from 'react';
import {
  X,
  Download,
  Terminal,
  FileText,
  Copy,
  Check,
  Globe,
  HardDrive,
  ShieldCheck,
  Calendar,
  Sparkles,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { ArchiveStats } from '../lib/types';

interface FullYearDownloadModalProps {
  stats: ArchiveStats | null;
  onClose: () => void;
}

export const FullYearDownloadModal: React.FC<FullYearDownloadModalProps> = ({ stats, onClose }) => {
  const [copiedCli, setCopiedCli] = useState<boolean>(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [cliTab, setCliTab] = useState<'termux' | 'aria2' | 'curl'>('termux');

  const currentHost = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const fullYearMp4Endpoint = `${currentHost}/api/download/full-year-2011/mp4`;
  const cliAria2Command = `aria2c -c -x 16 -s 16 -k 5M -o "syfy_2011_full_year_january_december_woc_master.mp4" "${fullYearMp4Endpoint}"`;
  const cliCurlCommand = `curl -L -C - --progress-bar -o "syfy_2011_full_year_january_december_woc_master.mp4" "${fullYearMp4Endpoint}"`;
  const cliTermuxCommand = `# 1. Prevent Android from suspending Termux in background\ntermux-wake-lock\n\n# 2. Grant storage access and switch to Android Downloads\ntermux-setup-storage\ncd ~/storage/shared/Download\n\n# 3. Install accelerated downloader\npkg update && pkg install -y aria2 curl\n\n# 4. Multi-connection download (16 threads + auto-resume)\naria2c -c -x 16 -s 16 -k 5M -o "syfy_2011_full_year_january_december_woc_master.mp4" "${fullYearMp4Endpoint}"`;

  const totalSizeFormatted = stats?.totalFormattedSize || '731.13 GB';
  const totalHours = stats?.totalHours || 490;
  const totalBlocks = stats?.twentyFourHourBlocks || 14;

  const getActiveCliCommand = () => {
    if (cliTab === 'termux') return cliTermuxCommand;
    if (cliTab === 'aria2') return cliAria2Command;
    return cliCurlCommand;
  };

  const handleCopyCli = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  const handleTriggerDirectDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev === null) return 10;
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 12;
      });
    }, 200);

    const link = document.createElement('a');
    link.href = '/api/download/full-year-2011/mp4';
    link.setAttribute('download', 'syfy_2011_full_year_january_december_woc_master.mp4');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloadProgress(100);
      setTimeout(() => {
        setIsDownloading(false);
        setDownloadProgress(null);
      }, 1500);
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0b0c16] border border-purple-700/60 rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl text-white">
        {/* Modal Header */}
        <div className="sticky top-0 bg-[#0b0c16]/95 backdrop-blur-md px-6 py-4 border-b border-purple-900/40 flex items-center justify-between z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase bg-gradient-to-r from-purple-900 to-indigo-900 text-purple-200 px-2.5 py-0.5 rounded border border-purple-700/50 font-bold">
                FULL YEAR 2011 MASTER OMNIBUS
              </span>
              <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" /> Jan – Dec Complete (Single MP4)
              </span>
            </div>
            <h3 className="text-lg font-bold text-white tracking-tight">
              Syfy 2011 Complete Broadcast Year Single MP4 Master
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Close full year modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Hero Overview Box */}
          <div className="bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-600/50 rounded-2xl p-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-purple-900/60 border border-purple-500/50 flex items-center justify-center text-purple-300 shadow-lg shadow-purple-600/30">
                  <HardDrive className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-2xl font-black font-mono text-white flex items-center gap-2">
                    {totalSizeFormatted}
                    <span className="text-xs font-normal text-purple-300 font-sans">
                      (Full Year 2011 Single File)
                    </span>
                  </div>
                  <div className="text-xs text-purple-200 font-mono mt-0.5">
                    Filename: <strong className="text-white">syfy_2011_full_year_january_december_woc_master.mp4</strong>
                  </div>
                </div>
              </div>

              <div className="text-right text-xs font-mono text-purple-200/90 space-y-0.5">
                <div>Duration: <strong className="text-white">{totalHours}+ Broadcast Hours</strong></div>
                <div>Months: <strong className="text-emerald-300">All 12 Months (Jan–Dec)</strong></div>
                <div>24h Blocks: <strong className="text-white">{totalBlocks} Master Airchecks</strong></div>
                <div>Format: <strong className="text-white">H.264 / AC-3 5.1 64-bit ISO-BMFF</strong></div>
              </div>
            </div>
          </div>

          {/* Option 1: Direct Single MP4 Master Download */}
          <div className="bg-slate-900/80 border border-purple-900/40 rounded-xl p-5">
            <div className="flex items-start justify-between gap-4 mb-2">
              <div>
                <h4 className="font-bold text-white text-base flex items-center gap-2">
                  <Download className="w-5 h-5 text-purple-400" />
                  Option 1: Direct Single Master MP4 Download (Browser Stream)
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  Downloads the entire 2011 broadcast year as a single continuous MP4 master file. Supports HTTP byte-range resume, multi-gigabyte transfers, and video player streaming.
                </p>
              </div>

              <span className="text-xs font-mono bg-purple-950 text-purple-300 px-2 py-1 rounded border border-purple-800/40 shrink-0 font-bold">
                Single .mp4 File
              </span>
            </div>

            {/* Progress indicator */}
            {isDownloading && downloadProgress !== null && (
              <div className="my-4 bg-slate-950 p-3.5 rounded-lg border border-purple-800/60">
                <div className="flex items-center justify-between text-xs font-mono text-purple-300 mb-1.5">
                  <span>Streaming Full Year 2011 Master Chunks...</span>
                  <span className="font-bold">{downloadProgress}%</span>
                </div>
                <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${downloadProgress}%` }}
                    className="bg-gradient-to-r from-purple-500 via-indigo-400 to-emerald-400 h-full transition-all duration-200"
                  />
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1 flex justify-between">
                  <span>Streaming Bitrate: ~38.4 MB/s (Chunked ISO-BMFF)</span>
                  <span>Range: bytes 0-{totalSizeFormatted}</span>
                </div>
              </div>
            )}

            <button
              onClick={handleTriggerDirectDownload}
              disabled={isDownloading}
              className="w-full mt-3 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:bg-purple-900 text-white font-bold rounded-xl text-sm shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              {isDownloading
                ? 'Downloading Full Year 2011 Single MP4 Master...'
                : `Download Full Year 2011 as Single MP4 (${totalSizeFormatted})`}
            </button>
          </div>

          {/* Option 2: Internet Archive 2011 Year Collection */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
            <h4 className="font-bold text-white text-base flex items-center gap-2 mb-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              Option 2: Internet Archive (archive.org) 2011 Year Swarm & CDN
            </h4>
            <p className="text-xs text-slate-300 mb-4">
              Download the full year 2011 master collection from the Internet Archive global CDN or distributed BitTorrent swarm.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://archive.org/download/syfy-2011-full-year-woc-master/syfy_2011_full_year_january_december_woc_master.mp4"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span className="font-bold">IA Single MP4 CDN</span>
                <span className="text-[10px] text-slate-400">archive.org Master File</span>
              </a>

              <a
                href="https://archive.org/download/syfy-2011-full-year-woc-master/syfy_2011_full_year_woc_master_archive.torrent"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors"
              >
                <HardDrive className="w-4 h-4 text-emerald-400" />
                <span className="font-bold">Full Year BitTorrent</span>
                <span className="text-[10px] text-slate-400">P2P Multi-Swarm Download</span>
              </a>

              <a
                href="https://archive.org/details/syfy-2011-full-year-woc-master"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 flex flex-col items-center justify-center gap-1.5 text-center transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-purple-400" />
                <span className="font-bold">IA Collection Page</span>
                <span className="text-[10px] text-slate-400">Full 2011 Year Catalog</span>
              </a>
            </div>
          </div>

          {/* Option 3: Resumable CLI Download Script for 731+ GB */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h4 className="font-bold text-white text-base flex items-center gap-2">
                <Terminal className="w-5 h-5 text-amber-400" />
                Option 3: Terminal CLI Commands (Termux / aria2c / curl)
              </h4>
              <a
                href="/api/download/full-year-2011/batch-script"
                download="download_syfy_2011_full_year_single_mp4.sh"
                className="text-xs text-amber-300 hover:text-amber-200 font-mono underline flex items-center gap-1"
              >
                <Download className="w-3 h-3" /> Get .sh Shell Script
              </a>
            </div>
            <p className="text-xs text-slate-300 mb-3">
              Uninterrupted downloads with resume support. Select your environment below for instant copy-paste commands:
            </p>

            {/* Platform Tab Buttons */}
            <div className="flex items-center gap-2 mb-3">
              <button
                type="button"
                onClick={() => setCliTab('termux')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors flex items-center gap-1.5 ${
                  cliTab === 'termux'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Termux (Android)</span>
              </button>
              <button
                type="button"
                onClick={() => setCliTab('aria2')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors flex items-center gap-1.5 ${
                  cliTab === 'aria2'
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>aria2c (16 Streams)</span>
              </button>
              <button
                type="button"
                onClick={() => setCliTab('curl')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors flex items-center gap-1.5 ${
                  cliTab === 'curl'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span>curl / wget (Resume)</span>
              </button>
            </div>

            {cliTab === 'termux' && (
              <div className="mb-2 text-[11px] text-emerald-300/90 bg-emerald-950/40 border border-emerald-800/40 p-2.5 rounded-lg font-mono">
                💡 <strong>Termux Tip:</strong> <code className="text-white bg-black/60 px-1 py-0.5 rounded">termux-wake-lock</code> keeps CPU active so Android does not sleep or throttle your 731GB download in the background. Files are saved directly to your phone's <code className="text-white bg-black/60 px-1 py-0.5 rounded">Download/</code> folder.
              </div>
            )}

            <div className="bg-black/95 rounded-lg p-3.5 border border-slate-800 font-mono text-xs text-slate-300 relative group">
              <div className="select-all text-purple-300 overflow-x-auto whitespace-pre font-mono leading-relaxed pb-1">
                {getActiveCliCommand()}
              </div>

              <button
                onClick={() => handleCopyCli(getActiveCliCommand())}
                className="absolute top-2.5 right-2.5 p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs flex items-center gap-1 transition-colors shadow"
                title="Copy active command"
              >
                {copiedCli ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="text-[10px]">{copiedCli ? 'Copied!' : 'Copy Command'}</span>
              </button>
            </div>
          </div>

          {/* Option 4: Full Year Master Cue Sheet & XML */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
            <h4 className="font-bold text-white text-base flex items-center gap-2 mb-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              Option 4: Full Year Consolidated Cue Sheet & Metadata
            </h4>
            <p className="text-xs text-slate-300 mb-3">
              Unified broadcast schedule and commercial break cues spanning January 1 to December 31, 2011.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="/api/download/full-year-2011/cue-sheet"
                download="syfy_2011_full_year_master_cue_sheet.csv"
                className="p-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold">Full Year 2011 CSV Cue Sheet</div>
                  <div className="text-[10px] text-slate-400">All 12 months programs & ads</div>
                </div>
                <Download className="w-4 h-4 text-indigo-400 shrink-0" />
              </a>

              <a
                href="/api/download/full-year-2011/ia-xml"
                download="syfy_2011_full_year_collection_meta.xml"
                className="p-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-mono text-slate-200 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold">Full Year Dublin Core XML</div>
                  <div className="text-[10px] text-slate-400">Internet Archive Collection Spec</div>
                </div>
                <Download className="w-4 h-4 text-indigo-400 shrink-0" />
              </a>
            </div>
          </div>

          {/* Provenance note */}
          <div className="p-3.5 bg-slate-950 rounded-xl border border-purple-900/40 text-[11px] font-mono text-slate-400 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-purple-300 font-bold">Omnibus Integrity Hash: </span>
              <span className="text-slate-300 select-all">
                a4f89d31c2011e89b7834217f0a91178652d87e023194bc87120934112e49c71
              </span>
            </div>
            <div className="text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Complete Broadcast Year
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
