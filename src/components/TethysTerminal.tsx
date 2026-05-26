import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  Cpu, 
  Activity, 
  ShieldCheck, 
  Wifi, 
  Clock, 
  RefreshCw, 
  Sliders, 
  Play, 
  AlertTriangle, 
  FileText, 
  Lock, 
  Unlock,
  CornerDownRight,
  Database
} from 'lucide-react';
import { SystemCoreState, TerminalLog } from '../types';
import { INITIAL_LOGS, BLACKSHORES_MEMBERS } from '../data/members';
// @ts-ignore
import tethysCoreBanner from '../assets/images/tethys_core_banner_1779762344414.png';

interface TethysTerminalProps {
  onNavigateToMembers: () => void;
  onFilterMember: (id: string) => void;
}

export default function TethysTerminal({ onNavigateToMembers, onFilterMember }: TethysTerminalProps) {
  // Systems State Simulation
  const [sysState, setSysState] = useState<SystemCoreState>({
    cpuUsage: 42,
    memoryUsage: 68,
    neuralSync: 94.6,
    tethysIntegrity: 98.7,
    resonanceFlux: 104,
    encryptionKey: 'X-TETHYS-E99_SECURE'
  });

  const [logs, setLogs] = useState<TerminalLog[]>(INITIAL_LOGS);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'TethiOS v4.18 CORE INTERFACE INITIALIZED...',
    'Welcome back, authorized Administrator.',
    'Enter [/help] into the decryptor console below to begin terminal query.'
  ]);
  const [activeDecryptionId, setActiveDecryptionId] = useState<string | null>(null);
  const [decryptProgress, setDecryptProgress] = useState(0);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [isOverloaded, setIsOverloaded] = useState(false);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Time ticker
  const [currentTime, setCurrentTime] = useState(new Date().toISOString().slice(11, 19));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toISOString().slice(11, 19));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // System fluctuating effect
  useEffect(() => {
    const interval = setInterval(() => {
      setSysState(prev => {
        const deltaCpu = (Math.random() - 0.5) * 6;
        const deltaMem = (Math.random() - 0.5) * 4;
        const deltaSync = (Math.random() - 0.5) * 0.4;
        const deltaFlux = (Math.random() - 0.5) * 8;

        return {
          ...prev,
          cpuUsage: Math.min(Math.max(Math.round(prev.cpuUsage + deltaCpu), 20), 85),
          memoryUsage: Math.min(Math.max(Math.round(prev.memoryUsage + deltaMem), 50), 90),
          neuralSync: parseFloat(Math.min(Math.max(prev.neuralSync + deltaSync, 90.0), 100.0).toFixed(2)),
          resonanceFlux: Math.min(Math.max(Math.round(prev.resonanceFlux + deltaFlux), 80), 150)
        };
      });

      // Occasional log generator
      if (Math.random() > 0.8) {
        const logCategories = ['CORE', 'MEMORIES', 'FLUX', 'DEFENSE', 'LINK'];
        const logTypes: ('info' | 'warning' | 'success')[] = ['info', 'warning', 'success'];
        const selectedType = logTypes[Math.floor(Math.random() * logTypes.length)];
        const category = logCategories[Math.floor(Math.random() * logCategories.length)];
        
        const randomMessages: Record<string, string[]> = {
          CORE: [
            'Synapse nodes updated at subterranean level 12.',
            'Tethys central clock cycle calibrated with atomic standard.',
            'Holographic matrix refresh done in 12ms.'
          ],
          MEMORIES: [
            'Fragmented wail sounds cataloged from Huanglong borders.',
            'Stellar sequence database cleared for incoming v2.8 nodes.',
            'Aura readings synchronized from Shorekeeper coordinates.'
          ],
          FLUX: [
            'Resonance field ripples observed. Stabilizer core activated.',
            'Aether intensity within threshold: 44.5 MHz.',
            'Undersea thermal pressure venting cycle initiated.'
          ],
          DEFENSE: [
            'Hacker signature trace deflected at outer firewalls.',
            'Security credentials refreshed for Blackshores operative files.',
            'Holographic camo system operational across islands.'
          ],
          LINK: [
            'Operational link speed aligned at 4.2 Pbps.',
            'Satellite frequency locked with Pioneer core.'
          ]
        };

        const list = randomMessages[category] || ['System heartbeat logged successfully.'];
        const message = list[Math.floor(Math.random() * list.length)];
        
        const newLog: TerminalLog = {
          id: `log-${Date.now()}`,
          timestamp: new Date().toISOString().slice(11, 19),
          type: selectedType,
          category,
          message
        };

        setLogs(prevLogs => [newLog, ...prevLogs.slice(0, 14)]);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Scroll terminal to bottom
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalOutput]);

  // Terminal commands handling
  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalInput.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];
    response.push(`> ${terminalInput}`);

    const parts = cmd.split(' ');
    const command = parts[0];
    const argument = parts.slice(1).join(' ');

    switch (command) {
      case '/help':
        response.push('=== AVAILABLE TETHYS COMMANDS ===');
        response.push('/help                       - List available terminal protocols.');
        response.push('/members                    - Summarize secure operative rosters.');
        response.push('/status                     - Query real-time neural core indicators.');
        response.push('/decrypt <id>               - Access deep files (e.g. /decrypt shorekeeper).');
        response.push('/overload                   - Toggle core alert mode.');
        response.push('/clear                      - Wipe operational console lines.');
        break;

      case '/members':
        response.push('=== DETECTED BLACKSHORES CLASSIFIED OPERATIVES ===');
        BLACKSHORES_MEMBERS.forEach(m => {
          response.push(`[${m.codename}] ${m.name} - ${m.element} ${m.weapon} (${m.role})`);
        });
        response.push('Use [/decrypt <name>] to access precise personal bios and combat data.');
        break;

      case '/status':
        response.push('=== CENTRAL SYSTEM DATA RETRIEVAL ===');
        response.push(`HOST NETWORK    : Tethys Neural Sync Core`);
        response.push(`SYNC RATIE      : ${sysState.neuralSync}% (Excellent Alignment)`);
        response.push(`CPU MATRIX LOAD : ${sysState.cpuUsage}%`);
        response.push(`RESERVE MEMORY  : ${sysState.memoryUsage}%`);
        response.push(`RESONANCE FLUX  : ${sysState.resonanceFlux} Ghz`);
        response.push(`CORE KEY        : ${sysState.encryptionKey}`);
        response.push(`SECURITY LAYER  : DEEP ABSYSS SECURITY MODE (Active)`);
        break;

      case '/decrypt':
        if (!argument) {
          response.push('Error: Decryption parameter missing. Usage: /decrypt <member_id>');
          response.push('Example: /decrypt shorekeeper | /decrypt camellya | /decrypt aalto | /decrypt encore | /decrypt galbrena | /decrypt buling');
        } else {
          const match = BLACKSHORES_MEMBERS.find(
            m => m.id.toLowerCase() === argument.toLowerCase() || m.name.toLowerCase() === argument.toLowerCase()
          );
          if (match) {
            response.push(`INITIATING COGNITIVE DECRYPTION PATTERN ON: ${match.name.toUpperCase()}`);
            response.push(`TARGET CODENAME   : ${match.codename}`);
            response.push(`DECRYPTION SECKEY : ${match.decryptionKey}`);
            response.push(`Accessing frequency database... Success: True.`);
            response.push(`Redirecting terminal focus...`);
            
            // Decryption simulation
            triggerDecryptionProcess(match.id);
          } else {
            response.push(`Access Denied: Unrecognized frequency ID "${argument}".`);
            response.push('Check operative listing with [/members].');
          }
        }
        break;

      case '/overload':
        setIsOverloaded(!isOverloaded);
        response.push(`WARNING: CORE VISUAL THEME REDISTRIBUTION TO [${!isOverloaded ? "ALERT MODE" : "ABYSS MODE"}].`);
        break;

      case '/clear':
        setTerminalOutput([]);
        setTerminalInput('');
        return;

      default:
        response.push(`Command error: "${command}" is unrecognized.`);
        response.push('Type [/help] to display authorized command sets.');
    }

    setTerminalOutput(prev => [...prev, ...response]);
    setTerminalInput('');
  };

  const triggerDecryptionProcess = (memberId: string) => {
    setIsDecrypting(true);
    setActiveDecryptionId(memberId);
    setDecryptProgress(0);

    const interval = setInterval(() => {
      setDecryptProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDecrypting(false);
            onFilterMember(memberId);
          }, 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 10;
      });
    }, 150);
  };

  return (
    <div className={`space-y-6 ${isOverloaded ? 'theme-overload' : ''}`}>
      {/* Cinematic Main Terminal Welcome */}
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-slate-950/40 p-4 md:p-8 backdrop-blur-md">
        {/* Glow ambient lines */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="space-y-4 md:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/30 px-3 py-1 font-mono text-xs text-cyan-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              TETHYS_SYSTEM_ONLINE v4.18
            </div>

            <h1 className="font-heading font-bold text-3xl md:text-5xl tracking-tight text-white">
              BLACKSHORES <span className="text-cyan-400 relative">DATA MATRIX<span className="absolute left-0 bottom-0 h-[2px] w-full bg-gradient-to-r from-cyan-400 to-indigo-500"></span></span>
            </h1>

            <p className="max-w-2xl text-slate-300 leading-relaxed text-sm md:text-base">
              The secret monitoring node placed deep inside the ocean rifts to observe and coordinate frequencies across Huanglong and beyond. Access classification indexes, regulate cosmic sync metrics, and explore dossiers of crucial Blackshores combat operatives.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={onNavigateToMembers}
                id="btn-access-database"
                className="group relative px-6 py-2.5 rounded-lg border border-cyan-400 bg-cyan-950/20 font-mono text-xs text-cyan-400 uppercase tracking-widest font-semibold overflow-hidden hover:bg-cyan-400 hover:text-black cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(0,243,255,0.1)] hover:shadow-[0_0_25px_rgba(0,243,255,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Database size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                  Access Dossier DB
                </span>
              </button>
              
              <button 
                onClick={() => {
                  setTerminalOutput(prev => [...prev, '--- MANUAL HARDWARE RE-SYNC INITIATED ---', 'Broadcasting frequency scan across 6 cosmic matrix quadrants...', 'Status: Operational stability restored.']);
                }}
                id="btn-sync-tethys"
                className="px-6 py-2.5 rounded-lg border border-slate-700 bg-slate-900/30 font-mono text-xs text-slate-300 uppercase tracking-widest font-semibold hover:border-indigo-400 hover:text-indigo-400 cursor-pointer transition-all duration-300"
              >
                Force Re-Sync
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            <div className="relative p-2 rounded-xl border border-cyan-500/15 bg-black/60 max-w-[280px] w-full overflow-hidden shadow-2xl">
              <img 
                src={tethysCoreBanner} 
                alt="Tethys Core Banner" 
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-video object-cover rounded-lg opacity-85 hover:opacity-100 transition-opacity"
              />
              <div className="mt-2 text-center font-mono text-[10px] text-cyan-400/70 border-t border-cyan-500/10 pt-2 flex justify-between items-center px-1">
                <span>SECTOR: OCEAN_RIFT</span>
                <span>STATUS: LOCKED_READ</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tethys System Status Widget - Responsive Grid */}
      {/* Horizontal on desktop, vertical on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div id="stat-sync" className="rounded-xl border border-cyan-500/10 bg-slate-950/30 p-4 backdrop-blur-md flex items-center gap-4 transition-all hover:border-cyan-500/20">
          <div className="rounded-lg bg-cyan-950/50 p-2.5 text-cyan-400">
            <Activity size={20} className="animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Neural Sync Rate</div>
            <div className="font-heading font-bold text-lg text-white font-mono mt-0.5">{sysState.neuralSync}%</div>
            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div 
                className="bg-cyan-400 h-full rounded-full transition-all duration-500" 
                style={{ width: `${sysState.neuralSync}%` }} 
              />
            </div>
          </div>
        </div>

        <div id="stat-cpu" className="rounded-xl border border-cyan-500/10 bg-slate-950/30 p-4 backdrop-blur-md flex items-center gap-4 transition-all hover:border-cyan-500/20">
          <div className="rounded-lg bg-indigo-950/50 p-2.5 text-indigo-400">
            <Cpu size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Tethys Core Load</div>
            <div className="font-heading font-bold text-lg text-white font-mono mt-0.5">{sysState.cpuUsage}%</div>
            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div 
                className="bg-indigo-500 h-full rounded-full transition-all duration-1000" 
                style={{ width: `${sysState.cpuUsage}%` }} 
              />
            </div>
          </div>
        </div>

        <div id="stat-flux" className="rounded-xl border border-cyan-500/10 bg-slate-950/30 p-4 backdrop-blur-md flex items-center gap-4 transition-all hover:border-cyan-500/20">
          <div className="rounded-lg bg-cyan-950/50 p-2.5 text-teal-400">
            <RefreshCw size={20} className="animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Resonance Flux</div>
            <div className="font-heading font-bold text-lg text-white font-mono mt-0.5">{sysState.resonanceFlux} GHz</div>
            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-1.5">
              <div 
                className="bg-teal-400 h-full rounded-full transition-all duration-500" 
                style={{ width: `${(sysState.resonanceFlux / 150) * 100}%` }} 
              />
            </div>
          </div>
        </div>

        <div id="stat-security" className="rounded-xl border border-cyan-500/10 bg-slate-950/30 p-4 backdrop-blur-md flex items-center gap-4 transition-all hover:border-cyan-500/20">
          <div className="rounded-lg bg-emerald-950/50 p-2.5 text-emerald-400">
            <ShieldCheck size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">Security Vector</div>
            <div className="font-heading font-bold text-sm text-emerald-400 font-mono mt-1 break-all overflow-hidden truncate">Active (DEEP)</div>
            <div className="font-mono text-[9px] text-slate-500 mt-1 truncate">Key: {sysState.encryptionKey}</div>
          </div>
        </div>
      </div>

      {/* Main split widgets: Console / Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Tethys Interactive Decryptor Console */}
        <div className="rounded-xl border border-cyan-400/20 bg-black/60 p-5 flex flex-col justify-between shadow-2xl relative min-h-[380px] md:min-h-[440px]">
          {/* Subtle grid lines background overlay */}
          <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-5 rounded-xl" />

          {/* Console Header */}
          <div className="relative z-10 flex items-center justify-between border-b border-cyan-500/15 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400 flex items-center gap-1">
                <TerminalIcon size={14} /> Neural Decryptor Console
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 bg-slate-950/40 px-2.5 py-1 rounded border border-slate-800">
                <Clock size={11} className="text-cyan-400" />
                <span>UTC {currentTime}</span>
              </div>
            </div>
          </div>

          {/* Console Terminal Lines */}
          <div className="flex-1 overflow-y-auto font-mono text-xs text-slate-300 p-2 my-4 space-y-2 max-h-[220px] md:max-h-[290px] scrollbar-thin scrollbar-thumb-cyan-500/15 bg-black/40 rounded border border-cyan-500/5">
            <AnimatePresence initial={false}>
              {terminalOutput.map((line, idx) => (
                <div key={idx} className="leading-relaxed flex items-start gap-1">
                  {line.startsWith('>') ? (
                    <span className="text-cyan-400 leading-none mr-1 inline-block mt-0.5"><CornerDownRight size={12} /></span>
                  ) : null}
                  <span className={
                    line.startsWith('>') ? 'text-cyan-300 font-semibold' :
                    line.includes('===') ? 'text-indigo-400 font-bold border-b border-indigo-500/10 pb-0.5 mt-2 block w-full' :
                    line.includes('Error:') ? 'text-rose-400' :
                    line.includes('WARNING:') ? 'text-amber-400' :
                    line.includes('Success:') ? 'text-emerald-400' :
                    'text-slate-300'
                  }>
                    {line}
                  </span>
                </div>
              ))}
            </AnimatePresence>
            <div ref={terminalEndRef} />
          </div>

          {/* Simulated Active Decryption State */}
          {isDecrypting && (
            <div className="mb-4 p-3 rounded-lg border border-cyan-400/20 bg-cyan-950/30 font-mono text-xs text-slate-200">
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <RefreshCw className="animate-spin" size={13} /> Synchronizing Neural Stream...
                </span>
                <span>{decryptProgress}%</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-cyan-500/10">
                <div className="bg-cyan-400 h-full transition-all duration-150" style={{ width: `${decryptProgress}%` }}></div>
              </div>
            </div>
          )}

          {/* Console Command Input Form */}
          <form onSubmit={handleTerminalSubmit} className="relative z-10 flex gap-2">
            <div className="flex-1 relative flex items-center">
              <span className="absolute left-3 text-cyan-400 font-mono text-xs font-bold font-mono">{'>'}</span>
              <input 
                type="text" 
                value={terminalInput}
                onChange={(e) => setTerminalInput(e.target.value)}
                placeholder="Query query: e.g. /help or /decrypt shorekeeper..."
                className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-cyan-500/20 bg-slate-950/80 font-mono text-xs text-cyan-300 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 bg-black/80 transition-all duration-300"
              />
            </div>
            <button 
              type="submit"
              id="btn-submit-terminal"
              className="px-4 py-2 rounded-lg border border-cyan-400/30 bg-cyan-950/40 font-mono text-xs font-bold text-cyan-400 hover:bg-cyan-400 hover:text-black cursor-pointer transition-all duration-300"
            >
              EXECUTE
            </button>
          </form>
        </div>

        {/* Real-time Tethys Live Stream logs */}
        <div className="rounded-xl border border-cyan-500/10 bg-slate-950/30 p-5 backdrop-blur-md flex flex-col justify-between shadow-xl min-h-[380px] md:min-h-[440px]">
          <div className="flex items-center justify-between border-b border-cyan-500/15 pb-3">
            <div className="flex items-center gap-2">
              <Wifi size={16} className="text-cyan-400 animate-pulse" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">Frequency Telemetry logs</span>
            </div>
            <button 
              onClick={() => setLogs(INITIAL_LOGS)}
              id="btn-flush-logs"
              className="font-mono text-[10px] text-slate-500 hover:text-cyan-400 uppercase tracking-widest flex items-center gap-1 cursor-pointer transition-colors"
            >
              <RefreshCw size={10} /> Reset
            </button>
          </div>

          <div className="flex-1 my-4 space-y-3 overflow-y-auto max-h-[290px] pr-1 scrollbar-thin scrollbar-thumb-cyan-500/15">
            <AnimatePresence initial={false}>
              {logs.map((log) => (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-start gap-3 border-b border-slate-900/40 pb-2.5 text-xs font-mono"
                >
                  <span className="text-slate-500 select-none">{log.timestamp}</span>
                  <span className={`px-1.5 py-0.5 rounded font-bold text-[9px] border leading-none ${
                    log.type === 'success' ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20' :
                    log.type === 'warning' ? 'bg-amber-950/30 text-amber-400 border-amber-500/20' :
                    log.type === 'alert' ? 'bg-rose-950/30 text-rose-400 border-rose-500/20' :
                    'bg-cyan-950/30 text-cyan-400 border-cyan-500/20'
                  }`}>
                    {log.category}
                  </span>
                  <span className="text-slate-300 leading-relaxed flex-1">{log.message}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="border-t border-cyan-500/10 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1 text-slate-500">
              <Sliders size={12} className="text-cyan-400" /> Live Data Node Feed
            </span>
            <span className="text-cyan-400/50">WAVE_REACTIVE: SECURE</span>
          </div>
        </div>

      </div>

      {/* Database Quick Access Ribbon */}
      <div className="rounded-xl border border-indigo-500/15 bg-gradient-to-r from-slate-950/40 to-indigo-950/20 p-5 backdrop-blur-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="font-heading font-semibold text-white text-sm md:text-base flex items-center gap-2">
            <span className="text-indigo-400"><FileText size={16} /></span> Classified Operative Bios (Quick Focus)
          </h3>
          <p className="text-xs text-slate-400 mt-1 max-w-xl">
            Quickly load classified folders on active combat agents. Decryption bypass is mapped directly to the interactive roster below.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {BLACKSHORES_MEMBERS.map(member => (
            <button 
              key={member.id}
              onClick={() => triggerDecryptionProcess(member.id)}
              id={`quick-access-${member.id}`}
              className="px-3 py-1.5 rounded bg-black/40 hover:bg-indigo-950/30 border border-slate-800 hover:border-indigo-500/40 font-mono text-[11px] text-slate-300 hover:text-indigo-400 flex items-center gap-1.5 cursor-pointer transition-all duration-300"
            >
              <Lock size={10} className="text-indigo-400/60" />
              {member.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
