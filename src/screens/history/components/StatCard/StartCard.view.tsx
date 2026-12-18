import { StyleSheet, View } from "react-native";

import { colors } from "@/constants/colors";
import { AppText } from "@/shared/components/AppText";

interface StatCardViewProps {
  icon: React.ReactNode;
  value: string | null;
  label: string;
  variant?: "lightPurple" | "cyan";
}

export function StatCardView({
  icon,
  value,
  label,
  variant = "lightPurple",
}: StatCardViewProps) {
  const variantStyles = {
    lightPurple: {
      color: colors.accent.lightPurple,
    },
    cyan: {
      color: colors.accent.cyan,
    },
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <AppText style={[styles.value, variant && variantStyles[variant]]}>
          {value}
        </AppText>
      </View>

      <View style={styles.iconContainer}>{icon}</View>

      <AppText style={styles.label}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 112,
    position: "relative",
    alignItems: "flex-start",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.grayscale.gray300,
    backgroundColor: colors.grayscale.gray450,
  },
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconContainer: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    fontSize: 28,
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.grayscale.gray100,
  },
  label: {
    fontSize: 18,
    fontFamily: "Baloo2_500Medium",
    color: colors.grayscale.gray200,
  },
});
