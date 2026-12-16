import { BlurView } from "expo-blur";
import { Clock, X } from "lucide-react-native";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

import { useModalAnimation } from "@/animations/hooks/useModalAnimation";
import { colors } from "@/constants/colors";
import { AppText } from "@/shared/components/AppText";

interface DefeatModalViewProps {
  visible: boolean;
  onTryAgain: () => void;
  onGoHome: () => void;
}

export function DefeatModalView({
  visible,
  onTryAgain,
  onGoHome,
}: DefeatModalViewProps) {
  const { animatedStyle, close } = useModalAnimation({ visible });

  const handleTryAgain = () => {
    close(onTryAgain);
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <BlurView style={styles.overlay} intensity={10} tint="dark">
        <Animated.View style={[animatedStyle, styles.modalContainer]}>
          <Pressable style={styles.closeButton} onPress={onGoHome}>
            <X size={24} color={colors.grayscale.white} />
          </Pressable>

          <Clock size={40} color={colors.feedback.danger} />

          <View style={styles.titleContainer}>
            <AppText style={styles.title}>Ops, seu tempo acabou!</AppText>
            <AppText style={styles.message}>
              O tempo para finalizar o desafio terminou. Que tal tentar de novo?
            </AppText>
          </View>

          <Pressable style={styles.button} onPress={handleTryAgain}>
            <AppText style={styles.buttonText}>Jogar novamente</AppText>
          </Pressable>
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
  closeButton: {
    position: "absolute",
    width: 48,
    height: 48,
    top: 22,
    right: 22,
    alignItems: "center",
    justifyContent: "center",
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
});
