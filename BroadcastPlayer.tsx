import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Download,
  Tv,
  List,
  Sparkles,
  Info,
  Clock,
  Layers,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  FastForward,
  Rewind,
} from 'lucide-react';
import { BroadcastAircheck, ProgramSegment, CommercialPod } from '../lib/types';
import { formatSecondsToTime } from '../lib/broadcast-utils';

interface BroadcastPlayerProps {
  broadcast: BroadcastAircheck | null;
  onOpenDownload: (broadcast: BroadcastAircheck) => void;
  onSelectBroadcast: (id: string) => void;
  allBroadcasts: BroadcastAircheck[];
}

export const BroadcastPlayer: React.FC<BroadcastPlayerProps> = ({
  broadcast,
  onOpenDownload,
  onSelectBroadcast,
  allBroadcasts,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentSeconds, setCurrentSeconds] = useState<number>(3600); // start at 1h mark
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showScanlines, setShowScanlines] = useState<boolean>(true);
  const [showSyfyBug, setShowSyfyBug] = useState<boolean>(true);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '4:3'>('16:9');
  const [activeDrawerTab, setActiveDrawerTab] = useState<'segments' | 'commercials' | 'tech'>('segments');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  if (!broadcast) {
    return (
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
        <Tv className="w-16 h-16 mx-auto text-purple-400/60 mb-4 animate-bounce" />
        <h3 className="text-xl font-bold text-white mb-2">Select an Aircheck to Launch Broadcast Player</h3>
        <p className="text-sm max-w-md mx-auto mb-6">
          Choose any 24-hour continuous capture or primetime WOC broadcast from the catalog below.
        </p>
        {allBroadcasts.length > 0 && (
          <button
            onClick={() => onSelectBroadcast(allBroadcasts[0].id)}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-medium shadow-lg shadow-purple-600/30 transition-all inline-flex items-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            Play 2011 New Year's 24h Twilight Zone Master
          </button>
        )}
      </div>
    );
  }

  // Find active segment and commercial at current playhead
  const segments = broadcast.segments || [];
  const commercials = broadcast.commercials || [];

  const currentSegment = segments.find(
    (s) => currentSeconds >= s.startSeconds && currentSeconds < s.endSeconds
  ) || segments[0];

  const currentCommercial = commercials.find(
    (c) => Math.abs(currentSeconds - c.seconds) < 30
  );

  // Playback loop
  useEffect(() => {
    let lastTime = performance.now();

    const interval = setInterval(() => {
      if (isPlaying) {
        const now = performance.now();
        const deltaSec = ((now - lastTime) / 1000) * playbackRate;
        lastTime = now;

        setCurrentSeconds((prev) => {
          const next = prev + deltaSec;
          if (next >= broadcast.durationSeconds) {
            return 0; // loop
          }
          return next;
        });
      } else {
        lastTime = performance.now();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, playbackRate, broadcast.durationSeconds]);

  // Canvas visual aircheck renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frame = 0;
    const render = () => {
      frame++;
      const w = canvas.width;
      const h = canvas.height;

      // Dark background with cosmic/nebula tones (Syfy aesthetic)
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#0c071e');
      grad.addColorStop(0.5, '#160d38');
      grad.addColorStop(1, '#080512');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle dynamic noise / scan beam
      ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
      for (let i = 0; i < 40; i++) {
        const rx = Math.random() * w;
        const ry = Math.random() * h;
        ctx.fillRect(rx, ry, Math.random() * 4, 1);
      }

      // Center Program Card Simulation
      ctx.save();
      // Glow behind broadcast title
      const radGlow = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, 280);
      radGlow.addColorStop(0, 'rgba(147, 51, 234, 0.25)');
      radGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radGlow;
      ctx.fillRect(0, 0, w, h);

      // Display Broadcast Graphic & Information
      ctx.textAlign = 'center';
      ctx.fillStyle = '#a855f7';
      ctx.font = 'bold 15px monospace';
      ctx.fillText(`NBCUNIVERSAL CABLE ARCHIVE • AIR DATE: ${broadcast.airDate}`, w / 2, h / 2 - 80);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px system-ui, sans-serif';
      const showTitle = currentSegment ? currentSegment.title : broadcast.title;
      ctx.fillText(showTitle.length > 48 ? showTitle.slice(0, 48) + '...' : showTitle, w / 2, h / 2 - 40);

      // Status pill
      ctx.fillStyle = currentCommercial ? '#f59e0b' : '#38bdf8';
      ctx.font = 'bold 13px monospace';
      const statusText = currentCommercial
        ? `[ORIGINAL 2011 COMMERCIAL BREAK: ${currentCommercial.advertiser.toUpperCase()}]`
        : `[PROGRAM SEGMENT • WOC MASTER BROADCAST]`;
      ctx.fillText(statusText, w / 2, h / 2 - 10);

      if (currentCommercial) {
        ctx.fillStyle = '#fed7aa';
        ctx.font = '14px system-ui, sans-serif';
        ctx.fillText(`"${currentCommercial.spotTitle}" (${currentCommercial.category})`, w / 2, h / 2 + 18);
      } else if (currentSegment?.details) {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '13px system-ui, sans-serif';
        ctx.fillText(currentSegment.details.slice(0, 65), w / 2, h / 2 + 18);
      }

      // Audio VU equalizer simulation
      const barCount = 28;
      const barWidth = 7;
      const barSpacing = 4;
      const startX = w / 2 - ((barCount * (barWidth + barSpacing)) / 2);
      for (let b = 0; b < barCount; b++) {
        const heightMultiplier = isPlaying ? Math.abs(Math.sin((frame * 0.1) + b * 0.4) * 35) + 4 : 4;
        ctx.fillStyle = b > 22 ? '#ef4444' : b > 16 ? '#f59e0b' : '#a855f7';
        ctx.fillRect(startX + b * (barWidth + barSpacing), h / 2 + 80 - heightMultiplier, barWidth, heightMultiplier);
      }
      ctx.restore();

      // Lower Third Animated Snipe (Syfy 2011 On-Air Graphic)
      ctx.save();
      const snipeHeight = 44;
      const snipeY = h - snipeHeight - 20;

      // Dark purple semi-transparent bar
      ctx.fillStyle = 'rgba(26, 16, 53, 0.88)';
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(24, snipeY, w - 48, snipeHeight, 8);
      ctx.fill();
      ctx.stroke();

      // Snipe text
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f3e8ff';
      ctx.font = 'bold 14px system-ui, sans-serif';
      const upcoming = segments.find((s) => s.startSeconds > currentSeconds);
      const snipeTitle = upcoming ? `NEXT ON SYFY: ${upcoming.title}` : `NOW AIRING: ${broadcast.title}`;
      ctx.fillText(snipeTitle.slice(0, 52), 42, snipeY + 27);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#c084fc';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`1080i QAM • AC3 5.1`, w - 42, snipeY + 27);
      ctx.restore();

      // Syfy Bug (Lower-Right Corner)
      if (showSyfyBug) {
        ctx.save();
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(216, 180, 254, 0.85)';
        ctx.font = '900 22px system-ui, sans-serif';
        ctx.shadowColor = '#9333ea';
        ctx.shadowBlur = 10;
        ctx.fillText('Syfy', w - 38, h - 75);

        ctx.font = 'bold 9px monospace';
        ctx.fillStyle = 'rgba(216, 180, 254, 0.7)';
        ctx.shadowBlur = 0;
        ctx.fillText('IMAGINE GREATER', w - 38, h - 64);
        ctx.restore();
      }

      // Aircheck Timestamp (Top Left)
      ctx.save();
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.fillRect(16, 16, 210, 32);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.4)';
      ctx.lineWidth = 1;
      ctx.strokeRect(16, 16, 210, 32);

      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(28, 32, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px monospace';
      ctx.fillText(`AIRCHECK ${formatSecondsToTime(Math.floor(currentSeconds))}`, 40, 36);
      ctx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [broadcast, currentSeconds, currentSegment, currentCommercial, isPlaying, showSyfyBug]);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    setCurrentSeconds(percentage * broadcast.durationSeconds);
  };

  const jumpToNextCommercial = () => {
    const nextCom = commercials.find((c) => c.seconds > currentSeconds + 5);
    if (nextCom) {
      setCurrentSeconds(nextCom.seconds);
    } else if (commercials.length > 0) {
      setCurrentSeconds(commercials[0].seconds);
    }
  };

  const jumpToNextShow = () => {
    const nextSeg = segments.find((s) => s.startSeconds > currentSeconds + 5 && s.type === 'show');
    if (nextSeg) {
      setCurrentSeconds(nextSeg.startSeconds);
    }
  };

  return (
    <div className="bg-[#0b0c14] border border-purple-900/40 rounded-2xl overflow-hidden shadow-2xl mb-8">
      {/* Player Header Bar */}
      <div className="bg-slate-950/90 border-b border-purple-900/30 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-950/80 text-purple-300 font-mono text-xs px-2 py-0.5 rounded border border-purple-700/40 font-bold">
              {broadcast.is24Hour ? '24-HOUR AIRCHECK MASTER' : `${broadcast.durationFormatted} BLOCK`}
            </span>
            <span className="text-slate-400 text-xs font-mono">
              {broadcast.airDate} ({broadcast.dayOfWeek})
            </span>
            <span className="bg-emerald-950/70 text-emerald-400 font-mono text-[10px] px-1.5 py-0.5 rounded border border-emerald-700/40 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> WOC VERIFIED
            </span>
          </div>
          <h2 className="text-lg font-bold text-white tracking-tight mt-0.5">
            {broadcast.title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Aspect Ratio Switch */}
          <button
            onClick={() => setAspectRatio(aspectRatio === '16:9' ? '4:3' : '16:9')}
            className="px-2.5 py-1 bg-slate-800/80 hover:bg-slate-700 text-slate-300 rounded text-xs font-mono transition-colors"
            title="Toggle Aspect Ratio (16:9 Widescreen / 4:3 Fullscreen)"
          >
            {aspectRatio}
          </button>

          {/* CRT Filter Switch */}
          <button
            onClick={() => setShowScanlines(!showScanlines)}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
              showScanlines
                ? 'bg-purple-900/60 text-purple-200 border border-purple-700/40'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700'
            }`}
            title="Toggle Vintage CRT Phosphor Scanlines"
          >
            CRT: {showScanlines ? 'ON' : 'OFF'}
          </button>

          {/* Syfy Bug Switch */}
          <button
            onClick={() => setShowSyfyBug(!showSyfyBug)}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
              showSyfyBug
                ? 'bg-purple-900/60 text-purple-200 border border-purple-700/40'
                : 'bg-slate-800/80 text-slate-400 hover:bg-slate-700'
            }`}
            title="Toggle On-Screen Syfy Channel Bug"
          >
            BUG: {showSyfyBug ? 'ON' : 'OFF'}
          </button>

          {/* Download Button */}
          <button
            onClick={() => onOpenDownload(broadcast)}
            className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            Download Options ({broadcast.filesizeFormatted})
          </button>
        </div>
      </div>

      {/* Screen Frame Container */}
      <div className="relative bg-black flex items-center justify-center overflow-hidden">
        <div
          className={`relative transition-all duration-300 ${
            aspectRatio === '4:3' ? 'aspect-[4/3] w-full max-w-4xl' : 'aspect-video w-full'
          }`}
        >
          <canvas
            ref={canvasRef}
            width={1280}
            height={720}
            className="w-full h-full block object-contain"
          />

          {/* CRT Scanline Overlay */}
          {showScanlines && <div className="absolute inset-0 crt-scanlines" />}
        </div>
      </div>

      {/* 24-Hour Timeline Scrubber Bar */}
      <div className="bg-slate-950 px-5 pt-3 pb-2 border-t border-slate-800">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1.5">
          <div className="flex items-center gap-3">
            <span className="text-purple-300 font-bold">
              {formatSecondsToTime(Math.floor(currentSeconds))}
            </span>
            <span>/</span>
            <span>{broadcast.durationFormatted}</span>
            <span className="text-[11px] text-slate-500">
              ({Math.round((currentSeconds / broadcast.durationSeconds) * 100)}% through broadcast)
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <span className="flex items-center gap-1 text-sky-400">
              <span className="w-2 h-2 rounded-full bg-sky-400" /> Show Programs
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Commercial Breaks (WOC)
            </span>
            <span className="flex items-center gap-1 text-purple-400">
              <span className="w-2 h-2 rounded-full bg-purple-400" /> Station IDs
            </span>
          </div>
        </div>

        {/* Interactive Timeline Track */}
        <div
          onClick={handleSeek}
          className="relative h-6 bg-slate-900 rounded-lg cursor-pointer overflow-hidden border border-slate-800 hover:border-purple-600 transition-colors"
          title="Click anywhere to jump in 24-hour broadcast"
        >
          {/* Segment Blocks */}
          {segments.map((seg) => {
            const leftPct = (seg.startSeconds / broadcast.durationSeconds) * 100;
            const widthPct = ((seg.endSeconds - seg.startSeconds) / broadcast.durationSeconds) * 100;
            const bgClass =
              seg.type === 'commercial_pod'
                ? 'bg-amber-600/70 hover:bg-amber-500'
                : seg.type === 'station_id'
                ? 'bg-purple-600/70 hover:bg-purple-500'
                : 'bg-sky-700/60 hover:bg-sky-600';

            return (
              <div
                key={seg.id}
                style={{ left: `${leftPct}%`, width: `${Math.max(0.5, widthPct)}%` }}
                className={`absolute top-0 bottom-0 ${bgClass} transition-colors border-r border-black/30`}
                title={`${seg.title} (${seg.startTime} - ${seg.endTime})`}
              />
            );
          })}

          {/* Current Playhead */}
          <div
            style={{ left: `${(currentSeconds / broadcast.durationSeconds) * 100}%` }}
            className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_#fff] z-10 pointer-events-none"
          />
        </div>
      </div>

      {/* Control Buttons Bar */}
      <div className="bg-[#0e0f18] px-5 py-3 border-t border-purple-900/20 flex flex-wrap items-center justify-between gap-4">
        {/* Play/Pause & Jumps */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-xl bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-600/30 transition-all"
            aria-label={isPlaying ? 'Pause broadcast aircheck' : 'Play broadcast aircheck'}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={() => setCurrentSeconds((prev) => Math.max(0, prev - 30))}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Rewind 30 seconds"
          >
            <Rewind className="w-4 h-4" />
          </button>

          <button
            onClick={() => setCurrentSeconds((prev) => Math.min(broadcast.durationSeconds, prev + 30))}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Fast forward 30 seconds"
          >
            <FastForward className="w-4 h-4" />
          </button>

          <button
            onClick={() => setCurrentSeconds(0)}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Restart from beginning of aircheck"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <div className="h-6 w-px bg-slate-800 mx-1" />

          {/* Jump to Commercial Pod */}
          <button
            onClick={jumpToNextCommercial}
            className="px-3 py-1.5 bg-amber-950/60 hover:bg-amber-900/80 text-amber-300 rounded-lg text-xs font-mono font-medium border border-amber-800/40 flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Jump to Next 2011 Commercial Break
          </button>

          <button
            onClick={jumpToNextShow}
            className="px-3 py-1.5 bg-sky-950/60 hover:bg-sky-900/80 text-sky-300 rounded-lg text-xs font-mono font-medium border border-sky-800/40 flex items-center gap-1.5 transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            Next Show Block
          </button>
        </div>

        {/* Speed & Volume Controls */}
        <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded-lg border border-slate-800">
            <span>Speed:</span>
            {[1, 2, 4, 8].map((rate) => (
              <button
                key={rate}
                onClick={() => setPlaybackRate(rate)}
                className={`px-1.5 py-0.5 rounded text-xs transition-colors ${
                  playbackRate === rate ? 'bg-purple-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-400'
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Cue Sheet & Commercial Drawer */}
      <div className="bg-[#08090f] border-t border-purple-900/30 p-5">
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4">
          <button
            onClick={() => setActiveDrawerTab('segments')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeDrawerTab === 'segments'
                ? 'bg-purple-600/90 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            EPG Program Cue Sheet ({segments.length} segments)
          </button>

          <button
            onClick={() => setActiveDrawerTab('commercials')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeDrawerTab === 'commercials'
                ? 'bg-amber-600/90 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            2011 Commercial Pods ({commercials.length} indexed)
          </button>

          <button
            onClick={() => setActiveDrawerTab('tech')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
              activeDrawerTab === 'tech'
                ? 'bg-purple-600/90 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            Archival Specs & Internet Archive
          </button>
        </div>

        {/* Tab 1: Segments */}
        {activeDrawerTab === 'segments' && (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {segments.map((seg) => {
              const isActive = currentSegment?.id === seg.id;
              return (
                <div
                  key={seg.id}
                  onClick={() => setCurrentSeconds(seg.startSeconds)}
                  className={`p-2.5 rounded-xl border text-xs cursor-pointer flex items-center justify-between gap-4 transition-all ${
                    isActive
                      ? 'bg-purple-950/60 border-purple-500 shadow-md ring-1 ring-purple-500/50'
                      : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-purple-300 font-bold text-[11px] bg-slate-950 px-2 py-0.5 rounded border border-purple-900/40">
                      {seg.startTime}
                    </span>
                    <div>
                      <div className="font-medium text-white flex items-center gap-2">
                        {seg.title}
                        {seg.seasonEpisode && (
                          <span className="text-[10px] text-purple-400 font-mono">
                            [{seg.seasonEpisode}]
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">{seg.details}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-semibold ${
                        seg.type === 'commercial_pod'
                          ? 'bg-amber-950/80 text-amber-300 border border-amber-800/40'
                          : seg.type === 'station_id'
                          ? 'bg-purple-950/80 text-purple-300 border border-purple-800/40'
                          : 'bg-sky-950/80 text-sky-300 border border-sky-800/40'
                      }`}
                    >
                      {seg.type.replace('_', ' ')}
                    </span>
                    <button
                      className="p-1 text-slate-400 hover:text-purple-300"
                      title="Jump to this time"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Commercials */}
        {activeDrawerTab === 'commercials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto pr-1">
            {commercials.map((com) => {
              const isNearby = Math.abs(currentSeconds - com.seconds) < 20;
              return (
                <div
                  key={com.id}
                  onClick={() => setCurrentSeconds(com.seconds)}
                  className={`p-3 rounded-xl border text-xs cursor-pointer flex flex-col justify-between gap-2 transition-all ${
                    isNearby
                      ? 'bg-amber-950/60 border-amber-500 shadow-md ring-1 ring-amber-500/50'
                      : 'bg-slate-900/60 border-slate-800/80 hover:bg-slate-800/60 hover:border-amber-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-amber-300 font-bold text-[11px] bg-slate-950 px-2 py-0.5 rounded border border-amber-900/40">
                      {com.timestamp}
                    </span>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded font-semibold bg-amber-950/80 text-amber-300 border border-amber-800/40">
                      {com.category}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-bold text-white text-sm">{com.spotTitle}</h4>
                    <p className="text-[11px] text-amber-200/80 mt-0.5">
                      Advertiser: <strong className="text-white">{com.advertiser}</strong> • {com.durationSec}s
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 italic">{com.notes}</p>
                  </div>

                  <div className="text-[10px] text-slate-500 font-mono flex items-center justify-between pt-1 border-t border-slate-800/60">
                    <span>Aired on Syfy Cable 2011</span>
                    <span className="text-amber-400 flex items-center gap-1">
                      Jump to Ad <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 3: Technical Provenance */}
        {activeDrawerTab === 'tech' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase tracking-wider block mb-1">
                Broadcast Provenance
              </span>
              <p className="text-slate-200 mb-1"><strong>Source:</strong> {broadcast.sourceMedia}</p>
              <p className="text-slate-200 mb-1"><strong>Air Date:</strong> {broadcast.airDate} ({broadcast.dayOfWeek})</p>
              <p className="text-slate-200"><strong>WOC Status:</strong> 100% Complete with Original Commercials</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase tracking-wider block mb-1">
                Container & Encoding
              </span>
              <p className="text-slate-200 mb-1"><strong>Resolution:</strong> {broadcast.resolution}</p>
              <p className="text-slate-200 mb-1"><strong>Aspect Ratio:</strong> {broadcast.aspectRatio}</p>
              <p className="text-slate-200 mb-1"><strong>Audio:</strong> {broadcast.audioFormat}</p>
              <p className="text-slate-200"><strong>Bitrate:</strong> {broadcast.bitrateMbps} Mbps MPEG-4 AVC</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase tracking-wider block mb-1">
                Internet Archive Link
              </span>
              <p className="text-slate-200 mb-1 truncate"><strong>ID:</strong> {broadcast.iaIdentifier}</p>
              <p className="text-slate-200 mb-2 truncate"><strong>Collection:</strong> {broadcast.iaCollection}</p>
              <a
                href={broadcast.iaItemUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-semibold text-xs"
              >
                Open Archive.org Details <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
