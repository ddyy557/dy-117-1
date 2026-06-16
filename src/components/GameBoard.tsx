import { useGameStore } from '@/store/gameStore';
import Tile from './Tile';

export default function GameBoard() {
  const grid = useGameStore(s => s.grid);

  return (
    <div className="w-full max-w-[420px] mx-auto p-3 sm:p-4 rounded-2xl bg-[#1e1e3a]/70 backdrop-blur-sm shadow-2xl border border-white/5">
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {grid.flat().map((value, index) => (
          <Tile key={index} value={value} isNew={false} isMerged={false} />
        ))}
      </div>
    </div>
  );
}
