import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/constants/colors";
import { useRankingStore } from "@/shared/stores/ranking.store";
import { AnimatedHistoryCardView } from "./components/AnimatedHistoryCard/AnimatedHistoryCard.view";
import { ListHeaderView } from "./components/ListHeader/ListHeader.view";
import { useHistoryViewModel } from "./useHistory.viewModel";

export default function HistoryView({
  matches,
  totalMatches,
  averageTime,
}: Readonly<ReturnType<typeof useHistoryViewModel>>) {
  const { deleteScore } = useRankingStore();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <FlatList
          data={matches}
          keyExtractor={({ id }) => `match-${id}`}
          renderItem={({ item, index }) => (
            <AnimatedHistoryCardView
              index={index}
              match={item}
              onDelete={() => deleteScore(item.id)}
            />
          )}
          style={{ width: "100%" }}
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingBottom: 64,
            gap: 16,
          }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => (
            <ListHeaderView
              totalMatches={totalMatches}
              averageTime={averageTime}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.grayscale.gray700,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 24,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
