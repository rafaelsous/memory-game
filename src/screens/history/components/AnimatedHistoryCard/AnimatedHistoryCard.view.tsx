import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";

import { useListEntryAnimation } from "@/animations/hooks/useListEntryAnimation";
import { useSwipeToDelete } from "@/animations/hooks/useSwipToDelete";
import { colors } from "@/constants/colors";
import { Trash2 } from "lucide-react-native";
import { StyleSheet } from "react-native";
import { FormattedMatch } from "../../useHistory.viewModel";
import { MatchHistoryCardView } from "../MatchHistoryCard/MatchHistoryCard.view";

interface AnimatedHistoryCardViewProps {
  index: number;
  match: FormattedMatch;
  onDelete: () => void;
}

export function AnimatedHistoryCardView({
  index,
  match,
  onDelete,
}: AnimatedHistoryCardViewProps) {
  const { animatedStyle } = useListEntryAnimation({ index });
  const {
    panGesture,
    containerAnimatedStyle,
    deleteIconAnimatedStyle,
    onLayout,
    cardAnimatedStyle,
  } = useSwipeToDelete({ onDelete });

  return (
    <Animated.View
      onLayout={onLayout}
      style={[animatedStyle, containerAnimatedStyle, styles.container]}
    >
      <Animated.View style={[deleteIconAnimatedStyle, styles.deleteBackGround]}>
        <Trash2 size={24} color={colors.feedback.danger} />
      </Animated.View>

      <GestureDetector gesture={panGesture}>
        <Animated.View style={cardAnimatedStyle}>
          <MatchHistoryCardView match={match} />
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  deleteBackGround: {
    ...StyleSheet.absoluteFill,
    alignItems: "flex-end",
    justifyContent: "center",
    paddingRight: 24,
    backgroundColor: colors.grayscale.gray400,
    borderRadius: 20,
  },
  container: {
    borderRadius: 20,
    overflow: "hidden",
  },
});
