import { Calendar, Clock } from "lucide-react-native";
import { StyleSheet, View } from "react-native";

import { colors } from "@/constants/colors";
import { DifficultyIconView } from "@/screens/home/components/DifficultySelector/DifficultyIcon/DifficultyIcon.view";
import { AppText } from "@/shared/components/AppText";
import { FormattedMatch } from "../../useHistory.viewModel";

interface MatchHistoryCardViewProps {
  match: FormattedMatch;
}

export function MatchHistoryCardView({ match }: MatchHistoryCardViewProps) {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <AppText>{match.category}</AppText>
        <AppText>{match.position}°</AppText>
      </View>

      <View>
        <View>
          <Calendar size={16} color={colors.grayscale.gray300} />
          <AppText>{match.date}</AppText>
        </View>

        <View>
          <Clock size={16} color={colors.grayscale.gray300} />
          <AppText>{match.time}</AppText>
        </View>

        <View>
          <Clock size={16} color={colors.grayscale.gray300} />
          <DifficultyIconView
            difficulty={match.difficulty}
            inactiveColor={colors.grayscale.gray200}
            color={colors.feedback.info}
            isSelected
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 20,
    marginBottom: 8,
    backgroundColor: colors.grayscale.gray450,
    borderWidth: 1,
    borderColor: colors.grayscale.gray400,
    borderRadius: 20,
  },
});
