export interface CharacterStats {
  hp: number;
  atk: number;
  def: number;
}

export interface CharacterSkill {
  name: string;
  type: 'Basic' | 'Skill' | 'Liberation' | 'Forte';
  description: string;
}

export interface Character {
  id: string;
  name: string;
  rarity: 4 | 5;
  element: 'Spectro' | 'Havoc' | 'Aero' | 'Fusion' | 'Electro' | 'Glacio';
  weapon: 'Rectifier' | 'Sword' | 'Pistols' | 'Broadblade' | 'Gauntlets';
  role: string;
  codename: string;
  clearanceLevel: number;
  decryptionKey: string;
  bio: string;
  stats: CharacterStats;
  skills: CharacterSkill[];
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  type: 'info' | 'warning' | 'success' | 'alert';
  message: string;
  category: string;
}

export interface SystemCoreState {
  cpuUsage: number;
  memoryUsage: number;
  neuralSync: number;
  tethysIntegrity: number;
  resonanceFlux: number;
  encryptionKey: string;
}
