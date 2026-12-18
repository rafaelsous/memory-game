import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/constants/colors";
import { AppText } from "@/shared/components/AppText";
import { useHistoryViewModel } from "./useHistory.viewModel";

export default function HistoryView({
  matches,
  totalMatches,
  averageTime,
}: Readonly<ReturnType<typeof useHistoryViewModel>>) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.push("/(private)/home")}
        >
          <ArrowLeft size={24} color={colors.grayscale.gray100} />
        </Pressable>

        <AppText style={styles.title}>Histórico de partidas</AppText>
      </View>

      <View style={styles.contentContainer}>
        <FlatList
          data={matches}
          keyExtractor={({ id }) => `match-${id}`}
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
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    marginRight: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.grayscale.gray600,
    borderWidth: 1,
    borderColor: colors.grayscale.gray400,
    borderRadius: 20,
  },
  title: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 60,
    textAlign: "center",
    fontSize: 20,
    fontFamily: "Baloo2_700Bold",
    color: colors.grayscale.gray100,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
    alignItems: "center",
    justifyContent: "center",
  },
});
