import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "@/constants/colors";
import { AppText } from "@/shared/components/AppText";
import { CardGrid } from "./components/CardGrid";
import { CountDownOverlay } from "./components/CountDownOverlay";
import { DefeatModalView } from "./components/DefeatModal/DefeatModal.view";
import { ExitConfirmationModalView } from "./components/ExitConfirmationModal/ExitConfirmationModal.view";
import { GameHeaderView } from "./components/GameHeader/GameHeader.view";
import { VictoryModalView } from "./components/VictoryModal/VictoryModal.view";
import { useGameViewModel } from "./useGame.viewModel";

export function GameView({
  selectedTheme,
  visibleCountdown,
  showCards,
  handleGoHome,
  handleTryAgain,
  handleCountdownComplete,
  handleOpenExitModal,
  handleConfirmationExit,
  handleGoHistory,
  handleCancelExit,
  showExitModal,
  showVictoryModal,
  visibleTimeoutModal,
}: Readonly<ReturnType<typeof useGameViewModel>>) {
  return (
    <SafeAreaView style={styles.container}>
      <GameHeaderView onGoBack={handleOpenExitModal} />

      <View style={styles.header}>
        <AppText style={styles.title}>{selectedTheme?.title}</AppText>
        <AppText style={styles.subtitle}>
          Encontre todos os pares dentro do tempo!
        </AppText>
      </View>

      <CardGrid visibleCountdown={visibleCountdown} showCards={showCards} />

      <CountDownOverlay
        visibleCountDown={visibleCountdown}
        handleCountdownComplete={handleCountdownComplete}
      />

      <DefeatModalView
        visible={visibleTimeoutModal}
        onTryAgain={handleTryAgain}
        onGoHome={handleGoHome}
      />

      <ExitConfirmationModalView
        visible={showExitModal}
        onCancel={handleCancelExit}
        onConfirm={handleConfirmationExit}
      />

      <VictoryModalView
        visible={showVictoryModal}
        onPlayAgain={handleTryAgain}
        onGoHistory={handleGoHistory}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 32,
    backgroundColor: colors.grayscale.gray700,
  },
  header: {
    gap: 2,
  },
  title: {
    fontSize: 24,
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.grayscale.gray100,
  },
  subtitle: {
    fontSize: 18,
    color: colors.grayscale.gray200,
  },
});
