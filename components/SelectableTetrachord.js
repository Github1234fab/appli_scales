import React from 'react';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import TetrachordWagon from './TetrachordWagon';

const SelectableTetrachord = ({ tetrachordType, onSelect, isSelected }) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        isSelected && styles.selectedContainer
      ]}
      onPress={() => onSelect(tetrachordType.id)}
      activeOpacity={0.7}
    >
      <View style={[
        styles.selectionIndicator,
        isSelected && { backgroundColor: tetrachordType.color }
      ]} />
      <TetrachordWagon
        type={tetrachordType.name}
        intervals={tetrachordType.intervals}
        color={tetrachordType.color}
      />
      {isSelected && (
        <View style={styles.selectedBadge}>
          <Text style={styles.selectedText}>✓</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
    padding: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    backgroundColor: '#f9f9f9',
    position: 'relative',
  },
  selectedContainer: {
    borderColor: '#000',
    backgroundColor: '#e8f5e9',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  selectionIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    backgroundColor: 'transparent',
  },
  selectedBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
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

export default SelectableTetrachord;
