import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

const TrainWagon = ({ tetrachord, isPlaying = false }) => {
  const rotationAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isPlaying) {
      // Animation de rotation des roues
      Animated.loop(
        Animated.timing(rotationAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      rotationAnim.setValue(0);
    }
  }, [isPlaying]);

  const wheelRotation = rotationAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  // Calculer la position et la taille du wagon basé sur les notes du tétracorde
  const notes = tetrachord.notes || [];
  if (notes.length === 0) return null;

  return (
    <View style={[styles.wagonContainer, { backgroundColor: tetrachord.color }]}>
      {/* Corps du wagon */}
      <View style={styles.wagonBody}>
        {/* Les 4 roues en bas du wagon */}
        <View style={styles.wheelsContainer}>
          {notes.map((note, index) => (
            <Animated.View
              key={index}
              style={[
                styles.wheel,
                isPlaying && { transform: [{ rotate: wheelRotation }] }
              ]}
            >
              {/* Centre de la roue */}
              <View style={styles.wheelCenter} />
              {/* Rayons de la roue */}
              <View style={[styles.wheelSpoke, { transform: [{ rotate: '0deg' }] }]} />
              <View style={[styles.wheelSpoke, { transform: [{ rotate: '90deg' }] }]} />
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wagonContainer: {
    position: 'relative',
    borderRadius: 8,
    padding: 4,
    marginVertical: 2,
  },
  wagonBody: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'rgba(0, 0, 0, 0.3)',
    padding: 4,
  },
  wheelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 2,
  },
  wheel: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFD700', // Jaune or
    borderWidth: 3,
    borderColor: '#FFA500', // Bordure orange
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 4,
  },
  wheelCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF8C00', // Centre de la roue
  },
  wheelSpoke: {
    position: 'absolute',
    width: 2,
    height: 20,
    backgroundColor: '#FFA500',
  },
});

export default TrainWagon;
