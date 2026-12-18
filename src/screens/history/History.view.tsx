import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/constants/colors";
import { ListHeaderView } from "./components/ListHeader/ListHeader.view";
import { MatchHistoryCardView } from "./components/MatchHistoryCard/MatchHistoryCard.view";
import { useHistoryViewModel } from "./useHistory.viewModel";

export default function HistoryView({
  matches,
  totalMatches,
  averageTime,
}: Readonly<ReturnType<typeof useHistoryViewModel>>) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <FlatList
          data={matches}
          keyExtractor={({ id }) => `match-${id}`}
          renderItem={({ item }) => <MatchHistoryCardView match={item} />}
          style={{ width: "100%" }}
          contentContainerStyle={{ gap: 16 }}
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
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: "center",
    justifyContent: "center",
  },
});
