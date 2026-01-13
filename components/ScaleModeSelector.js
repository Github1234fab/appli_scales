import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { MAIN_SCALES } from '../constants/tetrachords';

const ScaleModeSelector = ({ selectedMode, onSelectMode }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choisissez un mode à construire :</Text>
      <Text style={styles.subtitle}>Niveau I - Construction par tétracordes</Text>

      <View style={styles.modesList}>
        {MAIN_SCALES.map((scale) => (
          <TouchableOpacity
            key={scale.id}
            style={[
              styles.modeCard,
              selectedMode?.id === scale.id && styles.modeCardSelected,
              { borderLeftColor: scale.color, borderLeftWidth: 4 }
            ]}
            onPress={() => onSelectMode(scale)}
            activeOpacity={0.7}
          >
            <View style={styles.modeHeader}>
              <Text style={[
                styles.modeName,
                selectedMode?.id === scale.id && styles.modeNameSelected
              ]}>
                {scale.name}
              </Text>
              {selectedMode?.id === scale.id && (
                <View style={styles.selectedBadge}>
                  <Text style={styles.selectedText}>✓</Text>
                </View>
              )}
            </View>

            <Text style={styles.modeFormula}>{scale.formula}</Text>
            <Text style={styles.modeDescription}>{scale.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  modesList: {
    gap: 10,
  },
  modeCard: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  modeCardSelected: {
    backgroundColor: '#e8f5e9',
    borderColor: '#4CAF50',
    borderWidth: 2,
    elevation: 4,
  },
  modeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  modeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modeNameSelected: {
    color: '#2E7D32',
  },
  modeFormula: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#666',
    marginBottom: 5,
  },
  modeDescription: {
    fontSize: 13,
    color: '#555',
    lineHeight: 18,
  },
  selectedBadge: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default ScaleModeSelector;
