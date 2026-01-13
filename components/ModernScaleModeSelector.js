import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MAIN_SCALES } from '../constants/tetrachords';

const ModernScaleModeSelector = ({ selectedMode, onSelectMode }) => {
  const modeGradients = {
    major: ['#4CAF50', '#66BB6A'],
    harmonic_minor: ['#2196F3', '#42A5F5'],
    melodic_minor: ['#FF9800', '#FFA726'],
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={['#1A237E', '#283593']}
        style={styles.header}
      >
        <Text style={styles.title}>Choisissez votre Mode</Text>
        <Text style={styles.subtitle}>Niveau I - Construction par tétracordes</Text>
      </LinearGradient>

      {/* Mode cards */}
      <View style={styles.modesList}>
        {MAIN_SCALES.map((scale) => {
          const isSelected = selectedMode?.id === scale.id;
          const colors = modeGradients[scale.id] || ['#757575', '#9E9E9E'];

          return (
            <TouchableOpacity
              key={scale.id}
              onPress={() => onSelectMode(scale)}
              activeOpacity={0.8}
              style={styles.modeCardContainer}
            >
              <LinearGradient
                colors={isSelected ? colors : ['#263238', '#37474F']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                  styles.modeCard,
                  isSelected && styles.modeCardSelected,
                ]}
              >
                {/* Badge sélectionné */}
                {isSelected && (
                  <View style={styles.selectedBadge}>
                    <Text style={styles.selectedText}>✓</Text>
                  </View>
                )}

                {/* Nom du mode */}
                <Text style={styles.modeName}>{scale.name}</Text>

                {/* Formule */}
                <View style={styles.formulaContainer}>
                  <Text style={styles.formulaLabel}>Formule:</Text>
                  <Text style={styles.modeFormula} numberOfLines={2}>
                    {scale.formula}
                  </Text>
                </View>

                {/* Description */}
                <Text style={styles.modeDescription} numberOfLines={3}>
                  {scale.description}
                </Text>

                {/* Barre colorée en bas */}
                <View style={[styles.colorBar, { backgroundColor: scale.color }]} />
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 15,
  },
  header: {
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#B0BEC5',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  modesList: {
    gap: 12,
  },
  modeCardContainer: {
    borderRadius: 16,
  },
  modeCard: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  modeCardSelected: {
    borderColor: '#FFFFFF',
    borderWidth: 3,
    elevation: 8,
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  selectedBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FFFFFF',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    zIndex: 10,
  },
  selectedText: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modeName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  formulaContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  formulaLabel: {
    fontSize: 11,
    color: '#B0BEC5',
    marginBottom: 4,
    fontWeight: '600',
  },
  modeFormula: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#FFFFFF',
    lineHeight: 18,
  },
  modeDescription: {
    fontSize: 14,
    color: '#ECEFF1',
    lineHeight: 20,
    marginBottom: 12,
  },
  colorBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
});

export default ModernScaleModeSelector;
