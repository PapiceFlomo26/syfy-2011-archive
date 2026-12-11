import React from 'react';
import { BookOpen, ShieldCheck, Film, HardDrive, Tv, Sparkles, Check } from 'lucide-react';

export const PreservationGuide: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-950/70 via-slate-900 to-indigo-950/70 border border-purple-800/40 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-6 h-6 text-purple-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">
            Television Preservation Guide & WOC Aircheck Standards
          </h2>
        </div>
        <p className="text-xs text-purple-200/90 leading-relaxed">
          Comprehensive field guide to broadcast airchecks, television archivism standards, and the historical context of Syfy during the 2011 broadcast calendar year.
        </p>
      </div>

      {/* Section 1: What is WOC? */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          What is a "WOC" Aircheck? (With Original Commercials)
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          In television preservation and broadcast archiving communities (including the Internet Archive, Museum of Broadcast Communications, and VHS/DVR preservation guilds), <strong>WOC</strong> stands for <strong>"With Original Commercials"</strong>.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
          <div className="p-3 bg-slate-950 rounded-xl border border-emerald-900/40">
            <span className="text-emerald-400 font-bold block mb-1">WOC (Standard)</span>
            <p className="text-slate-300 text-[11px]">
              With Original Commercials: 100% uncut broadcast capture preserving all national sponsor ads, local cable inserts, network station IDs, and promotional bumpers.
            </p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 font-bold block mb-1">OB (Original Broadcast)</span>
            <p className="text-slate-300 text-[11px]">
              Recorded live off the airwaves during original broadcast transmission, though sometimes paused or trimmed during commercial intervals.
            </p>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 font-bold block mb-1">NOC (No Commercials)</span>
            <p className="text-slate-300 text-[11px]">
              Commercial breaks have been edited out. While saving storage, NOC captures lose significant cultural and historical broadcast context.
            </p>
          </div>
        </div>
      </div>

      {/* Section 2: Why 24-Hour Continuous Captures? */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Tv className="w-5 h-5 text-purple-400" />
          The Value of 24-Hour Long-Duration Broadcast Blocks
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          Archiving continuous 24-hour day blocks (from 06:00 AM to 06:00 AM the following morning) captures the entire programming rhythm of a cable network: morning classic marathons, daytime syndicated lineups, afternoon lead-ins, primetime scripted flagships, late-night creature features, and overnight airchecks.
        </p>
        <p className="text-xs text-slate-300 leading-relaxed">
          Continuous 24-hour files also preserve dynamic lower-third snipes (e.g., countdown bugs, "Up Next" animated bumpers, and live Twitter crawl bugs) that cannot be reconstructed from disc releases.
        </p>
      </div>

      {/* Section 3: Syfy in 2011 Context */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          Historical Overview: Syfy (NBCUniversal) in the Year 2011
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          The year 2011 was a watershed moment in the history of Syfy (formerly the SCI FI Channel, rebranded to Syfy in July 2009 with the "Imagine Greater" brand mantra):
        </p>

        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>Powerful Mondays:</strong> The powerhouse summer block of <em>Eureka</em> (Season 4.5), <em>Warehouse 13</em> (Season 3), and the series premiere of <em>Alphas</em> (starring David Strathairn) delivered some of the highest scripted ratings in basic cable history.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>End of the Stargate TV Era:</strong> On May 9, 2011, Syfy aired "Gauntlet", the series finale of <em>Stargate Universe</em>, bringing an end to 17 consecutive years of continuous first-run <em>Stargate</em> television broadcasting.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>Original Series Launches:</strong> The US adaptation of <em>Being Human</em> (starring Sam Witwer and Meaghan Rath) premiered in January 2011, and prosthetic makeup competition <em>Face Off</em> launched its breakout first season.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>Syfy Saturday Original Movies:</strong> Pop culture phenomena like <em>Mega Python vs. Gatoroid</em> (pairing pop rivals Debbie Gibson and Tiffany), <em>Swamp Shark</em>, and <em>Red Faction: Origins</em> defined the weekend late-night social viewing culture.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>31 Days of Halloween:</strong> October 2011 featured 24/7 horror broadcasts, the world premiere of <em>Zombie Apocalypse</em> (starring Ving Rhames), and TAPS's annual <em>Ghost Hunters Halloween Live</em> 6-hour interactive investigation.
            </span>
          </li>
        </ul>
      </div>

      {/* Section 4: Provenance & Technical Capture */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3 font-mono text-xs">
        <h3 className="text-base font-bold text-white flex items-center gap-2 font-sans">
          <HardDrive className="w-5 h-5 text-cyan-400" />
          Technical Capture Provenance & Hardware Specifications
        </h3>
        <p className="text-slate-300 leading-relaxed font-sans text-xs">
          The masters preserved in this 2011 archive were captured using lossless or high-bitrate digital broadcast equipment directly from North American cable systems:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] text-slate-300">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-cyan-400 font-bold block mb-1">Direct QAM / FireWire Dump</span>
            Bit-for-bit capture of the original digital cable MPEG-2 / H.264 transport stream (19.39 Mbps broadcast multiplex) directly from Scientific Atlanta / Motorola HD DVRs without analog re-encoding.
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
            <span className="text-cyan-400 font-bold block mb-1">Hauppauge HD-PVR Component</span>
            Hardware H.264 encoder capturing unencrypted analog component (YPbPr) video at 13.5 - 20 Mbps with optical SPDIF 5.1 Dolby Digital AC-3 multichannel audio pass-through.
          </div>
        </div>
      </div>

      {/* Section 5: Termux Android Terminal Commands Reference */}
      <div className="bg-slate-900/80 border border-emerald-900/40 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Tv className="w-5 h-5 text-emerald-400" />
            Termux (Android) Terminal Commands Guide for Large File Downloads
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/50 font-bold">
            Android CLI Guide
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Termux is an open-source Linux terminal emulator and environment for Android. To download 24-hour broadcast airchecks or the complete 2011 full-year omnibus directly onto Android storage without browser timeouts:
        </p>

        {/* 4-Step Termux Workflow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3.5 bg-black/90 rounded-xl border border-slate-800 space-y-1.5">
            <div className="text-emerald-400 font-bold text-[11px]">Step 1: Termux Storage & CPU Wake Lock</div>
            <p className="text-slate-400 text-[10px] font-sans">
              Grant Termux access to phone storage and prevent Android OS battery optimization from killing background downloads:
            </p>
            <div className="text-purple-300 select-all text-[11px] bg-slate-950 p-2 rounded border border-slate-900">
              termux-setup-storage<br />
              termux-wake-lock
            </div>
          </div>

          <div className="p-3.5 bg-black/90 rounded-xl border border-slate-800 space-y-1.5">
            <div className="text-emerald-400 font-bold text-[11px]">Step 2: Install aria2, curl, & ffmpeg</div>
            <p className="text-slate-400 text-[10px] font-sans">
              Update repositories and install the high-speed multi-connection downloader and video tools:
            </p>
            <div className="text-purple-300 select-all text-[11px] bg-slate-950 p-2 rounded border border-slate-900">
              pkg update && pkg install -y aria2 curl wget ffmpeg
            </div>
          </div>

          <div className="p-3.5 bg-black/90 rounded-xl border border-slate-800 space-y-1.5">
            <div className="text-emerald-400 font-bold text-[11px]">Step 3: Switch to Downloads Directory</div>
            <p className="text-slate-400 text-[10px] font-sans">
              Navigate so downloaded MP4 files appear in your phone's standard Downloads folder:
            </p>
            <div className="text-purple-300 select-all text-[11px] bg-slate-950 p-2 rounded border border-slate-900">
              cd ~/storage/shared/Download<br />
              pwd
            </div>
          </div>

          <div className="p-3.5 bg-black/90 rounded-xl border border-slate-800 space-y-1.5">
            <div className="text-emerald-400 font-bold text-[11px]">Step 4: Accelerated Resumable Download</div>
            <p className="text-slate-400 text-[10px] font-sans">
              Launch aria2c with 16 parallel connections and automatic byte-range continue:
            </p>
            <div className="text-purple-300 select-all text-[11px] bg-slate-950 p-2 rounded border border-slate-900 break-all">
              aria2c -c -x 16 -s 16 -o "syfy_2011_master.mp4" "URL"
            </div>
          </div>
        </div>

        {/* Termux Commands Cheat Sheet */}
        <div className="border border-slate-800 rounded-xl overflow-hidden text-xs">
          <div className="bg-slate-950 px-4 py-2 border-b border-slate-800 font-bold text-white text-[11px]">
            Essential Termux Terminal Commands Cheat Sheet
          </div>
          <div className="divide-y divide-slate-800/80 bg-slate-950/60 font-mono text-[11px]">
            <div className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-emerald-300 font-bold">termux-wake-lock</span>
              <span className="text-slate-400 font-sans text-[11px]">Prevents Android from putting Termux to sleep during long transfers</span>
            </div>
            <div className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-emerald-300 font-bold">termux-wake-unlock</span>
              <span className="text-slate-400 font-sans text-[11px]">Releases CPU wake lock when download finishes to save battery</span>
            </div>
            <div className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-emerald-300 font-bold">df -h</span>
              <span className="text-slate-400 font-sans text-[11px]">Check available free disk space on internal and SD card storage</span>
            </div>
            <div className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-emerald-300 font-bold">ls -lh</span>
              <span className="text-slate-400 font-sans text-[11px]">List files with human-readable file sizes (GB/MB)</span>
            </div>
            <div className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-emerald-300 font-bold">curl -C - -O -L &quot;URL&quot;</span>
              <span className="text-slate-400 font-sans text-[11px]">Download with standard curl, auto-resuming from where it left off</span>
            </div>
            <div className="p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <span className="text-emerald-300 font-bold">ffmpeg -i file.mp4</span>
              <span className="text-slate-400 font-sans text-[11px]">Inspect video streams, audio codecs (AC-3/AAC), bitrate, and resolution</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
