import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { TETRACHORD_TYPES, STANDARD_TUNING, MAIN_SCALES } from './constants/tetrachords';
import { setupAudio, playTetrachordNotes } from './utils/audioHelper';
import GuitarFretboardWagon from './components/GuitarFretboardWagon';
import ScaleModeSelector from './components/ScaleModeSelector';
import SelectableTetrachord from './components/SelectableTetrachord';

export default function App() {
  const [placedTetrachords, setPlacedTetrachords] = useState([]);
  const [selectedMode, setSelectedMode] = useState(null); // Mode pédagogique sélectionné
  const [selectedTetrachordId, setSelectedTetrachordId] = useState(null);
  const [currentStep, setCurrentStep] = useState(0); // 0 = premier tétracorde, 1 = deuxième tétracorde
  const [isPlayingScale, setIsPlayingScale] = useState(false); // État pour l'animation des roues

  useEffect(() => {
    setupAudio();
  }, []);

  // Sélection du mode pédagogique
  const handleModeSelect = (mode) => {
    setSelectedMode(mode);
    setPlacedTetrachords([]);
    setCurrentStep(0);
    // Auto-sélectionner le premier tétracorde du mode
    setSelectedTetrachordId(mode.tetrachords[0]);
  };

  // Sélectionner un tétracorde dans la palette
  const handleTetrachordSelect = (tetrachordId) => {
    setSelectedTetrachordId(tetrachordId);
  };

  // Clic sur une case du manche
  const handleFretClick = (stringNumber, fret) => {
    // Si on clique sur la case 0 avec 2 tétracordes placés, jouer la gamme complète
    if (fret === 0 && placedTetrachords.length === 2) {
      const [first, second] = placedTetrachords;
      if (first.string === stringNumber && second.string === stringNumber) {
        playFullScale(first, second, 2); // Jouer la gamme complète
        return;
      }
    }

    if (!selectedTetrachordId) {
      Alert.alert('Aucun tétracorde sélectionné', 'Sélectionnez d\'abord un tétracorde dans la palette ci-dessous.');
      return;
    }

    const tetrachord = Object.values(TETRACHORD_TYPES).find(t => t.id === selectedTetrachordId);
    if (!tetrachord) return;

    // Si on a déjà un tétracorde sur cette corde, placer le nouveau après avec le bon écart
    let startFret = fret;
    if (placedTetrachords.length === 1 && placedTetrachords[0].string === stringNumber && fret === 0) {
      // Si on clique sur case 0 et qu'il y a déjà un tétracorde sur cette corde,
      // placer le nouveau tétracorde juste après le premier avec séparateur de 2 demi-tons
      const firstTet = placedTetrachords[0];
      const lastNote = firstTet.notes[firstTet.notes.length - 1];
      startFret = lastNote.fret + 2; // Séparateur de 2 demi-tons (1 ton)
    }

    // Calculer les notes du tétracorde sur cette corde à partir de cette frette
    const baseNote = STANDARD_TUNING.find(t => t.string === stringNumber);
    const startMidi = baseNote.midi + startFret;

    const notes = [{ fret: startFret, midi: startMidi }];
    let currentMidi = startMidi;
    let currentFret = startFret;

    tetrachord.intervals.forEach((interval) => {
      currentMidi += interval;
      currentFret += interval;
      notes.push({ fret: currentFret, midi: currentMidi });
    });

    const newTetrachord = {
      id: Date.now(),
      type: tetrachord.id,
      name: tetrachord.name,
      string: stringNumber,
      startFret,
      color: tetrachord.color,
      intervals: tetrachord.intervals,
      notes,
    };

    setPlacedTetrachords(prev => {
      // Limiter à 2 tétracordes max
      if (prev.length >= 2) {
        return [prev[1], newTetrachord];
      }
      return [...prev, newTetrachord];
    });

    // Jouer le tétracorde (toutes les notes séquentiellement)
    const midiNotes = notes.map(n => n.midi);
    playTetrachordNotes(midiNotes);

    // Vérifier si on forme une gamme connue
    if (placedTetrachords.length === 1) {
      // Passer au deuxième tétracorde
      setCurrentStep(1);
      if (selectedMode) {
        // Auto-sélectionner le deuxième tétracorde du mode
        setSelectedTetrachordId(selectedMode.tetrachords[1]);
        const secondTetrachord = Object.values(TETRACHORD_TYPES).find(t => t.id === selectedMode.tetrachords[1]);
        Alert.alert(
          'Premier wagon placé ! 🚂',
          `Maintenant, placez le deuxième tétracorde (${secondTetrachord.name}) en cliquant sur la case 0 de la même corde.`,
          [{ text: 'OK' }]
        );
      }
    } else if (placedTetrachords.length === 0 && selectedMode) {
      // Premier tétracorde - vérifier qu'on a sélectionné le bon mode
      checkCorrectTetrachord(newTetrachord, 0);
    }

    if (currentStep === 1 && newTetrachord) {
      checkForScale([placedTetrachords[0], newTetrachord]);
    }
  };

  const checkCorrectTetrachord = (placedTet, stepIndex) => {
    if (!selectedMode) return;

    const expectedType = selectedMode.tetrachords[stepIndex];
    if (placedTet.type === expectedType) {
      Alert.alert(
        'Bravo ! ✓',
        `Vous avez placé le bon tétracorde (${placedTet.name}) !`,
        [{ text: 'Continuer' }]
      );
    } else {
      const expectedTetrachord = Object.values(TETRACHORD_TYPES).find(t => t.id === expectedType);
      Alert.alert(
        'Attention',
        `Pour le mode ${selectedMode.name}, vous devriez utiliser un tétracorde ${expectedTetrachord.name} ${stepIndex === 0 ? 'en premier' : 'en second'}.`,
        [{ text: 'Réessayer' }]
      );
    }
  };

  const checkForScale = (tetrachords) => {
    if (tetrachords.length !== 2) return;

    const [first, second] = tetrachords;

    // Vérifier si la gamme correspond au mode sélectionné
    if (selectedMode) {
      const isCorrect =
        first.type === selectedMode.tetrachords[0] &&
        second.type === selectedMode.tetrachords[1];

      if (isCorrect) {
        Alert.alert(
          'Félicitations ! 🎉',
          `Vous avez construit la gamme ${selectedMode.name} !\n\n${selectedMode.description}\n\nCliquez sur la case 0 verte pour écouter la gamme complète.`,
          [
            {
              text: 'Écouter la gamme',
              onPress: () => playFullScale(first, second, selectedMode.separator)
            },
            { text: 'OK' }
          ]
        );
      } else {
        Alert.alert(
          'Pas tout à fait...',
          `Cette combinaison ne correspond pas au mode ${selectedMode.name}. Essayez avec les bons tétracordes !`,
          [{ text: 'OK' }]
        );
      }
    }
  };

  const playFullScale = async (tetrachord1, tetrachord2, separator = 2) => {
    // Récupérer tous les MIDI notes des deux tétracordes
    const allMidiNotes = [
      ...tetrachord1.notes.map(n => n.midi),
      ...tetrachord2.notes.map(n => n.midi)
    ];

    // Activer l'animation des roues
    setIsPlayingScale(true);

    // Jouer toutes les notes de la gamme séquentiellement
    await playTetrachordNotes(allMidiNotes, 350);

    // Arrêter l'animation après la lecture
    setTimeout(() => {
      setIsPlayingScale(false);
    }, 500);
  };

  const clearFretboard = () => {
    setPlacedTetrachords([]);
    setCurrentStep(0);
    if (selectedMode) {
      setSelectedTetrachordId(selectedMode.tetrachords[0]);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>🎸 Fabrique à Gammes</Text>
          <Text style={styles.subtitle}>
            Niveau I - Apprends à construire les gammes avec les tétracordes (les wagons)
          </Text>
        </View>

        {/* Sélecteur de mode pédagogique */}
        <ScaleModeSelector
          selectedMode={selectedMode}
          onSelectMode={handleModeSelect}
        />

        {/* Zone du manche - affichée seulement si un mode est sélectionné */}
        {selectedMode ? (
          <>
            <View style={styles.progressContainer}>
              <Text style={styles.progressText}>
                {currentStep === 0
                  ? `Étape 1/2 : Placez le tétracorde ${Object.values(TETRACHORD_TYPES).find(t => t.id === selectedMode.tetrachords[0]).name}`
                  : `Étape 2/2 : Placez le tétracorde ${Object.values(TETRACHORD_TYPES).find(t => t.id === selectedMode.tetrachords[1]).name}`}
              </Text>
            </View>

            <GuitarFretboardWagon
              placedTetrachords={placedTetrachords}
              onFretClick={handleFretClick}
              isPlaying={isPlayingScale}
            />

            {/* Bouton pour effacer */}
            {placedTetrachords.length > 0 && (
              <TouchableOpacity style={styles.clearButton} onPress={clearFretboard}>
                <Text style={styles.clearButtonText}>Recommencer</Text>
              </TouchableOpacity>
            )}
          </>
        ) : (
          <View style={styles.instructionBox}>
            <Text style={styles.instructionTitle}>👆 Commencez par choisir un mode</Text>
            <Text style={styles.instructionText}>
              Sélectionnez un des 3 modes essentiels ci-dessus pour commencer à construire votre gamme !
            </Text>
          </View>
        )}

        {/* Palette de tétracordes - affichée seulement si un mode est sélectionné */}
        {selectedMode && (
          <View style={styles.palette}>
            <Text style={styles.paletteTitle}>
              Wagons (Tétracordes) - Sélectionnez le bon wagon pour votre mode :
            </Text>

            <SelectableTetrachord
              tetrachordType={TETRACHORD_TYPES.MAJOR}
              onSelect={handleTetrachordSelect}
              isSelected={selectedTetrachordId === TETRACHORD_TYPES.MAJOR.id}
            />

            <SelectableTetrachord
              tetrachordType={TETRACHORD_TYPES.MINOR}
              onSelect={handleTetrachordSelect}
              isSelected={selectedTetrachordId === TETRACHORD_TYPES.MINOR.id}
            />

            <SelectableTetrachord
              tetrachordType={TETRACHORD_TYPES.HARMONIC}
              onSelect={handleTetrachordSelect}
              isSelected={selectedTetrachordId === TETRACHORD_TYPES.HARMONIC.id}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#6200ea',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    marginTop: 8,
  },
  progressContainer: {
    backgroundColor: '#fff3e0',
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FF9800',
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E65100',
    textAlign: 'center',
  },
  instructionBox: {
    backgroundColor: '#E3F2FD',
    padding: 30,
    marginHorizontal: 20,
    marginVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 15,
    color: '#424242',
    textAlign: 'center',
    lineHeight: 22,
  },
  clearButton: {
    backgroundColor: '#f44336',
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  palette: {
    backgroundColor: 'white',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  paletteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
});
