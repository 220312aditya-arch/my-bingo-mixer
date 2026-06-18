import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'relative flex h-full min-h-[80px] items-center justify-center rounded-[1.5rem] border text-center text-sm leading-tight transition duration-200 ease-out select-none p-3';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'border-amber-300/80 bg-[linear-gradient(135deg,rgba(255,230,109,0.26),rgba(255,238,180,0.10))] text-amber-950 shadow-[0_20px_40px_rgba(255,206,108,0.20)]'
      : 'border-marked-border bg-marked text-white shadow-[0_12px_30px_rgba(140,92,246,0.22)]'
    : 'border-white/10 bg-[rgba(255,255,255,0.06)] text-slate-100 hover:border-accent hover:bg-[rgba(255,110,230,0.12)]';

  const freeSpaceClasses = square.isFreeSpace
    ? 'bg-[rgba(255,255,255,0.14)] border-accent-light text-white font-semibold tracking-[0.04em] uppercase'
    : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="break-words hyphens-auto">{square.text}</span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-pink-700">
          ✓
        </span>
      )}
    </button>
  );
}
