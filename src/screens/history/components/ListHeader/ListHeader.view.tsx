import { router } from "expo-router";
import { ArrowLeft, Blocks, Clock4 } from "lucide-react-native";
import { Pressable, StyleSheet, View } from "react-native";

import { colors } from "@/constants/colors";
import { AppText } from "@/shared/components/AppText";
import { StatCardView } from "../StatCard/StartCard.view";

interface ListHeaderViewProps {
  totalMatches: number;
  averageTime: string;
}

export function ListHeaderView({
  totalMatches,
  averageTime,
}: ListHeaderViewProps) {
  return (
    <>
      <View style={styles.headerContainer}>
        <AppText pointerEvents="none" style={styles.title}>
          Histórico de partidas
        </AppText>

        <Pressable
          style={styles.backButton}
          onPress={() => router.replace("/home")}
        >
          <ArrowLeft size={24} color={colors.grayscale.gray100} />
        </Pressable>
      </View>

      <View style={styles.container}>
        <StatCardView
          icon={<Blocks size={24} color={colors.accent.lightPurple} />}
          value={String(totalMatches)}
          label="Total de partidas"
          variant="lightPurple"
        />

        <StatCardView
          icon={<Clock4 size={24} color={colors.accent.cyan} />}
          value={averageTime}
          label="Tempo médio"
          variant="cyan"
        />
      </View>

      <AppText style={styles.rankingTitle}>Ranking</AppText>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 32,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 24,
    paddingBottom: 24,
    paddingHorizontal: 0,
  },
  backButton: {
    width: 48,
    height: 48,
    marginRight: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.grayscale.gray600,
    borderWidth: 1,
    borderColor: colors.grayscale.gray300,
    borderRadius: 24,
    zIndex: 2,
    elevation: 2,
  },
  title: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 24,
    textAlign: "center",
    fontSize: 24,
    fontFamily: "Baloo2_700Bold",
    color: colors.grayscale.gray100,
  },
  rankingTitle: {
    fontSize: 18,
    color: colors.grayscale.gray200,
  },
});
