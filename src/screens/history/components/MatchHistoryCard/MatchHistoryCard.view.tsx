import { Calendar, Clock } from "lucide-react-native";
import { StyleSheet, View } from "react-native";

import { colors } from "@/constants/colors";
import { DifficultyIconView } from "@/screens/home/components/DifficultySelector/DifficultyIcon/DifficultyIcon.view";
import { AppText } from "@/shared/components/AppText";
import { FormattedMatch } from "../../useHistory.viewModel";

const positionColors = [
  colors.ranking.gold,
  colors.ranking.silver,
  colors.ranking.bronze,
];

interface MatchHistoryCardViewProps {
  match: FormattedMatch;
}

export function MatchHistoryCardView({ match }: MatchHistoryCardViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText style={styles.title}>{match.category}</AppText>
        <AppText
          style={{
            ...styles.position,
            color:
              positionColors[match.position - 1] ?? colors.grayscale.gray300,
          }}
        >
          {match.position}°
        </AppText>
      </View>

      <View style={styles.footer}>
        <View style={styles.infoBadge}>
          <Calendar size={20} color={colors.grayscale.gray300} />
          <AppText style={styles.infoBadgeText}>{match.date}</AppText>
        </View>

        <View style={styles.infoBadge}>
          <Clock size={20} color={colors.grayscale.gray300} />
          <AppText style={styles.infoBadgeText}>{match.time}</AppText>
        </View>

        <View style={styles.infoBadge}>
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
    gap: 16,
    backgroundColor: colors.grayscale.gray450,
    borderWidth: 1,
    borderColor: colors.grayscale.gray300,
    borderRadius: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    width: "60%",
    fontSize: 18,
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.grayscale.gray100,
  },
  position: {
    fontSize: 24,
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.accent.cyan,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoBadge: {
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.grayscale.gray500,
    borderWidth: 1,
    borderColor: colors.grayscale.gray300,
    borderRadius: 8,
    gap: 8,
  },
  infoBadgeText: {
    fontSize: 16,
    fontFamily: "Baloo2_500Medium",
    color: colors.grayscale.gray200,
    lineHeight: 20,
  },
});
