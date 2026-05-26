import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal as TerminalIcon, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Globe, 
  Compass, 
  ShieldCheck, 
  Cpu, 
  Volume2, 
  VolumeX, 
  HelpCircle,
  HardDrive
} from 'lucide-react';
import TethysTerminal from './components/TethysTerminal';
import BlackshoresMembers from './components/BlackshoresMembers';

export default function App() {
  const [activeTab, setActiveTab] = useState<'terminal' | 'members'>('terminal');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMute, setActiveMute] = useState(true);
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [focusedMemberId, setFocusedMemberId] = useState<string | null>(null);

  // Redirection bypass helper
  const handleFilterMember = (memberId: string) => {
    setFocusedMemberId(memberId);
    setActiveTab('members');
  };

  const navItems = [
    { id: 'terminal', label: 'Tethys Terminal', icon: TerminalIcon, subtitle: 'CORE SYSTEM FEED' },
    { id: 'members', label: 'Operative DB', icon: Users, subtitle: 'FREQUENCY REGISTRY' }
  ] as const;

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-[#020406] flex items-center justify-center p-4 relative overflow-hidden bg-cyber-grid">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-rose-500/5 blur-3xl" />
        
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-black/80 border border-rose-500/20 rounded-xl p-6 md:p-8 backdrop-blur-md text-center space-y-6 relative z-10 shadow-2xl"
        >
          <div className="mx-auto w-16 h-16 rounded-full bg-rose-950/40 border border-rose-500/30 flex items-center justify-center text-rose-500 animate-pulse">
            <LogOut size={28} />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading font-extrabold text-2xl text-rose-400 tracking-tight uppercase">Connection Terminated</h1>
            <p className="font-mono text-xs text-slate-400 leading-relaxed">
              Security clearance key revoked. Direct frequency feeds back to the Tethys Cluster have been closed.
            </p>
          </div>

          <div className="bg-rose-950/20 border border-rose-500/10 p-3 rounded-lg font-mono text-[10px] text-rose-400/90">
            SESSION_STATUS: DISCONNECTED_ABORT_KEY
          </div>

          <button 
            type="button"
            onClick={() => setIsLoggedOut(false)}
            id="btn-re-verify"
            className="w-full py-3 rounded-lg bg-rose-600 hover:bg-rose-500 font-mono font-bold text-xs text-white uppercase tracking-widest cursor-pointer transition-colors shadow-[0_0_15px_rgba(244,63,94,0.2)]"
          >
            Re-verify Cryptokey
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#040609] text-slate-100 flex flex-col relative overflow-hidden bg-cyber-grid font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Cool Cybermatic Scanline overlay */}
      <div className="scanlines-overlay" />

      {/* Header (Top-bar) for Mobile / Desktop */}
      <header className="sticky top-0 z-40 bg-[#040609]/80 backdrop-blur-md border-b border-cyan-500/10 px-4 md:px-8 py-3.5 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-3">
          {/* Hologram System Indicator */}
          <div className="relative">
            <div className="h-2 w-2 rounded-full bg-cyan-400 animate-ping absolute" />
            <div className="h-2 w-2 rounded-full bg-cyan-400" />
          </div>
          <div>
            <div className="font-heading font-extrabold text-sm md:text-base text-white tracking-widest flex items-center gap-1.5 uppercase font-mono">
              TETHYS_NET<span className="text-cyan-400">//BLACKSHORES</span>
            </div>
            <div className="text-[9px] font-mono text-slate-400 flex items-center gap-1 leading-none mt-0.5">
              <Globe size={10} className="text-cyan-400/85" /> Lat. -32.6186 / Long. 115.8642
            </div>
          </div>
        </div>

        {/* Desktop Navbar Controls */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-1 bg-black/40 border border-slate-900/60 p-1 rounded-lg">
            {navItems.map(item => {
              const IconComp = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                  }}
                  id={`nav-desktop-${item.id}`}
                  className={`px-4 py-2 rounded-md font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-cyan-400 text-black shadow-[0_0_12px_rgba(0,243,255,0.25)]' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                  }`}
                >
                  <IconComp size={13} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="h-4 w-[1px] bg-cyan-500/15" />

          {/* Additional controls */}
          <div className="flex items-center gap-3 font-mono text-[10px]">
            <button
              onClick={() => setActiveMute(!activeMute)}
              id="btn-volume-toggle"
              className="p-2 rounded bg-slate-900/40 border border-slate-800 text-slate-400 hover:text-cyan-400 cursor-pointer"
              title="Toggle Audio Feedback"
            >
              {activeMute ? <VolumeX size={14} /> : <Volume2 size={14} className="text-cyan-400 animate-pulse" />}
            </button>

            <button
              onClick={() => setIsLoggedOut(true)}
              id="btn-logout"
              className="px-3 py-2 rounded border border-rose-500/20 bg-rose-950/10 text-rose-400 hover:bg-rose-500 hover:text-white cursor-pointer transition-colors flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider font-mono"
            >
              <LogOut size={12} /> Disconnect
            </button>
          </div>
        </div>

        {/* Mobile menu trigger hamburger button */}
        <div className="md:hidden flex items-center gap-2">
          {/* Mute toggle for mobile too */}
          <button
            onClick={() => setActiveMute(!activeMute)}
            id="btn-volume-toggle-mobile"
            className="p-2 rounded bg-slate-900/40 border border-slate-800 text-slate-400 cursor-pointer"
          >
            {activeMute ? <VolumeX size={13} /> : <Volume2 size={13} className="text-cyan-400" />}
          </button>
          
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="btn-hamburger"
            className="p-2 rounded border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile navigation side menu drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <React.Fragment>
            {/* Backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
            />

            {/* Menu drawer content */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 right-0 bottom-0 w-4/5 max-w-[300px] bg-[#05080c] z-50 border-l border-cyan-500/10 p-5 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-cyan-500/10">
                  <span className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">Tethys Registry</span>
                  <button 
                    onClick={() => setMobileMenuOpen(false)}
                    id="btn-mobile-menu-close"
                    className="p-1 rounded text-slate-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <nav className="space-y-2">
                  {navItems.map((item) => {
                    const IconComp = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`nav-mobile-${item.id}`}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full p-3 rounded-xl flex items-center gap-3 text-left transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-cyan-400 text-black shadow-[0_0_12px_rgba(0,243,255,0.15)] font-bold' 
                            : 'bg-black/20 hover:bg-slate-900/60 text-slate-400 border border-slate-900'
                        }`}
                      >
                        <span className={`p-1.5 rounded-lg ${isActive ? 'bg-cyan-500/15' : 'bg-slate-950/40 text-slate-400'}`}>
                          <IconComp size={16} />
                        </span>
                        <div>
                          <div className={`text-xs uppercase tracking-wider font-mono ${isActive ? 'text-black font-extrabold' : 'text-slate-200'}`}>
                            {item.label}
                          </div>
                          <div className={`text-[9px] font-mono leading-none mt-0.5 ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>
                            {item.subtitle}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4">
                <div className="bg-black/40 border border-slate-900 p-3 rounded-lg font-mono text-[9px] text-slate-500 space-y-1.5">
                  <div className="flex items-center gap-1"><HardDrive size={11} className="text-cyan-400/70" /> SECTOR_LINK: OCEAN_DOCK</div>
                  <div className="flex items-center gap-1"><ShieldCheck size={11} className="text-indigo-400/70" /> ACCESS L-LEVEL: DEEP_ROOT</div>
                </div>

                <button
                  onClick={() => {
                    setIsLoggedOut(true);
                    setMobileMenuOpen(false);
                  }}
                  id="btn-disconnect-mobile"
                  className="w-full py-2.5 rounded-lg border border-rose-500/20 bg-rose-950/10 text-rose-400 font-mono text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                >
                  <LogOut size={13} /> Disconnect Channel
                </button>
              </div>
            </motion.div>
          </React.Fragment>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-6 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeTab === 'terminal' ? (
              <TethysTerminal 
                onNavigateToMembers={() => setActiveTab('members')}
                onFilterMember={handleFilterMember}
              />
            ) : (
              <BlackshoresMembers 
                focusedMemberId={focusedMemberId} 
                onClearFocus={() => setFocusedMemberId(null)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Immersive Footer */}
      <footer className="mt-12 bg-black/40 border-t border-cyan-500/5 py-6 px-4 md:px-8 font-mono text-[10px] text-slate-500 flex flex-col sm:flex-row gap-3 justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-500"></span>
          <span>Tethys Autonomous Cluster Node-C8 // Sol-3 / Blackshores Archipelago</span>
        </div>
        <div className="flex gap-4">
          <span className="text-slate-600">ENCRYPTION: AES-T418</span>
          <span className="text-cyan-400/50">WAVE FREQUENCY: STANDBY_MONITOR</span>
        </div>
      </footer>
    </div>
  );
}
