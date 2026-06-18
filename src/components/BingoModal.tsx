interface BingoModalProps {
  onDismiss: () => void;
}

export function BingoModal({ onDismiss }: BingoModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-[2rem] border border-white/10 bg-[rgba(15,10,40,0.92)] p-6 text-center shadow-[0_40px_120px_rgba(8,4,36,0.55)]">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-light text-5xl shadow-[0_15px_40px_rgba(255,110,230,0.30)]">
          🎉
        </div>
        <h2 className="text-4xl font-extrabold text-white mb-2">BINGO!</h2>
        <p className="mx-auto max-w-sm text-sm leading-6 text-slate-300 mb-6">
          You completed a winning line. Keep the energy going and see how fast you can fill more cards.
        </p>
        <button
          onClick={onDismiss}
          className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-accent to-accent-light px-6 py-3 text-sm font-semibold text-slate-950 transition duration-200 hover:scale-[1.01]"
        >
          Keep Playing
        </button>
      </div>
    </div>
  );
}
