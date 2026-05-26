import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BLACKSHORES_MEMBERS 
} from '../data/members';
import { Character } from '../types';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Shield, 
  Database,
  Sliders, 
  Dribbble, 
  Swords, 
  Heart, 
  TrendingUp, 
  Lock, 
  Unlock,
  Layers, 
  ChevronRight, 
  X,
  Gauge,
  CornerDownRight
} from 'lucide-react';

interface BlackshoresMembersProps {
  focusedMemberId?: string | null;
  onClearFocus?: () => void;
}

export default function BlackshoresMembers({ focusedMemberId, onClearFocus }: BlackshoresMembersProps) {
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<string>('ALL');
  const [selectedRarity, setSelectedRarity] = useState<string>('ALL');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  
  // Active/Detail View State
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [activeSkillTab, setActiveSkillTab] = useState<'Basic' | 'Skill' | 'Liberation' | 'Forte'>('Basic');
  const [decryptedCards, setDecryptedCards] = useState<Record<string, boolean>>({});

  // Elements lists
  const elements = ['ALL', 'Spectro', 'Havoc', 'Aero', 'Fusion', 'Electro'];
  const rarities = ['ALL', '5', '4'];

  // Handle focused character redirection from home terminal
  useEffect(() => {
    if (focusedMemberId) {
      const match = BLACKSHORES_MEMBERS.find(m => m.id === focusedMemberId);
      if (match) {
        setSelectedCharacter(match);
        // Auto decrypt the card
        setDecryptedCards(prev => ({ ...prev, [match.id]: true }));
      }
      onClearFocus?.();
    }
  }, [focusedMemberId, onClearFocus]);

  // Toggle Decryption on cards
  const toggleDecryption = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDecryptedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCharacterClick = (char: Character) => {
    setSelectedCharacter(char);
    // When focusing a character, make sure they are decrypted for full access
    setDecryptedCards(prev => ({ ...prev, [char.id]: true }));
    // Reset skill tab to first skill
    if (char.skills && char.skills.length > 0) {
      setActiveSkillTab(char.skills[0].type);
    }
  };

  // Filter Logic
  const filteredMembers = BLACKSHORES_MEMBERS.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          member.codename.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          member.role.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesElement = selectedElement === 'ALL' || member.element === selectedElement;
    const matchesRarity = selectedRarity === 'ALL' || member.rarity.toString() === selectedRarity;

    return matchesSearch && matchesElement && matchesRarity;
  });

  // Get Element Styles
  const getElementBadgeStyles = (element: string) => {
    switch(element) {
      case 'Spectro': return 'bg-yellow-950/40 text-yellow-400 border-yellow-500/30';
      case 'Havoc': return 'bg-purple-950/40 text-purple-400 border-purple-500/30';
      case 'Aero': return 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30';
      case 'Fusion': return 'bg-rose-950/40 text-rose-400 border-rose-500/30';
      case 'Electro': return 'bg-cyan-950/40 text-cyan-400 border-cyan-500/30';
      default: return 'bg-slate-900 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-cyan-500/10 pb-5">
        <div>
          <h2 className="font-heading font-bold text-2xl md:text-3xl tracking-tight text-white flex items-center gap-2">
            <span className="text-cyan-400"><Database size={24} /></span> OPERATIVE frequency REGISTER
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Tethys Registry Depth Index: Sol-3 / Blackshores Core / Classified Profiles
          </p>
        </div>

        {/* Counter Indicators */}
        <div className="flex gap-4 font-mono text-[10px]">
          <div className="bg-slate-950/40 border border-cyan-500/10 px-3 py-1.5 rounded-lg">
            <span className="text-slate-500">DATABASE COUNT:</span> <span className="text-cyan-400 font-bold">{BLACKSHORES_MEMBERS.length}</span>
          </div>
          <div className="bg-slate-950/40 border border-indigo-500/10 px-3 py-1.5 rounded-lg">
            <span className="text-slate-500">FILTER MATCHES:</span> <span className="text-indigo-400 font-bold">{filteredMembers.length}</span>
          </div>
        </div>
      </div>

      {/* Control Panel: Search & Responive Filters */}
      <div className="bg-slate-950/40 border border-cyan-500/10 rounded-xl p-4 md:p-5 backdrop-blur-md space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search bar */}
          <div className="flex-1 relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"><Search size={16} /></span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query operative name, codename, weapon or specialization..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-cyan-500/10 bg-black/50 text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all text-xs md:text-sm"
            />
          </div>

          {/* Mobile Filter Toggle */}
          <button 
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            id="btn-toggle-filters-mobile"
            className="md:hidden px-4 py-2.5 rounded-lg border border-cyan-500/20 bg-cyan-950/30 text-cyan-400 font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Filter size={14} /> FILTER CRITERIA
          </button>

          {/* Desktop Filter Bars */}
          <div className="hidden md:flex flex-wrap items-center gap-4 text-xs font-mono">
            {/* Element Filter */}
            <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-slate-900">
              <span className="text-slate-500">ELEMENT:</span>
              <div className="flex gap-1.5">
                {elements.map(elem => (
                  <button
                    key={elem}
                    onClick={() => setSelectedElement(elem)}
                    id={`filter-elem-${elem}`}
                    className={`px-2 py-1 rounded text-[10px] cursor-pointer transition-all ${
                      selectedElement === elem 
                        ? 'bg-cyan-400 text-black font-semibold' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {elem}
                  </button>
                ))}
              </div>
            </div>

            {/* Rarity Filter */}
            <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-lg border border-slate-900">
              <span className="text-slate-500">RARITY:</span>
              <div className="flex gap-1.5">
                {rarities.map(rar => (
                  <button
                    key={rar}
                    onClick={() => setSelectedRarity(rar)}
                    id={`filter-rar-${rar}`}
                    className={`px-2.5 py-1 rounded text-[10px] cursor-pointer transition-all ${
                      selectedRarity === rar 
                        ? 'bg-indigo-500 text-white font-semibold shadow-[0_0_8px_rgba(123,44,177,0.4)]' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {rar === 'ALL' ? 'ALL' : `${rar}★`}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Collapsible Mobile Filters Drawer */}
        <AnimatePresence>
          {showFiltersMobile && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-cyan-500/10 pt-4 space-y-4 text-xs font-mono"
            >
              <div className="space-y-2">
                <span className="text-slate-400 block font-semibold">ELEMENT INDEX</span>
                <div className="flex flex-wrap gap-1.5">
                  {elements.map(elem => (
                    <button
                      key={elem}
                      onClick={() => { setSelectedElement(elem); }}
                      id={`mobile-filter-elem-${elem}`}
                      className={`px-3 py-2 rounded-lg cursor-pointer transition-all ${
                        selectedElement === elem 
                          ? 'bg-cyan-400 text-black font-semibold' 
                          : 'bg-black/60 text-slate-400 border border-slate-900'
                      }`}
                    >
                      {elem}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-slate-400 block font-semibold">RARITY CLASS</span>
                <div className="flex gap-1.5">
                  {rarities.map(rar => (
                    <button
                      key={rar}
                      onClick={() => { setSelectedRarity(rar); }}
                      id={`mobile-filter-rar-${rar}`}
                      className={`px-4 py-2 rounded-lg cursor-pointer transition-all ${
                        selectedRarity === rar 
                          ? 'bg-indigo-500 text-white font-semibold' 
                          : 'bg-black/60 text-slate-400 border border-slate-900'
                      }`}
                    >
                      {rar === 'ALL' ? 'ALL' : `${rar}★`}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Grid of Characters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredMembers.map(member => {
            const isDecrypted = decryptedCards[member.id];

            return (
              <motion.div
                key={member.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ 
                  scale: 1.02, 
                  borderColor: "rgba(0, 243, 255, 0.35)",
                  boxShadow: "0 0 22px rgba(0, 243, 255, 0.15)"
                }}
                transition={{ 
                  layout: { type: "spring", stiffness: 300, damping: 30 },
                  scale: { duration: 0.2 },
                  borderColor: { duration: 0.2 },
                  boxShadow: { duration: 0.2 }
                }}
                onClick={() => handleCharacterClick(member)}
                className="group relative rounded-xl border border-cyan-500/10 bg-slate-950/50 p-5 backdrop-blur-md overflow-hidden cursor-pointer flex flex-col justify-between shadow-md"
              >
                {/* Diagonal background sweep */}
                <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-indigo-500/10 to-transparent rotate-45 group-hover:from-cyan-500/15 transition-all duration-500" />
                
                {/* Inner Elements */}
                <div>
                  {/* Codename & Locked Indicator */}
                  <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4 font-mono text-[10px]">
                    <span className="text-slate-500">{member.codename}</span>
                    <button 
                      onClick={(e) => toggleDecryption(member.id, e)}
                      id={`btn-decrypt-card-${member.id}`}
                      className={`flex items-center gap-1.5 px-2 py-0.5 rounded cursor-pointer transition-colors ${
                        isDecrypted 
                          ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-rose-950/40 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {isDecrypted ? (
                        <>
                          <Unlock size={10} />
                          <span>DECRYPTED</span>
                        </>
                      ) : (
                        <>
                          <Lock size={10} />
                          <span>RESTRICTED</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-start justify-between">
                    <div>
                      {/* Name & Rarity */}
                      <span className="font-mono text-xs text-indigo-400/95 font-semibold tracking-wide">
                        {member.role.split('&')[0]}
                      </span>
                      <h3 className="font-heading font-extrabold text-xl text-white tracking-tight mt-0.5 group-hover:text-cyan-400 transition-colors">
                        {member.name}
                      </h3>
                      <div className="flex gap-0.5 mt-2 text-yellow-400">
                        {Array.from({ length: member.rarity }).map((_, i) => (
                          <span key={i} className="text-xs">★</span>
                        ))}
                      </div>
                    </div>

                    {/* Element Icon Badge */}
                    <span className={`px-2.5 py-1 text-[10px] font-mono border rounded-full ${getElementBadgeStyles(member.element)}`}>
                      {member.element.toUpperCase()}
                    </span>
                  </div>

                  {/* Character Dossier View (Decrypted vs Restricted) */}
                  <div className="mt-5 relative bg-black/40 rounded-lg p-3 border border-slate-900 overflow-hidden min-h-[96px]">
                    <AnimatePresence mode="wait">
                      {isDecrypted ? (
                        <motion.div 
                          key="decrypted-bio"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-2 text-xs text-slate-300"
                        >
                          <p className="line-clamp-3 leading-relaxed text-slate-400">
                            {member.bio}
                          </p>
                          <div className="flex justify-between font-mono text-[9px] text-slate-500 pt-1 border-t border-slate-900">
                            <span>ATK BASE: {member.stats.atk}</span>
                            <span>WEAPON: {member.weapon.toUpperCase()}</span>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="restricted-bio"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex flex-col items-center justify-center h-20 text-center text-[11px] font-mono"
                        >
                          <span className="text-rose-400/70 mb-1 font-bold animate-pulse">CLASSIFIED METRICS LOCKED</span>
                          <span className="text-slate-500 text-[10px]">Coded under clearance LV.{member.clearanceLevel}</span>
                          <button 
                            onClick={(e) => toggleDecryption(member.id, e)}
                            id={`btn-inline-decrypt-${member.id}`}
                            className="text-cyan-400 hover:text-white font-bold underline mt-1 cursor-pointer"
                          >
                            Execute Bypass Sequence
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Footer specs / call to action */}
                <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Sliders size={12} className="text-indigo-400/70" /> ACCESS LAYER // 0{member.clearanceLevel}
                  </span>
                  <span className="text-cyan-400 group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                    DEEP DOSSIER <ChevronRight size={12} />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* No Results Fallback */}
      {filteredMembers.length === 0 && (
        <div className="rounded-xl border border-dashed border-cyan-500/10 bg-slate-950/20 py-12 px-4 text-center font-mono">
          <p className="text-sm text-slate-400">No core operative profiles found matching chosen frequency filters.</p>
          <button 
            onClick={() => { setSelectedElement('ALL'); setSelectedRarity('ALL'); setSearchQuery(''); }}
            id="btn-filters-reset-all"
            className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-950/40 text-cyan-400 border border-cyan-500/20 text-xs font-semibold cursor-pointer hover:bg-cyan-400 hover:text-black transition-colors"
          >
            RESTORE STANDARD CHANNELS
          </button>
        </div>
      )}

      {/* Operative Full Dossier Modal Detail Sheet */}
      <AnimatePresence>
        {selectedCharacter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/60">
            {/* Modal Container */}
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl rounded-xl border border-cyan-400/30 bg-[#060a0f] p-4 md:p-6 shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedCharacter(null)}
                id="btn-close-modal"
                className="absolute right-4 top-4 text-slate-400 hover:text-white cursor-pointer bg-slate-900/50 p-1.5 rounded transition-colors"
              >
                <X size={16} />
              </button>

              {/* Character Modal Title Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-cyan-500/15">
                <div className="md:col-span-8 space-y-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-950/30 px-2.5 py-0.5 font-mono text-[9px] text-indigo-400">
                    SECURE ID: {selectedCharacter.codename}
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl md:text-3xl text-white">
                    {selectedCharacter.name}
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    <span className="text-cyan-400">{selectedCharacter.role}</span> // clearance level {selectedCharacter.clearanceLevel}
                  </p>
                  <div className="flex gap-0.5 mt-2 text-yellow-500 text-sm">
                    {Array.from({ length: selectedCharacter.rarity }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-4 flex flex-row md:flex-col gap-2.5 justify-start md:justify-center font-mono text-[10px]">
                  <div className="flex-1 rounded p-2 border border-slate-900 bg-black/40">
                    <div className="text-slate-500">RES-ELEMENT</div>
                    <div className={`mt-1 font-bold text-xs ${
                      selectedCharacter.element === 'Spectro' ? 'text-yellow-400' :
                      selectedCharacter.element === 'Havoc' ? 'text-purple-400' :
                      selectedCharacter.element === 'Aero' ? 'text-emerald-400' :
                      selectedCharacter.element === 'Fusion' ? 'text-rose-400' :
                      selectedCharacter.element === 'Electro' ? 'text-cyan-400' :
                      'text-slate-300'
                    }`}>
                      {selectedCharacter.element.toUpperCase()}
                    </div>
                  </div>
                  <div className="flex-1 rounded p-2 border border-slate-900 bg-black/40">
                    <div className="text-slate-500">WEAPONRY MODEL</div>
                    <div className="mt-1 font-bold text-xs text-white">
                      {selectedCharacter.weapon.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Character Core Stats & Lore Description */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-5 border-b border-cyan-500/15">
                {/* Dossier Text */}
                <div className="space-y-4">
                  <h4 className="font-mono text-slate-400 uppercase text-[10px] tracking-wider font-extrabold flex items-center gap-1">
                    <span className="text-cyan-400"><Unlock size={11} /></span> Tactical Biography
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-medium whitespace-pre-line p-3 rounded-lg border border-slate-900 bg-black/20">
                    {selectedCharacter.bio}
                  </p>
                  <div className="p-3 rounded-lg border border-indigo-500/10 bg-indigo-950/10 space-y-1.5">
                    <div className="font-mono text-[9px] text-indigo-400 uppercase font-bold">Neural Security Keys</div>
                    <div className="font-mono text-xs text-slate-300 select-all break-all bg-black/40 p-1.5 rounded border border-slate-900">{selectedCharacter.decryptionKey}</div>
                  </div>
                </div>

                {/* Combat Parameters / Stats bars */}
                <div className="space-y-4">
                  <h4 className="font-mono text-slate-400 uppercase text-[10px] tracking-wider font-extrabold flex items-center gap-1">
                    <span className="text-indigo-400"><Gauge size={11} /></span> Combat Diagnostic Index
                  </h4>
                  <div className="space-y-4 font-mono text-xs bg-black/30 p-4 rounded-lg border border-slate-900">
                    {/* HP Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 flex items-center gap-1"><Heart size={12} className="text-rose-400/80" /> Max Operational Vitality (HP)</span>
                        <span className="text-slate-200 mt-0.5">{selectedCharacter.stats.hp}</span>
                      </div>
                      <div className="w-full bg-[#0d1520] h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="bg-rose-500 h-full rounded-full" style={{ width: `${(selectedCharacter.stats.hp / 16000) * 100}%` }}></div>
                      </div>
                    </div>

                    {/* ATK Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 flex items-center gap-1"><Swords size={12} className="text-amber-400/80" /> Core Attack Velocity (ATK)</span>
                        <span className="text-slate-200 mt-0.5">{selectedCharacter.stats.atk}</span>
                      </div>
                      <div className="w-full bg-[#0d1520] h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="bg-amber-400 h-full rounded-full" style={{ width: `${(selectedCharacter.stats.atk / 700) * 100}%` }}></div>
                      </div>
                    </div>

                    {/* DEF Bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-400 flex items-center gap-1"><Shield size={12} className="text-teal-400/80" /> Barrier Integrity Index (DEF)</span>
                        <span className="text-slate-200 mt-0.5">{selectedCharacter.stats.def}</span>
                      </div>
                      <div className="w-full bg-[#0d1520] h-2 rounded-full overflow-hidden border border-slate-800">
                        <div className="bg-teal-400 h-full rounded-full" style={{ width: `${(selectedCharacter.stats.def / 1200) * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Combat Skills Section */}
              <div className="py-5 space-y-4">
                <h4 className="font-mono text-slate-400 uppercase text-[10px] tracking-wider font-extrabold flex items-center gap-1">
                  <span className="text-cyan-400"><Sparkles size={11} /></span> Operational skill protocols
                </h4>

                {/* Skill selectors Tabs */}
                <div className="flex flex-wrap gap-2">
                  {selectedCharacter.skills.map((skill) => (
                    <button
                      key={skill.type}
                      onClick={() => setActiveSkillTab(skill.type)}
                      id={`btn-skill-tab-${skill.type}`}
                      className={`px-4 py-2 rounded-lg font-mono text-[11px] font-bold tracking-wider cursor-pointer border transition-all ${
                        activeSkillTab === skill.type 
                          ? 'bg-cyan-400/10 text-cyan-400 border-cyan-400/30 shadow-[0_0_10px_rgba(0,243,255,0.05)]' 
                          : 'bg-black/30 text-slate-400 border-slate-900 hover:text-slate-300'
                      }`}
                    >
                      {skill.type.toUpperCase()} ATTACK
                    </button>
                  ))}
                </div>

                {/* Selected Skill Description */}
                <div className="bg-slate-950/60 rounded-lg p-4 border border-cyan-500/10 font-mono text-xs">
                  {selectedCharacter.skills.map((skill) => {
                    if (skill.type !== activeSkillTab) return null;

                    return (
                      <motion.div 
                        key={skill.type}
                        initial={{ opacity: 0, x: 5 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-2.5"
                      >
                        <div className="flex justify-between items-center text-slate-200 border-b border-slate-900 pb-2">
                          <span className="text-sm font-extrabold tracking-tight text-white flex items-center gap-1.5">
                            <CornerDownRight size={13} className="text-cyan-400" /> {skill.name}
                          </span>
                          <span className="text-[10px] bg-slate-900 text-slate-400 px-2.5 py-0.5 rounded border border-slate-800">
                            Protocol ID: FREQ_MOD_{skill.type.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-slate-300 leading-relaxed font-sans font-medium text-xs md:text-sm pl-1">
                          {skill.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Close Button Footer */}
              <div className="pt-3 border-t border-slate-900 flex justify-end font-mono">
                <button 
                  onClick={() => setSelectedCharacter(null)}
                  id="btn-close-modal-footer"
                  className="px-6 py-2.5 rounded-lg bg-cyan-400 font-bold text-xs text-black hover:bg-cyan-300 cursor-pointer shadow-[0_0_15px_rgba(0,243,255,0.1)] hover:shadow-[0_0_25px_rgba(0,243,255,0.3)] transition-all uppercase tracking-wider"
                >
                  Terminate Dossier Link
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
