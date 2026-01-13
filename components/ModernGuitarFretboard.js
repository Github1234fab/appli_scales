import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
const FRET_WIDTH = 60;
const FRET_COUNT = 25;
const STRING_HEIGHT = 70;

const ModernGuitarFretboard = ({ placedTetrachords = [], onStringClick, isPlaying = false }) => {
  const strings = [
    { name: 'E', number: 1 },
    { name: 'B', number: 2 },
    { name: 'G', number: 3 },
    { name: 'D', number: 4 },
    { name: 'A', number: 5 },
    { name: 'E', number: 6 },
  ];

  const getTetrachordsForString = (stringNum) => {
    return placedTetrachords.filter(t => t.string === stringNum);
  };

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
        <View style={[styles.wheelSpoke, { transform: [{ rotate: '0deg' }] }]} />
        <View style={[styles.wheelSpoke, { transform: [{ rotate: '90deg' }] }]} />
      </Animated.View>
    );
  };

  // Composant Wagon placé sur le manche
  const WagonComponent = ({ tetrachord, stringNum }) => {
    const notes = tetrachord.notes || [];
    if (notes.length === 0) return null;

    const startFret = notes[0].fret;
    const endFret = notes[notes.length - 1].fret;
    const wagonWidth = ((endFret - startFret) + 1) * FRET_WIDTH;
    const leftPosition = startFret * FRET_WIDTH + 40;

    const isWagonPlaying = isPlaying && canPlayScale(stringNum);

    // Couleurs selon le type de tétracorde
    const gradientColors = {
      major: ['#4CAF50', '#66BB6A', '#81C784'],
      minor: ['#2196F3', '#42A5F5', '#64B5F6'],
      harmonic: ['#FF9800', '#FFA726', '#FFB74D'],
    };

    const colors = gradientColors[tetrachord.type] || ['#757575', '#9E9E9E', '#BDBDBD'];

    return (
      <View
        style={[
          styles.wagon,
          {
            left: leftPosition,
            width: wagonWidth,
          }
        ]}
      >
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.wagonGradient}
        >
          {/* Nom du wagon */}
          <Text style={styles.wagonLabel}>{tetrachord.name}</Text>

          {/* Les 4 roues */}
          <View style={styles.wheelsContainer}>
            {notes.map((note, index) => (
              <View key={index} style={styles.wheelWrapper}>
                <WheelComponent isAnimated={isWagonPlaying} />
              </View>
            ))}
          </View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Titre moderne */}
      <LinearGradient
        colors={['#1A237E', '#283593', '#3949AB']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.titleContainer}
      >
        <Text style={styles.title}>🎸 Manche de Guitare</Text>
        <Text style={styles.subtitle}>Glissez les wagons sur les rails</Text>
      </LinearGradient>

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

            return (
              <View key={string.number} style={styles.stringRow}>
                {/* Label de la corde */}
                <LinearGradient
                  colors={['#263238', '#37474F']}
                  style={styles.stringLabelContainer}
                >
                  <Text style={styles.stringLabel}>{string.name}</Text>
                </LinearGradient>

                {/* Zone du manche */}
                <TouchableOpacity
                  style={styles.railContainer}
                  onPress={() => onStringClick && onStringClick(string.number)}
                  activeOpacity={0.8}
                >
                  {/* La corde (rail) argenté */}
                  <View style={styles.rail} />

                  {/* Cases du manche */}
                  <View style={styles.fretsRow}>
                    {Array.from({ length: FRET_COUNT }, (_, fretIndex) => {
                      const fret = fretIndex;

                      return (
                        <View
                          key={fret}
                          style={[
                            styles.fretCell,
                            fret === 0 && styles.fretCellZero,
                          ]}
                        >
                          {/* Numéro de frette */}
                          {stringIndex === 0 && (
                            <View style={styles.fretNumberContainer}>
                              <Text style={styles.fretNumber}>{fret}</Text>
                            </View>
                          )}

                          {/* Repères de position */}
                          {stringIndex === 2 && [3, 5, 7, 9, 15, 17, 19, 21].includes(fret) && (
                            <View style={styles.fretMarker} />
                          )}
                          {stringIndex === 2 && (fret === 12 || fret === 24) && (
                            <View style={styles.doubleFretMarker}>
                              <View style={styles.fretMarker} />
                              <View style={[styles.fretMarker, { marginTop: 4 }]} />
                            </View>
                          )}
                        </View>
                      );
                    })}
                  </View>

                  {/* Wagons placés */}
                  {stringTetrachords.map((tetrachord) => (
                    <WagonComponent
                      key={tetrachord.id}
                      tetrachord={tetrachord}
                      stringNum={string.number}
                    />
                  ))}

                  {/* Séparateur entre wagons */}
                  {stringTetrachords.length === 2 && (
                    <View
                      style={[
                        styles.separator,
                        {
                          left: (stringTetrachords[0].notes[stringTetrachords[0].notes.length - 1].fret * FRET_WIDTH) + 40 + FRET_WIDTH,
                        }
                      ]}
                    >
                      <LinearGradient
                        colors={['#4CAF50', '#66BB6A']}
                        style={styles.separatorBadge}
                      >
                        <Text style={styles.separatorText}>1 TON</Text>
                      </LinearGradient>
                    </View>
                  )}
                </TouchableOpacity>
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
    flex: 1,
    backgroundColor: '#000000',
  },
  titleContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#B0BEC5',
    textAlign: 'center',
    marginTop: 4,
  },
  fretboardScroll: {
    marginHorizontal: 10,
  },
  fretboardScrollContent: {
    paddingHorizontal: 10,
  },
  fretboard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 15,
    padding: 15,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  stringRow: {
    flexDirection: 'row',
    marginBottom: 12,
    height: STRING_HEIGHT,
  },
  stringLabelContainer: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginRight: 5,
  },
  stringLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#64B5F6',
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
    height: 4,
    backgroundColor: '#90A4AE',
    top: '50%',
    marginTop: -2,
    borderRadius: 2,
    shadowColor: '#FFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  fretsRow: {
    flexDirection: 'row',
    height: '100%',
  },
  fretCell: {
    width: FRET_WIDTH,
    height: '100%',
    borderRightWidth: 2,
    borderRightColor: '#455A64',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  fretCellZero: {
    borderLeftWidth: 5,
    borderLeftColor: '#42A5F5',
    backgroundColor: 'rgba(66, 165, 245, 0.15)',
  },
  fretNumberContainer: {
    position: 'absolute',
    top: -20,
    backgroundColor: '#1E88E5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  fretNumber: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  fretMarker: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#42A5F5',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  doubleFretMarker: {
    alignItems: 'center',
  },
  // Wagon styles
  wagon: {
    position: 'absolute',
    top: 5,
    height: STRING_HEIGHT - 10,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.6,
    shadowRadius: 5,
  },
  wagonGradient: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  wagonLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  wheelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  wheelWrapper: {
    alignItems: 'center',
  },
  wheel: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FFD700',
    borderWidth: 3,
    borderColor: '#FFA500',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FFA500',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
    elevation: 5,
  },
  wheelCenter: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#FF8C00',
  },
  wheelSpoke: {
    position: 'absolute',
    width: 2,
    height: 18,
    backgroundColor: '#FFA500',
  },
  separator: {
    position: 'absolute',
    top: '50%',
    marginTop: -15,
  },
  separatorBadge: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  separatorText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});

export default ModernGuitarFretboard;
