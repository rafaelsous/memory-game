import { BlurView } from "expo-blur";
import { Trophy } from "lucide-react-native";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

import { useModalAnimation } from "@/animations/hooks/useModalAnimation";
import { usePressAnimation } from "@/animations/hooks/usePressAnimation";
import { colors, gradients } from "@/constants/colors";
import { AppText } from "@/shared/components/AppText";
import { ConfettiEffectView } from "@/shared/components/ConfettiEffect/ConfettiEffect.view";
import { useGameStore } from "@/shared/stores/game.store";
import { LinearGradient } from "expo-linear-gradient";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface VictoryModalViewProps {
  visible: boolean;
  onPlayAgain: () => void;
  onGoHistory: () => void;
}

export function VictoryModalView({
  visible,
  onPlayAgain,
  onGoHistory,
}: VictoryModalViewProps) {
  const {
    animatedStyle: playAgainAnimatedStyle,
    onPressIn,
    onPressOut,
  } = usePressAnimation();
  const {
    animatedStyle: historyPressAnimatedStyle,
    onPressIn: historyPressIn,
    onPressOut: historyPressOut,
  } = usePressAnimation();
  const { animatedStyle, close } = useModalAnimation({ visible });
  const { elapsedTimeInSeconds } = useGameStore();

  const minutes = Math.floor(elapsedTimeInSeconds / 60);
  const seconds = elapsedTimeInSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const handlePlayAgain = () => {
    close(onPlayAgain);
  };

  const handleGoHistory = () => {
    close(onGoHistory);
  };

  return (
    <Modal visible={visible} transparent>
      <BlurView style={styles.overlay} intensity={10}>
        <ConfettiEffectView active={visible} />

        <Animated.View style={[styles.modalContainer, animatedStyle]}>
          <Trophy size={40} color={colors.accent.lightPurple} />

          <AppText style={styles.title}>Parabéns!</AppText>
          <AppText style={styles.message}>
            Você concluiu o desafio em{" "}
            <AppText style={styles.time}>{formattedTime}</AppText> e conseguiu
            seu <AppText style={styles.ranking}>{2}°</AppText> melhor resultado
          </AppText>

          <View style={styles.buttonGlow}>
            <Animated.View style={playAgainAnimatedStyle}>
              <LinearGradient
                style={styles.buttonGradient}
                colors={gradients.colorful}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Pressable
                  onPressIn={onPressIn}
                  onPressOut={onPressOut}
                  onPress={handlePlayAgain}
                  style={styles.button}
                >
                  <AppText style={styles.buttonText}>Jogar novamente</AppText>
                </Pressable>
              </LinearGradient>
            </Animated.View>
          </View>

          <AnimatedPressable
            onPressIn={historyPressIn}
            onPressOut={historyPressOut}
            onPress={handleGoHistory}
            style={[styles.secondaryButton, historyPressAnimatedStyle]}
          >
            <AppText style={[styles.secondaryButtonText]}>Ver ranking</AppText>
          </AnimatedPressable>
        </Animated.View>
      </BlurView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContainer: {
    width: "100%",
    maxWidth: 400,
    padding: 32,
    alignItems: "center",
    borderRadius: 24,
    backgroundColor: colors.grayscale.gray500,
    borderWidth: 1,
    borderColor: colors.grayscale.gray300,
    gap: 24,
  },
  titleContainer: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontFamily: "Baloo2_800ExtraBold",
    textAlign: "center",
  },
  message: {
    paddingHorizontal: 8,
    fontSize: 18,
    color: colors.grayscale.gray200,
    textAlign: "center",
    lineHeight: 24,
  },
  time: {
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.grayscale.gray200,
  },
  ranking: {
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.grayscale.gray200,
  },
  buttonGlow: {
    width: "100%",
    borderRadius: 999,
    shadowColor: colors.accent.purple,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 15,
  },
  buttonGradient: {
    width: "100%",
    borderRadius: 999,
  },
  button: {
    width: "100%",
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.grayscale.gray300,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "Baloo2_800ExtraBold",
    textAlign: "center",
  },
  secondaryButton: {
    width: "100%",
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },
  secondaryButtonText: {
    fontSize: 18,
    fontFamily: "Baloo2_800ExtraBold",
    color: colors.accent.lightPurple,
    textAlign: "center",
  },
});
