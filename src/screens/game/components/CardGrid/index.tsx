import { StyleSheet, View } from "react-native";

import { useGameStore } from "@/shared/stores/game.store";
import { GameCard } from "../GameCard";

interface CardGridProps {
  visibleCountdown: boolean;
  showCards: boolean;
}

export function CardGrid({
  visibleCountdown,
  showCards,
}: Readonly<CardGridProps>) {
  const { cards } = useGameStore();

  return (
    <View
      style={[styles.grid, (visibleCountdown || !showCards) && styles.hidden]}
    >
      {cards.map((card, index) => (
        <GameCard key={`card-${card.id}`} card={card} index={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  hidden: {
    opacity: 0,
  },
});
