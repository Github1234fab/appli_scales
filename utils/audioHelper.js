import { Audio } from 'expo-av';

// Configuration audio
export const setupAudio = async () => {
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
    staysActiveInBackground: false,
    shouldDuckAndroid: true,
  });
};

// Calculer la fréquence d'une note MIDI (formule standard)
// A4 (La 440Hz) = MIDI 69
export const midiToFrequency = (midiNote) => {
  return 440 * Math.pow(2, (midiNote - 69) / 12);
};

// Créer un contexte audio global (Web Audio API)
let audioContext = null;

const getAudioContext = () => {
  if (!audioContext) {
    // Vérifier si on est dans un navigateur
    if (typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
  }
  return audioContext;
};

// Générer un son de guitare synthétique avec Web Audio API
export const playGuitarNote = async (midiNote, duration = 400) => {
  try {
    const frequency = midiToFrequency(midiNote);
    const ctx = getAudioContext();

    if (!ctx) {
      console.log(`Playing MIDI note ${midiNote} at ${frequency.toFixed(2)}Hz (no audio context)`);
      return frequency;
    }

    // S'assurer que le contexte est actif
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const now = ctx.currentTime;

    // Créer un oscillateur pour simuler une corde de guitare
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Configurer l'oscillateur (onde sinusoïdale pour un son doux)
    oscillator.type = 'triangle'; // Son plus doux qu'une onde carrée
    oscillator.frequency.setValueAtTime(frequency, now);

    // Enveloppe ADSR pour simuler l'attaque et la décroissance d'une corde
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01); // Attaque rapide
    gainNode.gain.exponentialRampToValueAtTime(0.1, now + 0.1); // Sustain
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + duration / 1000); // Décroissance

    // Connecter les nœuds
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Jouer la note
    oscillator.start(now);
    oscillator.stop(now + duration / 1000);

    console.log(`Playing MIDI note ${midiNote} at ${frequency.toFixed(2)}Hz`);

    return frequency;
  } catch (error) {
    console.error('Error playing note:', error);
  }
};

// Jouer une séquence de notes (tétracorde)
export const playTetrachord = async (startMidi, intervals, tempo = 500) => {
  const notes = [startMidi];
  let currentNote = startMidi;

  // Calculer toutes les notes du tétracorde
  intervals.forEach(interval => {
    currentNote += interval;
    notes.push(currentNote);
  });

  // Jouer chaque note avec un délai
  for (let i = 0; i < notes.length; i++) {
    await playGuitarNote(notes[i], tempo);
    if (i < notes.length - 1) {
      await new Promise(resolve => setTimeout(resolve, tempo));
    }
  }

  return notes;
};

// Jouer un tétracorde à partir de ses notes MIDI calculées
export const playTetrachordNotes = async (midiNotes, tempo = 400) => {
  // Jouer chaque note avec un délai
  for (let i = 0; i < midiNotes.length; i++) {
    await playGuitarNote(midiNotes[i], tempo);
    if (i < midiNotes.length - 1) {
      await new Promise(resolve => setTimeout(resolve, tempo));
    }
  }
};

// Jouer une gamme complète (2 tétracordes)
export const playScale = async (startMidi, tetrachord1, tetrachord2, separator = 2, tempo = 400) => {
  const allNotes = [startMidi];
  let currentNote = startMidi;

  // Premier tétracorde
  tetrachord1.intervals.forEach(interval => {
    currentNote += interval;
    allNotes.push(currentNote);
  });

  // Séparateur entre tétracordes
  currentNote += separator;
  allNotes.push(currentNote);

  // Deuxième tétracorde
  tetrachord2.intervals.forEach(interval => {
    currentNote += interval;
    allNotes.push(currentNote);
  });

  // Jouer toutes les notes
  for (let i = 0; i < allNotes.length; i++) {
    await playGuitarNote(allNotes[i], tempo);
    if (i < allNotes.length - 1) {
      await new Promise(resolve => setTimeout(resolve, tempo));
    }
  }

  return allNotes;
};
