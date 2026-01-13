// Définition des types de tétracordes
// Les intervalles sont en demi-tons (semitones)
// T = Ton = 2 demi-tons, ½T = demi-ton = 1 demi-ton

export const TETRACHORD_TYPES = {
  MAJOR: {
    id: 'major',
    name: 'Majeur',
    intervals: [2, 2, 1], // T - T - ½T
    color: '#4CAF50',
    description: 'Tétracorde majeur (Do-Ré-Mi-Fa)'
  },
  MINOR: {
    id: 'minor',
    name: 'Mineur',
    intervals: [2, 1, 2], // T - ½T - T
    color: '#2196F3',
    description: 'Tétracorde mineur (La-Si-Do-Ré)'
  },
  HARMONIC: {
    id: 'harmonic',
    name: 'Harmonique',
    intervals: [1, 3, 1], // ½T - T½ - ½T
    color: '#FF9800',
    description: 'Tétracorde harmonique (Mi-Fa-Sol#-La)'
  },
  PHRYGIAN: {
    id: 'phrygian',
    name: 'Phrygien',
    intervals: [1, 2, 2], // ½T - T - T
    color: '#9C27B0',
    description: 'Tétracorde phrygien (Mi-Fa-Sol-La)'
  }
};

// Accordage standard de guitare (de la corde grave à l'aiguë)
// En notation MIDI : E2=40, A2=45, D3=50, G3=55, B3=59, E4=64
export const STANDARD_TUNING = [
  { string: 6, note: 'E', octave: 2, midi: 40 }, // Mi grave
  { string: 5, note: 'A', octave: 2, midi: 45 }, // La
  { string: 4, note: 'D', octave: 3, midi: 50 }, // Ré
  { string: 3, note: 'G', octave: 3, midi: 55 }, // Sol
  { string: 2, note: 'B', octave: 3, midi: 59 }, // Si
  { string: 1, note: 'E', octave: 4, midi: 64 }  // Mi aigu
];

// Noms des notes
export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

// Les 3 modes essentiels pour l'apprentissage (approche pédagogique Niveau I)
export const MAIN_SCALES = [
  {
    id: 'major',
    name: 'Mode Majeur',
    tetrachords: ['major', 'major'],
    separator: 2, // Ton entre les deux tétracordes
    description: 'Gamme majeure : Majeur + Majeur (Do-Ré-Mi-Fa | Sol-La-Si-Do)',
    color: '#4CAF50',
    formula: '1T - 1T - ½T | 1T | 1T - 1T - ½T'
  },
  {
    id: 'harmonic_minor',
    name: 'Mode Mineur Harmonique',
    tetrachords: ['minor', 'harmonic'],
    separator: 2,
    description: 'Gamme mineure harmonique : Mineur + Harmonique (La-Si-Do-Ré | Mi-Fa-Sol#-La)',
    color: '#2196F3',
    formula: '1T - ½T - 1T | 1T | ½T - 1T½ - ½T'
  },
  {
    id: 'melodic_minor',
    name: 'Mode Mineur Mélodique',
    tetrachords: ['minor', 'major'],
    separator: 2,
    description: 'Gamme mineure mélodique : Mineur + Majeur (La-Si-Do-Ré | Mi-Fa#-Sol#-La)',
    color: '#FF9800',
    formula: '1T - ½T - 1T | 1T | 1T - 1T - ½T'
  }
];

// Gammes formées par combinaison de deux tétracordes (pour référence)
export const SCALE_COMBINATIONS = [
  {
    name: 'Majeure',
    tetrachords: ['major', 'major'],
    separator: 2,
    description: 'Gamme majeure classique (Do majeur: Do-Ré-Mi-Fa | Sol-La-Si-Do)'
  },
  {
    name: 'Mineure harmonique',
    tetrachords: ['minor', 'harmonic'],
    separator: 2,
    description: 'Gamme mineure harmonique (La mineur harm: La-Si-Do-Ré | Mi-Fa-Sol#-La)'
  },
  {
    name: 'Mineure mélodique',
    tetrachords: ['minor', 'major'],
    separator: 2,
    description: 'Gamme mineure mélodique (La mineur mélo: La-Si-Do-Ré | Mi-Fa#-Sol#-La)'
  }
];
