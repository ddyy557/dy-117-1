import { useKeyboard, useTouchSwipe } from '@/hooks/useKeyboard';
import { useGameStore } from '@/store/gameStore';
import GameBoard from '@/components/GameBoard';
import ScorePanel from '@/components/ScorePanel';
import GameOverOverlay from '@/components/GameOverOverlay';
import Controls from '@/components/Controls';

export default function Home() {
  useKeyboard();
  useTouchSwipe();
  const status = useGameStore(s => s.status);

  return (
    <div className="min-h-screen bg-[#0f0f23] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-amber-900/20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center w-full max-w-lg">
        <h1 className="text-5xl sm:text-6xl font-black mb-6 bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 bg-clip-text text-transparent tracking-tight">
          2048
        </h1>
        <ScorePanel />
        <div className="relative">
          <GameBoard />
          {status !== 'playing' && <GameOverOverlay />}
        </div>
        <Controls />
      </div>
    </div>
  );
}
