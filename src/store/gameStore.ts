import { create } from 'zustand';
import {
  Grid,
  GameStatus,
  Direction,
  initGame,
  move as moveGrid,
  addRandomTile,
  hasWon,
  isGameOver,
} from '@/utils/gameLogic';

const BEST_SCORE_KEY = '2048_best_score';

function loadBestScore(): number {
  try {
    return parseInt(localStorage.getItem(BEST_SCORE_KEY) || '0', 10);
  } catch {
    return 0;
  }
}

function saveBestScore(score: number) {
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(score));
  } catch {}
}

interface GameState {
  grid: Grid;
  score: number;
  bestScore: number;
  status: GameStatus;
  move: (direction: Direction) => void;
  restart: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  grid: initGame(),
  score: 0,
  bestScore: loadBestScore(),
  status: 'playing',

  move: (direction: Direction) => {
    const { grid, score, bestScore, status } = get();
    if (status === 'over') return;

    const { newGrid, score: gained, moved } = moveGrid(grid, direction);
    if (!moved) return;

    const gridWithNew = addRandomTile(newGrid);
    const newScore = score + gained;
    const newBest = Math.max(newScore, bestScore);
    if (newBest > bestScore) saveBestScore(newBest);

    let newStatus: GameStatus = 'playing';
    if (hasWon(gridWithNew)) {
      newStatus = 'won';
    } else if (isGameOver(gridWithNew)) {
      newStatus = 'over';
    }

    set({ grid: gridWithNew, score: newScore, bestScore: newBest, status: newStatus });
  },

  restart: () => {
    set({
      grid: initGame(),
      score: 0,
      bestScore: loadBestScore(),
      status: 'playing',
    });
  },
}));
