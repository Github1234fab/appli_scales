import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence
} from 'react-native-reanimated';

const TetrachordWagon = ({ type, intervals, color, isPlaying = false }) => {
  const rotation = useSharedValue(0);

  // Animation des roues quand le tétracorde joue
  React.useEffect(() => {
    if (isPlaying) {
      rotation.value = withSequence(
        withRepeat(withTiming(360, { duration: 2000 }), 2, false),
        withTiming(0, { duration: 0 })
      );
    }
  }, [isPlaying]);

  const wheelAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }]
    };
  });

  // Calculer les positions des roues selon les intervalles
  // Chaque roue représente une note du tétracorde (4 notes = 4 roues)
  const wheelPositions = [0];
  let totalWidth = 0;

  intervals.forEach((interval, index) => {
    // Chaque demi-ton = 15 unités d'espacement
    const spacing = interval * 15;
    totalWidth += spacing;
    wheelPositions.push(totalWidth);
  });

  const wagonWidth = totalWidth + 60; // Padding
  const wheelRadius = 12;

  return (
    <View style={[styles.container, { width: wagonWidth }]}>
      {/* Corps du wagon */}
      <View style={[styles.wagonBody, { backgroundColor: color }]}>
        <Text style={styles.typeName}>{type}</Text>
        <Text style={styles.intervals}>
          {intervals.map(i => (i === 2 ? 'T' : i === 1 ? '½' : 'T½')).join(' - ')}
        </Text>
      </View>

      {/* Rail sous le wagon */}
      <View style={styles.rail} />

      {/* Roues du wagon */}
      <View style={styles.wheelsContainer}>
        {wheelPositions.map((position, index) => (
          <Animated.View
            key={index}
            style={[
              styles.wheel,
              { left: position + 30 },
              isPlaying && wheelAnimatedStyle
            ]}
          >
            {/* Rayon pour voir la rotation */}
            <View style={styles.wheelSpoke} />
          </Animated.View>
        ))}
      </View>

      {/* Numéros des notes sur les roues */}
      <View style={styles.noteLabelsContainer}>
        {wheelPositions.map((position, index) => (
          <View
            key={index}
            style={[styles.noteLabel, { left: position + 30 }]}
          >
            <Text style={styles.noteLabelText}>{index + 1}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 100,
    marginVertical: 10,
    position: 'relative',
  },
  wagonBody: {
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  typeName: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  intervals: {
    color: 'white',
    fontSize: 12,
    marginTop: 4,
  },
  rail: {
    position: 'absolute',
    bottom: 18,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#666',
  },
  wheelsContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    height: 24,
  },
  wheel: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#333',
    borderWidth: 2,
    borderColor: '#666',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelSpoke: {
    width: 2,
    height: 16,
    backgroundColor: '#999',
  },
  noteLabelsContainer: {
    position: 'absolute',
    bottom: -10,
    left: 0,
    right: 0,
    height: 20,
  },
  noteLabel: {
    position: 'absolute',
    width: 24,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteLabelText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default TetrachordWagon;
