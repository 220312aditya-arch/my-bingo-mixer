import type { BingoSquareData } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  return (
    <div className="flex min-h-full flex-col px-4 pt-4 pb-6 sm:px-6">
      <div className="mx-auto w-full max-w-5xl rounded-[2rem] border border-white/10 bg-[rgba(15,10,40,0.72)] p-4 shadow-[0_30px_90px_rgba(8,4,36,0.45)] backdrop-blur-xl">
        <header className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-pink-300/70">Vaporwave Sunset</p>
            <h1 className="text-3xl font-black text-white sm:text-4xl">Bingo Mixer</h1>
          </div>
          <button
            onClick={onReset}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 transition hover:border-accent hover:bg-[rgba(255,110,230,0.10)]"
          >
            ← New Board
          </button>
        </header>

        <div className="grid gap-4 lg:grid-cols-[1fr_420px]">
          <section className="space-y-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-pink-300/70">Game instructions</p>
                <h2 className="text-xl font-semibold text-white">Find the vibe. Mark the match.</h2>
              </div>
              <div className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-pink-200">
                {hasBingo ? 'Bingo Unlocked' : '5 in a row wins' }
              </div>
            </div>

            <p className="text-sm leading-6 text-slate-300">
              Tap a square when you find someone who matches the prompt. Keep an eye on diagonals and corners—there's more than one way to win.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Tap to mark a match.</div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Center square is free — use it to complete a line.</div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Complete a row, column, diagonal, or corners.</div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">Get to bingo and keep playing for extra rounds.</div>
            </div>
          </section>

          <section className="rounded-[1.5rem] border border-white/10 bg-[rgba(255,255,255,0.04)] p-5 shadow-[0_20px_60px_rgba(15,10,40,0.25)]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-pink-300/70">Mood</p>
                <h3 className="text-2xl font-semibold text-white">Neon board ready</h3>
              </div>
              <div className="rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent">Vaporwave</div>
            </div>

            {hasBingo && (
              <div className="mt-5 rounded-[1.5rem] bg-[rgba(255,230,109,0.14)] p-4 text-sm text-amber-100 ring-1 ring-amber-200/20">
                <p className="font-semibold text-amber-100">🎉 BINGO! Great match streak.</p>
                <p className="mt-1 text-slate-200">You completed a line — keep playing to fill more cards and replay with fresh prompts.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      <div className="mt-6 flex flex-1 items-center justify-center">
        <div className="w-full max-w-5xl rounded-[2rem] border border-white/10 bg-[rgba(11,8,26,0.75)] p-5 shadow-[0_35px_110px_rgba(8,4,36,0.45)]">
          <BingoBoard board={board} winningSquareIds={winningSquareIds} onSquareClick={onSquareClick} />
        </div>
      </div>
    </div>
  );
}
