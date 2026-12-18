import { FlatList, StyleSheet, Text, View } from "react-native";

import { colors } from "@/constants/colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { useHistoryViewModel } from "./useHistory.viewModel";

export default function HistoryView({
  scores,
}: Readonly<ReturnType<typeof useHistoryViewModel>>) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.contentContainer}>
        <FlatList
          data={scores}
          keyExtractor={({ id }) => `score-${id}`}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: colors.grayscale.gray600,
                padding: 16,
                marginBottom: 8,
                borderWidth: 1,
                borderColor: colors.grayscale.gray500,
                borderRadius: 16,
              }}
            >
              <Text style={{ color: colors.grayscale.gray100, fontSize: 16 }}>
                {item.category}: {item.time}
              </Text>
            </View>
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
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: "center",
    justifyContent: "center",
  },
});
