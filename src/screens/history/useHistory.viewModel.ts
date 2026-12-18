import { Difficulty } from "@/shared/interfaces/difficulty";
import { useRankingStore } from "@/shared/stores/ranking.store";
import { format } from "date-fns";

const formatTime = (timeInSeconds: number): string => {
  const minutes = Math.floor(timeInSeconds / 60);
  const seconds = Math.round(timeInSeconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

export interface FormattedMatch {
  id: string;
  category: string;
  difficulty: Difficulty;
  time: string;
  position: number;
  date: string;
}

export function useHistoryViewModel() {
  const { scores } = useRankingStore();

  const matches: FormattedMatch[] = scores.map((score, index) => ({
    id: score.id,
    category: score.category,
    difficulty: score.difficulty,
    time: formatTime(score.time),
    position: index + 1,
    date: format(score.date, "dd/MM/yy"),
  }));

  const totalMatches = matches.length;

  const averageTime =
    scores.length > 0
      ? formatTime(
          Math.round(
            scores.reduce((acc, score) => acc + score.time / scores.length, 0),
          ),
        )
      : "00:00";

  return { totalMatches, averageTime, matches };
}
