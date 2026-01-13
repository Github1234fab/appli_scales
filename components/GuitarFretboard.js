import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ScrollView } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const FRET_COUNT = 25; // Étendu à 24 frettes (0 à 24) pour voir toute la gamme
const STRING_HEIGHT = Math.min(45, (SCREEN_HEIGHT - 100) / 6); // Hauteur adaptative
const FRET_WIDTH = 55; // Largeur fixe pour 24 frettes

const GuitarFretboard = ({ placedTetrachords = [], onFretClick }) => {
  const strings = [
    { name: 'E', number: 1 },
    { name: 'B', number: 2 },
    { name: 'G', number: 3 },
    { name: 'D', number: 4 },
    { name: 'A', number: 5 },
    { name: 'E', number: 6 },
  ];

  // Vérifier si une case contient une note d'un tétracorde placé
  const getNoteAtPosition = (stringNum, fret) => {
    for (const tetrachord of placedTetrachords) {
      if (tetrachord.string === stringNum) {
        const noteIndex = tetrachord.notes.findIndex(n => n.fret === fret);
        if (noteIndex >= 0) {
          return { tetrachord, noteIndex };
        }
      }
    }
    return null;
  };

  // Vérifier si on peut jouer la gamme complète sur cette corde
  const canPlayScale = (stringNum) => {
    if (placedTetrachords.length !== 2) return false;
    const [first, second] = placedTetrachords;
    return first.string === stringNum && second.string === stringNum;
  };

  // Vérifier si une frette fait partie d'un séparateur (l'espace entre deux tétracordes)
  const isSeparatorFret = (stringNum, fret) => {
    if (placedTetrachords.length !== 2) return false;
    const [first, second] = placedTetrachords;
    if (first.string !== stringNum || second.string !== stringNum) return false;

    const lastFretFirst = first.notes[first.notes.length - 1].fret;
    const firstFretSecond = second.notes[0].fret;

    // Le séparateur est entre la dernière note du premier tétracorde et la première du second
    return fret > lastFretFirst && fret < firstFretSecond;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manche de guitare (cliquez sur une case)</Text>

      <ScrollView
        horizontal
        style={styles.fretboardScroll}
        contentContainerStyle={styles.fretboardScrollContent}
        showsHorizontalScrollIndicator={true}
      >
        <View style={styles.fretboard}>
          {/* Grille de cases cliquables */}
          {strings.map((string, stringIndex) => (
            <View key={string.number} style={styles.stringRow}>
              {/* Nom de la corde */}
              <View style={styles.stringLabelContainer}>
                <Text style={styles.stringLabel}>{string.name}</Text>
              </View>

              {/* Cases (frettes 0 à 24) */}
              {Array.from({ length: FRET_COUNT }, (_, fretIndex) => {
              const fret = fretIndex;
              const noteData = getNoteAtPosition(string.number, fret);
              const isOccupied = noteData !== null;
              const isPlayButton = fret === 0 && canPlayScale(string.number);
              const isSeparator = isSeparatorFret(string.number, fret);

              return (
                <TouchableOpacity
                  key={fret}
                  style={[
                    styles.fretCell,
                    fret === 0 && styles.fretCellZero,
                    isOccupied && {
                      backgroundColor: noteData.tetrachord.color,
                    },
                    isPlayButton && styles.playScaleButton,
                    isSeparator && styles.separatorCell,
                  ]}
                  onPress={() => onFretClick && onFretClick(string.number, fret)}
                  activeOpacity={0.6}
                >
                  {/* Numéro de frette (visible sur la première corde) */}
                  {stringIndex === 0 && (
                    <Text style={styles.fretNumber}>{fret}</Text>
                  )}

                  {/* Repères visuels (3, 5, 7, 9, 12, 15, 17, 19, 21, 24) */}
                  {stringIndex === 2 && [3, 5, 7, 9, 15, 17, 19, 21].includes(fret) && (
                    <View style={styles.fretMarker} />
                  )}
                  {stringIndex === 2 && (fret === 12 || fret === 24) && (
                    <View style={styles.fretMarker} />
                  )}

                  {/* Affichage de la roue jaune (note du wagon) */}
                  {isOccupied && (
                    <View style={styles.wheelMarker}>
                      <View style={styles.wheelInner} />
                    </View>
                  )}

                  {/* Indication du séparateur (1 ton) */}
                  {isSeparator && stringIndex === 2 && (
                    <Text style={styles.separatorText}>1T</Text>
                  )}

                  {/* Bouton play pour jouer la gamme complète */}
                  {isPlayButton && (
                    <View style={styles.playIcon}>
                      <Text style={styles.playIconText}>▶</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  fretboardScroll: {
    marginHorizontal: 10,
  },
  fretboardScrollContent: {
    paddingHorizontal: 10,
  },
  fretboard: {
    backgroundColor: '#8B4513',
    borderRadius: 8,
    padding: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  stringRow: {
    flexDirection: 'row',
    marginBottom: 2,
  },
  stringLabelContainer: {
    width: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stringLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  fretCell: {
    width: FRET_WIDTH,
    height: STRING_HEIGHT,
    borderWidth: 1,
    borderColor: '#654321',
    backgroundColor: '#A0826D',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  fretCellZero: {
    backgroundColor: '#B8956A',
    borderLeftWidth: 3,
    borderLeftColor: '#F5E6D3',
  },
  playScaleButton: {
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#2E7D32',
  },
  fretNumber: {
    position: 'absolute',
    top: -15,
    fontSize: 10,
    color: '#fff',
    fontWeight: 'bold',
  },
  fretMarker: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F5E6D3',
    opacity: 0.6,
  },
  noteMarker: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  noteMarkerText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  // Styles pour les roues jaunes (comme dans le manuel)
  wheelMarker: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFD700', // Jaune or
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFA500', // Bordure orange
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
  },
  wheelInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF8C00', // Centre de la roue (plus foncé)
  },
  // Style pour le séparateur (l'espace entre les deux wagons)
  separatorCell: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  separatorText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2E7D32',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 3,
  },
  playIcon: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  playIconText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 2, // Centrer visuellement le triangle
  },
});

export default GuitarFretboard;
