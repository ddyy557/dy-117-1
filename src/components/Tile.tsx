import { CellValue } from '@/utils/gameLogic';

const tileColors: Record<number, { bg: string; text: string }> = {
  2: { bg: 'bg-[#eee4da]', text: 'text-[#776e65]' },
  4: { bg: 'bg-[#ede0c8]', text: 'text-[#776e65]' },
  8: { bg: 'bg-[#f2b179]', text: 'text-[#f9f6f2]' },
  16: { bg: 'bg-[#f59563]', text: 'text-[#f9f6f2]' },
  32: { bg: 'bg-[#f67c5f]', text: 'text-[#f9f6f2]' },
  64: { bg: 'bg-[#f65e3b]', text: 'text-[#f9f6f2]' },
  128: { bg: 'bg-[#edcf72]', text: 'text-[#f9f6f2]' },
  256: { bg: 'bg-[#edcc61]', text: 'text-[#f9f6f2]' },
  512: { bg: 'bg-[#edc850]', text: 'text-[#f9f6f2]' },
  1024: { bg: 'bg-[#edc53f]', text: 'text-[#f9f6f2]' },
  2048: { bg: 'bg-[#edc22e]', text: 'text-[#f9f6f2]' },
};

interface TileProps {
  value: CellValue;
  isNew?: boolean;
  isMerged?: boolean;
}

export default function Tile({ value, isNew, isMerged }: TileProps) {
  if (value === 0) return <div className="aspect-square rounded-xl bg-[#1e1e3a]/40" />;

  const colors = tileColors[value] || { bg: 'bg-[#3c3a32]', text: 'text-[#f9f6f2]' };
  const isGold = value === 2048;
  const fontSize = value >= 1024 ? 'text-xl sm:text-2xl' : value >= 128 ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl';

  let animationClass = '';
  if (isNew) animationClass = 'animate-tile-appear';
  if (isMerged) animationClass = 'animate-tile-merge';

  return (
    <div
      className={`
        aspect-square rounded-xl flex items-center justify-center
        font-black ${fontSize} ${colors.bg} ${colors.text}
        shadow-lg transition-all duration-100
        ${isGold ? 'gold-tile' : ''}
        ${animationClass}
      `}
    >
      {value}
    </div>
  );
}
