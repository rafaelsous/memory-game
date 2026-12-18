import Animated from "react-native-reanimated";

import { useListEntryAnimation } from "@/animations/hooks/useListEntryAnimation";
import { FormattedMatch } from "../../useHistory.viewModel";
import { MatchHistoryCardView } from "../MatchHistoryCard/MatchHistoryCard.view";

interface AnimatedHistoryCardViewProps {
  index: number;
  match: FormattedMatch;
}

export function AnimatedHistoryCardView({
  index,
  match,
}: AnimatedHistoryCardViewProps) {
  const { animatedStyle } = useListEntryAnimation({ index });

  return (
    <Animated.View style={animatedStyle}>
      <MatchHistoryCardView match={match} />
    </Animated.View>
  );
}
