import { Dimensions, LayoutChangeEvent } from "react-native";
import { usePanGesture } from "react-native-gesture-handler";
import {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { runOnJS } from "react-native-worklets";

interface UseSwipeToDeleteProps {
  onDelete: () => void;
}

const SCREEN_WIDTH = Dimensions.get("window").width;
const DELETE_THRESHOLD = -100;
const VELOCITY_THRESHOLD = -500;

export function useSwipeToDelete({ onDelete }: UseSwipeToDeleteProps) {
  const translateX = useSharedValue(0);
  const velocityX = useSharedValue(0);
  const itemHeight = useSharedValue(0);
  const isDeleting = useSharedValue(false);

  const onLayout = (event: LayoutChangeEvent) => {
    if (!isDeleting.value) {
      itemHeight.value = event.nativeEvent.layout.height;
    }
  };

  const panGesture = usePanGesture({
    activeOffsetX: -10,
    onBegin: () => {
      velocityX.value = 0;
    },
    onUpdate: (event) => {
      if (isDeleting.value) return;

      translateX.value = Math.min(0, event.translationX);
      velocityX.value = event.velocityX;
    },
    onFinalize: () => {
      if (isDeleting.value) return;

      const shouldDelete =
        translateX.value < DELETE_THRESHOLD ||
        velocityX.value < VELOCITY_THRESHOLD;

      if (shouldDelete) {
        isDeleting.value = true;
        translateX.value = withTiming(-SCREEN_WIDTH, { duration: 200 });
        itemHeight.value = withTiming(0, { duration: 200 }, (finished) => {
          if (finished) {
            runOnJS(onDelete)();
          }
        });
      } else {
        translateX.value = withTiming(0, { duration: 200 });
      }
    },
  });

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    height: isDeleting.value ? itemHeight.value : "auto",
    overflow: "visible" as const,
    marginBottom: isDeleting.value ? 0 : 16,
    opacity: interpolate(itemHeight.value, [0, 30], [0, 1]),
  }));

  const deleteIconAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-80, -40, 0], [1, 0.5, 0]),
  }));

  const cardAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return {
    containerAnimatedStyle,
    deleteIconAnimatedStyle,
    onLayout,
    panGesture,
    cardAnimatedStyle,
  };
}
