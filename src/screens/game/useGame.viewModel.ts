import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";

import { CardEntryAnimationType } from "@/animations/config/animation.config";
import { useAnimationStore } from "@/animations/store/animation.store";
import { useGameStore } from "@/shared/stores/game.store";
import { useRankingStore } from "@/shared/stores/ranking.store";

import {
  getEntryAnimationDuration,
  getFallAnimationDuration,
} from "@/animations/utils/animation.utils";
import { difficultyConfigs } from "@/shared/interfaces/challenge";
import { Difficulty } from "@/shared/interfaces/difficulty";
import { challengeTheme } from "@/shared/utils/challenge";
import { createSequence } from "@/shared/utils/sequence.util";

export function useGameViewModel() {
  const {
    initGame,
    previewAllCards,
    hideAllCards,
    startGame,
    status,
    cards,
    resetGame,
    clearGame,
    pauseGame,
    resumeGame,
    elapsedTimeInSeconds,
    challenge,
  } = useGameStore();
  const { entryAnimationType, setShouldAnimate, setEntryAnimationType } =
    useAnimationStore();
  const { scores, addScore, deleteScore } = useRankingStore();

  const [visibleCountdown, setVisibleCountdown] = useState(true);
  const [showCards, setShowCards] = useState(false);

  const [visibleTimeoutModal, setVisibleTimeoutModal] = useState(false);

  const { themeId, difficulty } = useLocalSearchParams<{
    themeId: string;
    difficulty: Difficulty;
  }>();

  const selectedTheme = challengeTheme.find(({ id }) => id === themeId);

  const [showExitModal, setShowExitModal] = useState(false);
  const [showVictoryModal, setShowVictoryModal] = useState(false);

  const handleCountdownComplete = useCallback(() => {
    setVisibleCountdown(false);
    setShouldAnimate(true);
    requestAnimationFrame(() => setShowCards(true));

    const totalAnimationTime = getEntryAnimationDuration(
      cards.length,
      entryAnimationType,
    );

    createSequence()
      .wait(totalAnimationTime)
      .do(previewAllCards)
      .wait(2000)
      .do(hideAllCards)
      .wait(300)
      .do(startGame)
      .run();
  }, [
    previewAllCards,
    hideAllCards,
    startGame,
    cards.length,
    entryAnimationType,
    setShouldAnimate,
  ]);

  const handleTryAgain = useCallback(() => {
    setVisibleTimeoutModal(false);
    setVisibleCountdown(true);
    setShowVictoryModal(false);
    setShowCards(false);
    setShouldAnimate(false);
    resetGame();

    createSequence()
      .wait(300)
      .do(() => setVisibleCountdown(true))
      .run();
  }, [resetGame, setVisibleCountdown, setShouldAnimate]);

  const handleExit = useCallback(() => {
    setVisibleTimeoutModal(false);

    router.replace("/(private)/home");
  }, []);

  const handleGoHome = useCallback(() => {
    clearGame();

    router.replace("/(private)/home");
  }, []);

  const handleOpenExitModal = useCallback(() => {
    if (status === "playing") {
      pauseGame();
      setShowExitModal(true);
    }
  }, [pauseGame, status]);

  const handleConfirmationExit = useCallback(() => {
    setShowExitModal(false);
    setVisibleCountdown(false);
    setShowCards(false);
    setShouldAnimate(false);
    clearGame();
    router.replace("/(private)/home");
  }, [clearGame, setShouldAnimate]);

  const handleGoHistory = useCallback(() => {
    clearGame();
    router.replace("/(private)/history");
  }, [clearGame]);

  const handleCancelExit = useCallback(() => {
    resumeGame();
    setShowExitModal(false);
  }, [resumeGame]);

  useEffect(() => {
    const theme = challengeTheme.find(({ id }) => id === themeId);

    if (theme && difficulty) {
      setVisibleCountdown(true);
      setShowCards(false);
      setVisibleTimeoutModal(false);
      setShouldAnimate(false);
      const animationTypes: CardEntryAnimationType[] = ["deck", "throw"];
      const randomAnimationType =
        animationTypes[Math.floor(Math.random() * animationTypes.length)];

      setEntryAnimationType(randomAnimationType);

      initGame({
        id: `${themeId}-${difficulty}`,
        title: selectedTheme?.title || "",
        cards: selectedTheme?.cards || [],
        difficulty,
        estimedTime: difficultyConfigs[difficulty].estimedTime,
        timeLimitInSeconds: difficultyConfigs[difficulty].timeLimitInSeconds,
      });

      createSequence()
        .wait(3)
        .do(() => setVisibleCountdown(true))
        .run();
    }
  }, [initGame, themeId, difficulty, selectedTheme]);

  useEffect(() => {
    if (status === "finished") {
      setShowVictoryModal(true);

      if (challenge) {
        addScore({
          category: challenge.title,
          difficulty: challenge.difficulty,
          time: elapsedTimeInSeconds,
        });
      }
    }

    if (status !== "timeout") return;

    const timeoutId = setTimeout(
      () => setVisibleTimeoutModal(true),
      getFallAnimationDuration(),
    );

    return () => clearTimeout(timeoutId);
  }, [status, challenge, elapsedTimeInSeconds, addScore]);

  return {
    selectedTheme,
    visibleCountdown,
    showCards,
    visibleTimeoutModal,
    handleCountdownComplete,
    handleTryAgain,
    handleExit,
    handleGoHome,
    handleOpenExitModal,
    handleConfirmationExit,
    handleGoHistory,
    handleCancelExit,
    showExitModal,
    showVictoryModal,
  };
}
