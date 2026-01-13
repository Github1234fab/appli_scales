import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { TETRACHORD_TYPES, STANDARD_TUNING, MAIN_SCALES } from './constants/tetrachords';
import { setupAudio, playTetrachordNotes } from './utils/audioHelper';
import ModernGuitarFretboard from './components/ModernGuitarFretboard';
import ModernScaleModeSelector from './components/ModernScaleModeSelector';
import DraggableTetrachordCard from './components/DraggableTetrachordCard';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function AppModern() {
  const [placedTetrachords, setPlacedTetrachords] = useState([]);
  const [selectedMode, setSelectedMode] = useState(null);
  const [selectedTetrachordId, setSelectedTetrachordId] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlayingScale, setIsPlayingScale] = useState(false);

  useEffect(() => {
    setupAudio();
  }, []);

  const handleModeSelect = (mode) => {
    setSelectedMode(mode);
    setPlacedTetrachords([]);
    setCurrentStep(0);
    setSelectedTetrachordId(mode.tetrachords[0]);
  };

  const handleTetrachordSelect = (tetrachord) => {
    setSelectedTetrachordId(tetrachord.id);
  };

  // Gestionnaire de clic sur une corde pour placer le wagon sélectionné
  const handleStringClick = (stringNumber) => {
    if (!selectedTetrachordId) {
      Alert.alert(
        'Aucun wagon sélectionné',
        'Veuillez d\'abord sélectionner un wagon en cliquant dessus.',
        [{ text: 'OK' }]
      );
      return;
    }

    // Si on a déjà un tétracorde, placer sur la même corde
    if (placedTetrachords.length === 1) {
      stringNumber = placedTetrachords[0].string;
    }

    // Toujours commencer à la frette 0 pour simplicité
    const fret = 0;

    placeTetrachord(stringNumber, fret, selectedTetrachordId);
  };

  // Fonction pour placer un tétracorde
  const placeTetrachord = (stringNumber, fret, tetrachordId) => {
    const tetrachord = Object.values(TETRACHORD_TYPES).find(t => t.id === tetrachordId);
    if (!tetrachord) return;

    let startFret = fret;
    if (placedTetrachords.length === 1 && placedTetrachords[0].string === stringNumber) {
      const firstTet = placedTetrachords[0];
      const lastNote = firstTet.notes[firstTet.notes.length - 1];
      startFret = lastNote.fret + 2;
    }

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
      if (prev.length >= 2) {
        return [prev[1], newTetrachord];
      }
      return [...prev, newTetrachord];
    });

    const midiNotes = notes.map(n => n.midi);
    playTetrachordNotes(midiNotes);

    if (placedTetrachords.length === 1) {
      setCurrentStep(1);
      if (selectedMode) {
        setSelectedTetrachordId(selectedMode.tetrachords[1]);
        const secondTetrachord = Object.values(TETRACHORD_TYPES).find(t => t.id === selectedMode.tetrachords[1]);
        Alert.alert(
          'Premier wagon placé ! 🚂',
          `Sélectionnez maintenant le wagon ${secondTetrachord.name} et cliquez sur la corde`,
          [{ text: 'OK' }]
        );
      }
    } else if (placedTetrachords.length === 0 && selectedMode) {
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

    if (selectedMode) {
      const isCorrect =
        first.type === selectedMode.tetrachords[0] &&
        second.type === selectedMode.tetrachords[1];

      if (isCorrect) {
        Alert.alert(
          'Félicitations ! 🎉',
          `Vous avez construit la gamme ${selectedMode.name} !\n\n${selectedMode.description}`,
          [
            {
              text: 'Écouter la gamme',
              onPress: () => playFullScale(first, second)
            },
            { text: 'OK' }
          ]
        );
      } else {
        Alert.alert(
          'Pas tout à fait...',
          `Cette combinaison ne correspond pas au mode ${selectedMode.name}.`,
          [{ text: 'OK' }]
        );
      }
    }
  };

  const playFullScale = async (tetrachord1, tetrachord2) => {
    const allMidiNotes = [
      ...tetrachord1.notes.map(n => n.midi),
      ...tetrachord2.notes.map(n => n.midi)
    ];

    setIsPlayingScale(true);
    await playTetrachordNotes(allMidiNotes, 350);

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
      <StatusBar style="light" />

      <LinearGradient
        colors={['#0D47A1', '#1565C0', '#1976D2']}
        style={styles.background}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* En-tête */}
          <View style={styles.header}>
            <Text style={styles.title}>🎸 Fabrique à Gammes</Text>
            <Text style={styles.subtitle}>
              Niveau I - Construisez les gammes avec des wagons
            </Text>
          </View>

          {/* Sélecteur de mode */}
          <ModernScaleModeSelector
            selectedMode={selectedMode}
            onSelectMode={handleModeSelect}
          />

          {/* Zone du manche */}
          {selectedMode ? (
            <>
              {/* Indicateur de progression */}
              <LinearGradient
                colors={['#FF6F00', '#FF8F00']}
                style={styles.progressContainer}
              >
                <Text style={styles.progressText}>
                  {currentStep === 0
                    ? `Étape 1/2 : Sélectionnez le wagon ${Object.values(TETRACHORD_TYPES).find(t => t.id === selectedMode.tetrachords[0]).name} puis cliquez sur une corde`
                    : `Étape 2/2 : Sélectionnez le wagon ${Object.values(TETRACHORD_TYPES).find(t => t.id === selectedMode.tetrachords[1]).name} puis cliquez sur la corde`}
                </Text>
              </LinearGradient>

              {/* Manche de guitare */}
              <ModernGuitarFretboard
                placedTetrachords={placedTetrachords}
                onStringClick={handleStringClick}
                isPlaying={isPlayingScale}
              />

              {/* Bouton recommencer */}
              {placedTetrachords.length > 0 && (
                <TouchableOpacity onPress={clearFretboard}>
                  <LinearGradient
                    colors={['#D32F2F', '#F44336']}
                    style={styles.clearButton}
                  >
                    <Text style={styles.clearButtonText}>🔄 Recommencer</Text>
                  </LinearGradient>
                </TouchableOpacity>
              )}

              {/* Palette de wagons draggables */}
              <View style={styles.palette}>
                <LinearGradient
                  colors={['#263238', '#37474F']}
                  style={styles.paletteHeader}
                >
                  <Text style={styles.paletteTitle}>
                    🚂 Vos Wagons - Cliquez pour sélectionner
                  </Text>
                </LinearGradient>

                <View style={styles.cardsContainer}>
                  <DraggableTetrachordCard
                    tetrachord={TETRACHORD_TYPES.MAJOR}
                    onSelect={handleTetrachordSelect}
                    isSelected={selectedTetrachordId === TETRACHORD_TYPES.MAJOR.id}
                  />

                  <DraggableTetrachordCard
                    tetrachord={TETRACHORD_TYPES.MINOR}
                    onSelect={handleTetrachordSelect}
                    isSelected={selectedTetrachordId === TETRACHORD_TYPES.MINOR.id}
                  />

                  <DraggableTetrachordCard
                    tetrachord={TETRACHORD_TYPES.HARMONIC}
                    onSelect={handleTetrachordSelect}
                    isSelected={selectedTetrachordId === TETRACHORD_TYPES.HARMONIC.id}
                  />
                </View>
              </View>
            </>
          ) : (
            <LinearGradient
              colors={['#1E88E5', '#42A5F5']}
              style={styles.instructionBox}
            >
              <Text style={styles.instructionTitle}>👆 Commencez</Text>
              <Text style={styles.instructionText}>
                Sélectionnez un des 3 modes essentiels ci-dessus pour commencer votre aventure musicale !
              </Text>
            </LinearGradient>
          )}
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#B3E5FC',
    textAlign: 'center',
    marginTop: 8,
  },
  progressContainer: {
    marginHorizontal: 20,
    marginVertical: 15,
    padding: 16,
    borderRadius: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  progressText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  instructionBox: {
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 30,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  instructionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  instructionText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 24,
  },
  clearButton: {
    marginHorizontal: 20,
    marginVertical: 10,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  palette: {
    marginHorizontal: 20,
    marginVertical: 20,
    marginBottom: 40,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  paletteHeader: {
    padding: 16,
  },
  paletteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  cardsContainer: {
    padding: 15,
    backgroundColor: '#000000',
  },
});
