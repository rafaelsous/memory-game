import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

import { ConfettiConfig, createConfettiPiece } from "@/shared/utils/confetti";
import { ConfettiPiece } from "../Confetti/ConfettiPiece";

interface ConfettiEffectProps {
  active: boolean;
  burstCount?: number;
  continuousCount?: number;
  continuousInterval?: number;
}

export function ConfettiEffectView({
  active,
  burstCount = 40,
  continuousCount = 2,
  continuousInterval = 500,
}: ConfettiEffectProps) {
  const [pieces, setPieces] = useState<ConfettiConfig[]>([]);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cleanupRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const idCounterRef = useRef(0);

  const cleanup = useCallback(() => {
    const now = Date.now();
    const maxLifetime = 6000; // Maximum lifetime of confetti pieces in milliseconds
    setPieces((prevPieces) =>
      prevPieces.filter((piece) => now - piece.createdAt < maxLifetime),
    );
  }, []);

  useEffect(() => {
    if (active) {
      idCounterRef.current = 0;

      const burstPieces: ConfettiConfig[] = Array.from(
        { length: burstCount },
        () => {
          idCounterRef.current += 1;

          return createConfettiPiece(idCounterRef.current, true);
        },
      );

      setPieces(burstPieces);

      intervalRef.current = setInterval(() => {
        const newPieces: ConfettiConfig[] = Array.from(
          { length: continuousCount },
          () => {
            idCounterRef.current += 1;

            return createConfettiPiece(idCounterRef.current, false);
          },
        );

        setPieces((prevPieces) => [...prevPieces, ...newPieces]);
      }, continuousInterval);

      cleanupRef.current = setInterval(cleanup, 2000);
    } else {
      setPieces([]);

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      if (cleanupRef.current) {
        clearInterval(cleanupRef.current);
        cleanupRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (cleanupRef.current) clearInterval(cleanupRef.current);
    };
  }, [active, cleanup, continuousCount, continuousInterval, burstCount]);

  if (!active && pieces.length === 0) {
    return null;
  }

  return (
    <View style={styles.container} pointerEvents="none">
      {pieces.map((confetti) => (
        <ConfettiPiece
          key={confetti.id}
          color={confetti.color}
          delay={confetti.delay}
          duration={confetti.duration}
          size={confetti.size}
          shape={confetti.shape}
          startX={confetti.startX}
          swingDirection={confetti.swingDirection}
          swingAmount={confetti.swingAmount}
          rotationSpeed={confetti.rotationSpeed}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    overflow: "hidden",
    zIndex: 1000,
  },
});
