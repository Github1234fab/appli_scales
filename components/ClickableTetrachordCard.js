import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const FRET_WIDTH = 60;
const WAGON_WIDTH = FRET_WIDTH * 4; // 4 cases pour 4 notes

const ClickableTetrachordCard = ({ tetrachord, isSelected, onSelect }) => {
  // Couleurs selon le type de tétracorde
  const gradientColors = {
    major: ['#4CAF50', '#66BB6A', '#81C784'],
    minor: ['#2196F3', '#42A5F5', '#64B5F6'],
    harmonic: ['#FF9800', '#FFA726', '#FFB74D'],
    phrygian: ['#9C27B0', '#AB47BC', '#BA68C8'],
  };

  const colors = gradientColors[tetrachord.id] || ['#757575', '#9E9E9E'];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onSelect && onSelect(tetrachord)}
      activeOpacity={0.7}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.card,
          isSelected && styles.cardSelected,
        ]}
      >
        {/* Badge du type */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>WAGON 🚂</Text>
        </View>

        {/* Nom du tétracorde */}
        <Text style={styles.name}>{tetrachord.name}</Text>

        {/* Les 4 roues du wagon */}
        <View style={styles.wheelsPreview}>
          {[0, 1, 2, 3].map((index) => (
            <View key={index} style={styles.wheelPreview}>
              <View style={styles.wheelCenter} />
            </View>
          ))}
        </View>

        {/* Formule des intervalles */}
        <View style={styles.formulaContainer}>
          {tetrachord.intervals.map((interval, index) => (
            <View key={index} style={styles.intervalBadge}>
              <Text style={styles.intervalText}>
                {interval === 1 ? '½T' : interval === 2 ? 'T' : `${interval/2}T`}
              </Text>
            </View>
          ))}
        </View>

        {/* Indicateur de sélection */}
        {isSelected && (
          <View style={styles.selectedIndicator}>
            <Text style={styles.selectedText}>✓ SÉLECTIONNÉ</Text>
          </View>
        )}

        {/* Instructions */}
        <View style={styles.instruction}>
          <Text style={styles.instructionText}>
            {isSelected ? 'Cliquez sur une corde ▼' : 'Cliquez pour sélectionner'}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    alignSelf: 'center',
    width: WAGON_WIDTH,
  },
  card: {
    borderRadius: 16,
    padding: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    height: 120,
  },
  cardSelected: {
    borderColor: '#FFD700',
    borderWidth: 4,
    elevation: 16,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowColor: '#FFD700',
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 8,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  wheelsPreview: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
    paddingHorizontal: 10,
  },
  wheelPreview: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFD700',
    borderWidth: 2,
    borderColor: '#FFA500',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelCenter: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FF8C00',
  },
  formulaContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    marginBottom: 8,
  },
  intervalBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  intervalText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  selectedIndicator: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: '#FFD700',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    elevation: 4,
  },
  selectedText: {
    fontSize: 10,
    color: '#000000',
    fontWeight: 'bold',
  },
  instruction: {
    position: 'absolute',
    bottom: 6,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingVertical: 4,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  instructionText: {
    fontSize: 10,
    color: '#FFFFFF',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ClickableTetrachordCard;
