import { GestureDetector } from "react-native-gesture-handler";
import Animated from "react-native-reanimated";

import { useListEntryAnimation } from "@/animations/hooks/useListEntryAnimation";
import { useSwipeToDelete } from "@/animations/hooks/useSwipToDelete";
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
    cardAnimatedStyle,
  } = useSwipeToDelete({ onDelete });

  return (
    <Animated.View style={[animatedStyle, containerAnimatedStyle]}>
      <GestureDetector gesture={panGesture}>
        <Animated.View style={cardAnimatedStyle}>
          <MatchHistoryCardView match={match} />
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}
