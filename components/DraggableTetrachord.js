import React from 'react';
import { StyleSheet } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import TetrachordWagon from './TetrachordWagon';

const DraggableTetrachord = ({
  tetrachordType,
  onDrop,
  onPickup,
  disabled = false
}) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const isDragging = useSharedValue(false);

  const panGesture = Gesture.Pan()
    .enabled(!disabled)
    .onStart(() => {
      isDragging.value = true;
      startX.value = translateX.value;
      startY.value = translateY.value;
      if (onPickup) {
        runOnJS(onPickup)(tetrachordType.id);
      }
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
    })
    .onEnd((event) => {
      isDragging.value = false;

      // Vérifier si le drop est sur une zone valide (corde de guitare)
      const dropX = translateX.value;
      const dropY = translateY.value;

      if (onDrop) {
        runOnJS(onDrop)(tetrachordType.id, dropX, dropY);
      }

      // Retour à la position initiale avec animation
      translateX.value = withSpring(0);
      translateY.value = withSpring(0);
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: isDragging.value ? 1.1 : 1 },
      ],
      zIndex: isDragging.value ? 1000 : 1,
      opacity: disabled ? 0.5 : 1,
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <TetrachordWagon
          type={tetrachordType.name}
          intervals={tetrachordType.intervals}
          color={tetrachordType.color}
        />
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 5,
  },
});

export default DraggableTetrachord;
