import { RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';

export default function Controls() {
  const restart = useGameStore(s => s.restart);

  return (
    <div className="flex flex-col items-center gap-4 mt-4">
      <button
        onClick={restart}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-white/80 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all duration-200 active:scale-95"
      >
        <RotateCcw className="w-4 h-4" />
        重新开始
      </button>
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <div className="flex gap-1">
          <kbd className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/5 border border-white/10 text-xs">
            <ArrowUp className="w-3.5 h-3.5" />
          </kbd>
          <kbd className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/5 border border-white/10 text-xs">
            <ArrowDown className="w-3.5 h-3.5" />
          </kbd>
          <kbd className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/5 border border-white/10 text-xs">
            <ArrowLeft className="w-3.5 h-3.5" />
          </kbd>
          <kbd className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-white/5 border border-white/10 text-xs">
            <ArrowRight className="w-3.5 h-3.5" />
          </kbd>
        </div>
        <span>方向键控制移动</span>
      </div>
    </div>
  );
}
