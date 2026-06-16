import { useGameStore } from '@/store/gameStore';
import { Trophy, Star } from 'lucide-react';

export default function ScorePanel() {
  const score = useGameStore(s => s.score);
  const bestScore = useGameStore(s => s.bestScore);

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
      <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1e1e3a]/70 backdrop-blur-sm border border-white/5 shadow-lg">
        <Star className="w-5 h-5 text-amber-400" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">分数</span>
          <span className="text-xl sm:text-2xl font-black text-white tabular-nums">{score}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1e1e3a]/70 backdrop-blur-sm border border-white/5 shadow-lg">
        <Trophy className="w-5 h-5 text-yellow-500" />
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold">最高分</span>
          <span className="text-xl sm:text-2xl font-black text-white tabular-nums">{bestScore}</span>
        </div>
      </div>
    </div>
  );
}
