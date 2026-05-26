import { Character, TerminalLog } from '../types';

export const BLACKSHORES_MEMBERS: Character[] = [
  {
    id: 'shorekeeper',
    name: 'Shorekeeper',
    rarity: 5,
    element: 'Spectro',
    weapon: 'Rectifier',
    role: 'Divine Attuned & Support',
    codename: 'TS-01_ORIGIN',
    clearanceLevel: 10,
    decryptionKey: '0x00_TETHYS_FLOW',
    bio: 'The physical projection of the Tethys System\'s core neural network and the absolute guardian of the Blackshores. Created within the deepest oceanic rift, she regulates the flow of memory crystals and monitors the coordinate fields across Sol-3.',
    stats: { hp: 15640, atk: 498, def: 1112 },
    skills: [
      {
        name: 'Origin of Stars',
        type: 'Basic',
        description: 'Perform up to 4 consecutive Spectro attacks, manifesting stellar light arrays to strike targets.'
      },
      {
        name: 'Chaos-Flow Regulation',
        type: 'Skill',
        description: 'Discharge a ripple of pure Spectro resonance, restoring HP to all nearby allies and adding a Resonance Shield.'
      },
      {
        name: 'End of Eternity',
        type: 'Liberation',
        description: 'Construct the "Stellar Realm". Allies inside gain massive Energy Regen, Crit Rate boost, and constant elemental amplification.'
      },
      {
        name: 'Tethys Synchronization',
        type: 'Forte',
        description: 'When maximum "Neural Alignment" is reached, converts basic attacks into instant teleportation strikes.'
      }
    ]
  },
  {
    id: 'camellya',
    name: 'Camellya',
    rarity: 5,
    element: 'Havoc',
    weapon: 'Sword',
    role: 'Sustained DPS & Floral Blade',
    codename: 'TS-03_BLOOM',
    clearanceLevel: 8,
    decryptionKey: '0xFC_SCARLET_VINE',
    bio: 'An elite operant of the Blackshores who commands specialized nanotech "Havoc Roots". Possessing a chaotic but hyper-focused personality, Camellya thrives in intense battlefields, cutting down anomalies with artistic precision.',
    stats: { hp: 13240, atk: 580, def: 890 },
    skills: [
      {
        name: 'Thorny Dance',
        type: 'Basic',
        description: 'Perform a fast flurry of 5 slashes imbued with Havoc energy, leaving scarlet trails in space.'
      },
      {
        name: 'Crimson Vine Burst',
        type: 'Skill',
        description: 'Thrust the blade into the earth to summon massive Havoc roots, dealing AoE damage and pulling enemies in.'
      },
      {
        name: 'Blossoming Ruin',
        type: 'Liberation',
        description: 'Enter the "Full Bloom" state, increasing weapon range tenfold and dealing massive Havoc damage over time.'
      },
      {
        name: 'Sweet Trap',
        type: 'Forte',
        description: 'Collecting "Petal Scent" particles grants an attack speed boost and activates additional slashing rings.'
      }
    ]
  },
  {
    id: 'encore',
    name: 'Encore',
    rarity: 5,
    element: 'Fusion',
    weapon: 'Rectifier',
    role: 'Main DPS & Cosmos Controller',
    codename: 'TS-04_CREATIVE',
    clearanceLevel: 7,
    decryptionKey: '0xDE_BLACK_COSMOS',
    bio: 'A high-resonance teenager found wandering near the Blackshores rifts. Despite her childish and playful demeanor, Encore commands a devastating "Fusion Cosmos" entity that manifests her deep-seated emotions as physical force.',
    stats: { hp: 11200, atk: 592, def: 840 },
    skills: [
      {
        name: 'Cosmos Playdate',
        type: 'Basic',
        description: 'Throws plush dolls that detonate on contact, dealing Fusion damage in small areas.'
      },
      {
        name: 'Cloudy Flame Strike',
        type: 'Skill',
        description: 'Release a stream of high-heat fusion sparks that melts shields instantly.'
      },
      {
        name: 'Cosmos Rampage!',
        type: 'Liberation',
        description: 'Awaken the Cosmos entity! Transforms all attacks into high-impact melee fusion blows with increased interrupt resistance.'
      },
      {
        name: 'Black & White Diary',
        type: 'Forte',
        description: 'Unlocks a charged explosion state that can be activated when energy peaks, cleansing active status debuffs.'
      }
    ]
  },
  {
    id: 'aalto',
    name: 'Aalto',
    rarity: 4,
    element: 'Aero',
    weapon: 'Pistols',
    role: 'Ranged DPS & Mist Escapist',
    codename: 'TS-05_MIST',
    clearanceLevel: 6,
    decryptionKey: '0x09_AERO_REVERB',
    bio: 'A highly strategic investigator and information broker for the Blackshores. Easily identified by his slippery demeanor, Aalto uses dual pistols and Aero-tech mist canisters to slip away from danger unscratched.',
    stats: { hp: 10500, atk: 462, def: 750 },
    skills: [
      {
        name: 'Rapid Firework',
        type: 'Basic',
        description: 'Fires consecutive high-frequency wind bullet streams at long range.'
      },
      {
        name: 'Mist Clone Gate',
        type: 'Skill',
        description: 'Dash backward, leaving a high-frequency mist illusion that mocks and taunts active hostiles.'
      },
      {
        name: 'Aero Gate Matrix',
        type: 'Liberation',
        description: 'Deploy a wind-amplifying digital gate. Any bullet passing through the gate gains massive damage and speed.'
      },
      {
        name: 'Phantom Velocity',
        type: 'Forte',
        description: 'Passing through Aero-gates increases movement speed and loads high-explosive pellets into the pistols.'
      }
    ]
  },
  {
    id: 'galbrena',
    name: 'Galbrena',
    rarity: 5,
    element: 'Fusion',
    weapon: 'Broadblade',
    role: 'V2.7 Burst DPS & Core Overlord',
    codename: 'TS-27_COMBUST',
    clearanceLevel: 9,
    decryptionKey: '0x88_SOLAR_RAGE',
    bio: 'Revealed in Blackshores v2.7 database updates, Galbrena acts as the heavy-combustion assault unit of the team. Armed with a volcanic Broadblade, she channels compressed energy from undersea tectonic vents to melt enemy armor.',
    stats: { hp: 14500, atk: 610, def: 980 },
    skills: [
      {
        name: 'Tectonic Cleave',
        type: 'Basic',
        description: 'Perform up to 5 slow, heavy broadblade swings infused with liquid lava.'
      },
      {
        name: 'Magma Eruption',
        type: 'Skill',
        description: 'Slam the sword down to create three massive eruptions in front, staggering everything in their path.'
      },
      {
        name: 'Supernova Terminus',
        type: 'Liberation',
        description: 'Unleash a wide horizontal solar wave, evaporating incoming projectiles and incinerating targets.'
      },
      {
        name: 'Overloaded Catalyst',
        type: 'Forte',
        description: 'Entering "Overheat" mode increases attack power but drains minor HP over time, turning every swing into a heavy slash.'
      }
    ]
  },
  {
    id: 'buling',
    name: 'Buling',
    rarity: 4,
    element: 'Electro',
    weapon: 'Rectifier',
    role: 'V2.8 Support & Electro Healer',
    codename: 'TS-28_SPARK',
    clearanceLevel: 6,
    decryptionKey: '0x77_NANO_AMP',
    bio: 'Cataloged in the v2.8 Tethys ledger, Buling is the head of mechanical engineering at the Blackshores docks. She uses micro-electro bots to perform high-speed battlefield repairs, boosting tactical energy and knitting wounds with static arcs.',
    stats: { hp: 12100, atk: 390, def: 950 },
    skills: [
      {
        name: 'Voltage Beep',
        type: 'Basic',
        description: 'Send three rolling electric spheres that home in on targets, dealing Electro damage.'
      },
      {
        name: 'Nanotech Conduit',
        type: 'Skill',
        description: 'Construct a healing pole that continuously shocks enemies while casting a medical nanite field on allies.'
      },
      {
        name: 'Tethys Spark Charge',
        type: 'Liberation',
        description: 'Release a massive static wave that restores instant health to all party members and recharges 20% of their Resonance Energy.'
      },
      {
        name: 'Grid Overcharge',
        type: 'Forte',
        description: 'When casting basic attacks on enemies marked by Electro, restores life to the lowest HP party member.'
      }
    ]
  }
];

export const INITIAL_LOGS: TerminalLog[] = [
  {
    id: 'log-1',
    timestamp: '02:15:33',
    type: 'success',
    category: 'SYSTEM',
    message: 'Tethys Server Layer 03 synchronized successfully. Node depth initialized.'
  },
  {
    id: 'log-2',
    timestamp: '02:17:11',
    type: 'info',
    category: 'MEMORIES',
    message: 'Frequency remnants of lamentations isolated around Sol-3 ocean floor.'
  },
  {
    id: 'log-3',
    timestamp: '02:20:45',
    type: 'warning',
    category: 'SECURITY',
    message: 'Moderate flux wave detected from outer dimensional rift. Decryption keys updated.'
  },
  {
    id: 'log-4',
    timestamp: '02:22:15',
    type: 'info',
    category: 'DATABASE',
    message: 'V2.7 Galbrena files verified. Core Broadblade resonance is stable.'
  },
  {
    id: 'log-5',
    timestamp: '02:24:01',
    type: 'alert',
    category: 'NETWORK',
    message: 'Buling v2.8 medical-electro nanite sub-grid report received. Energy level high.'
  }
];
