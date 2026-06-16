import { useGameStore } from '@/store/gameStore';
import { RotateCcw } from 'lucide-react';

export default function GameOverOverlay() {
  const status = useGameStore(s => s.status);
  const score = useGameStore(s => s.score);
  const restart = useGameStore(s => s.restart);

  if (status === 'playing') return null;

  const isWon = status === 'won';

  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-black/60 backdrop-blur-sm animate-fade-in">
      <h2 className={`text-3xl sm:text-4xl font-black mb-2 ${isWon ? 'text-amber-400' : 'text-white'}`}>
        {isWon ? '🎉 你赢了！' : '游戏结束'}
      </h2>
      <p className="text-gray-300 mb-6 text-lg">
        {isWon ? '恭喜达成 2048！' : `最终得分：${score}`}
      </p>
      <button
        onClick={restart}
        className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 shadow-lg hover:shadow-amber-500/30 transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <RotateCcw className="w-5 h-5" />
        重新开始
      </button>
      {isWon && (
        <p className="mt-4 text-sm text-gray-400">点击重新开始或继续挑战更高数字</p>
      )}
    </div>
  );
}
