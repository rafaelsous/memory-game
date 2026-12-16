import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";

export function useCardSuccessAnimation() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const playSuccessAnimation = () => {
    scale.value = withSequence(
      withTiming(1.1, { duration: 220 }),
      withTiming(1, { duration: 150 }),
    );
  };

  const fadeOutAnimation = () => {
    opacity.value = withTiming(0, { duration: 300 });
    scale.value = withTiming(0.8, { duration: 300 });
  };

  const resetAnimation = () => {
    scale.value = 1;
    opacity.value = 1;
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return {
    animatedStyle,
    playSuccessAnimation,
    fadeOutAnimation,
    resetAnimation,
  };
}
