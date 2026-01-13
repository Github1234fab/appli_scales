import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, ScrollView, Animated } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const FRET_WIDTH = 55;
const FRET_COUNT = 25;
const STRING_HEIGHT = Math.min(60, (SCREEN_HEIGHT - 100) / 6);

const GuitarFretboardWagon = ({ placedTetrachords = [], onFretClick, isPlaying = false }) => {
  const strings = [
    { name: 'E', number: 1 },
    { name: 'B', number: 2 },
    { name: 'G', number: 3 },
    { name: 'D', number: 4 },
    { name: 'A', number: 5 },
    { name: 'E', number: 6 },
  ];

  // Obtenir les tétracordes pour une corde spécifique
  const getTetrachordsForString = (stringNum) => {
    return placedTetrachords.filter(t => t.string === stringNum);
  };

  // Vérifier si on peut jouer la gamme
  const canPlayScale = (stringNum) => {
    if (placedTetrachords.length !== 2) return false;
    const [first, second] = placedTetrachords;
    return first.string === stringNum && second.string === stringNum;
  };

  // Composant Roue avec animation
  const WheelComponent = ({ isAnimated }) => {
    const [rotationAnim] = useState(new Animated.Value(0));

    React.useEffect(() => {
      if (isAnimated) {
        Animated.loop(
          Animated.timing(rotationAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          })
        ).start();
      } else {
        rotationAnim.setValue(0);
      }
    }, [isAnimated]);

    const rotation = rotationAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg'],
    });

    return (
      <Animated.View
        style={[
          styles.wheel,
          isAnimated && { transform: [{ rotate: rotation }] }
        ]}
      >
        <View style={styles.wheelCenter} />
        {/* Rayons de la roue */}
        <View style={[styles.wheelSpoke, { transform: [{ rotate: '0deg' }] }]} />
        <View style={[styles.wheelSpoke, { transform: [{ rotate: '90deg' }] }]} />
      </Animated.View>
    );
  };

  // Composant Wagon
  const WagonComponent = ({ tetrachord, stringNum }) => {
    const notes = tetrachord.notes || [];
    if (notes.length === 0) return null;

    const startFret = notes[0].fret;
    const endFret = notes[notes.length - 1].fret;
    const wagonWidth = ((endFret - startFret) + 1) * FRET_WIDTH;
    const leftPosition = startFret * FRET_WIDTH + 30; // 30 = largeur du label de corde

    const isWagonPlaying = isPlaying && canPlayScale(stringNum);

    return (
      <View
        style={[
          styles.wagon,
          {
            left: leftPosition,
            width: wagonWidth,
            backgroundColor: tetrachord.color,
          }
        ]}
      >
        {/* Nom du wagon */}
        <Text style={styles.wagonLabel}>{tetrachord.name}</Text>

        {/* Container pour les roues */}
        <View style={styles.wheelsContainer}>
          {notes.map((note, index) => (
            <View key={index} style={styles.wheelWrapper}>
              <WheelComponent isAnimated={isWagonPlaying} />
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manche de guitare - Les wagons sur les rails 🚂</Text>

      <ScrollView
        horizontal
        style={styles.fretboardScroll}
        contentContainerStyle={styles.fretboardScrollContent}
        showsHorizontalScrollIndicator={true}
      >
        <View style={styles.fretboard}>
          {/* Chaque corde (rail) */}
          {strings.map((string, stringIndex) => {
            const stringTetrachords = getTetrachordsForString(string.number);
            const hasScale = canPlayScale(string.number);

            return (
              <View key={string.number} style={styles.stringRow}>
                {/* Nom de la corde */}
                <View style={styles.stringLabelContainer}>
                  <Text style={styles.stringLabel}>{string.name}</Text>
                </View>

                {/* Zone interactive avec la corde (rail) et les wagons */}
                <View style={styles.railContainer}>
                  {/* La corde (rail) */}
                  <View style={styles.rail} />

                  {/* Grille de cases cliquables (invisible mais interactive) */}
                  <View style={styles.fretsRow}>
                    {Array.from({ length: FRET_COUNT }, (_, fretIndex) => {
                      const fret = fretIndex;
                      const isPlayButton = fret === 0 && hasScale;

                      return (
                        <TouchableOpacity
                          key={fret}
                          style={[
                            styles.fretCell,
                            fret === 0 && styles.fretCellZero,
                            isPlayButton && styles.playButton,
                          ]}
                          onPress={() => onFretClick && onFretClick(string.number, fret)}
                          activeOpacity={0.6}
                        >
                          {/* Numéro de frette */}
                          {stringIndex === 0 && (
                            <Text style={styles.fretNumber}>{fret}</Text>
                          )}

                          {/* Bouton play */}
                          {isPlayButton && (
                            <View style={styles.playIcon}>
                              <Text style={styles.playIconText}>▶</Text>
                            </View>
                          )}

                          {/* Repères de frettes */}
                          {stringIndex === 2 && [3, 5, 7, 9, 12, 15, 17, 19, 21, 24].includes(fret) && (
                            <View style={styles.fretMarker} />
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {/* Les wagons posés sur le rail */}
                  {stringTetrachords.map((tetrachord) => (
                    <WagonComponent
                      key={tetrachord.id}
                      tetrachord={tetrachord}
                      stringNum={string.number}
                    />
                  ))}

                  {/* Séparateur entre les wagons (1 ton) */}
                  {stringTetrachords.length === 2 && (
                    <View
                      style={[
                        styles.separator,
                        {
                          left: (stringTetrachords[0].notes[stringTetrachords[0].notes.length - 1].fret * FRET_WIDTH) + 30 + FRET_WIDTH,
                          width: FRET_WIDTH,
                        }
                      ]}
                    >
                      <Text style={styles.separatorText}>1 TON</Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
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
    marginBottom: 8,
    height: STRING_HEIGHT,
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
  railContainer: {
    flex: 1,
    position: 'relative',
    justifyContent: 'center',
  },
  rail: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#C0C0C0',
    top: '50%',
    marginTop: -1.5,
    borderRadius: 1.5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  fretsRow: {
    flexDirection: 'row',
    height: '100%',
  },
  fretCell: {
    width: FRET_WIDTH,
    height: '100%',
    borderRightWidth: 1,
    borderRightColor: 'rgba(101, 67, 33, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  fretCellZero: {
    borderLeftWidth: 3,
    borderLeftColor: '#F5E6D3',
  },
  playButton: {
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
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
  playIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  playIconText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 2,
  },
  // Styles pour le wagon
  wagon: {
    position: 'absolute',
    top: 0,
    height: '100%',
    borderRadius: 8,
    borderWidth: 3,
    borderColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'space-between',
    paddingVertical: 4,
    paddingHorizontal: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  wagonLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  wheelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingBottom: 2,
  },
  wheelWrapper: {
    alignItems: 'center',
  },
  wheel: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFD700',
    borderWidth: 2.5,
    borderColor: '#FFA500',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 4,
  },
  wheelCenter: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF8C00',
  },
  wheelSpoke: {
    position: 'absolute',
    width: 1.5,
    height: 16,
    backgroundColor: '#FFA500',
  },
  separator: {
    position: 'absolute',
    top: '50%',
    marginTop: -10,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  separatorText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#2E7D32',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
});

export default GuitarFretboardWagon;
