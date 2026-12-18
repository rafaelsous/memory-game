import { useCallback, useEffect, useRef, useState } from "react";
import { View } from "react-native";

import { ConfettiConfig, createConfettiPiece } from "@/shared/utils/confetti";

interface ConfettiEffectProps {
  active: boolean;
  burstCount?: number;
  continuousCount?: number;
  continuousInterval?: number;
}

export function ConfettiEffect({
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
    }
  }, [active, cleanup, continuousCount, continuousInterval]);

  return <View />;
}
