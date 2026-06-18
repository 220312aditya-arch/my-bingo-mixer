interface StartScreenProps {
  onStart: () => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="relative min-h-full overflow-hidden px-6 py-12 sm:px-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,_rgba(255,110,230,0.24),_transparent_35%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.20),_transparent_30%)]" />

      <div className="relative mx-auto flex max-w-2xl flex-col gap-8 rounded-[2rem] border border-white/10 bg-[rgba(15,10,40,0.70)] p-8 shadow-[0_30px_90px_rgba(8,4,36,0.45)] backdrop-blur-xl">
        <div className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-pink-300/70">Vaporwave Sunset</p>
          <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl">Bingo Mixer</h1>
          <p className="mx-auto max-w-xl text-base leading-8 text-slate-300">
            Meet new people, catch the vibe, and score a bingo with playful conversation prompts.
          </p>
        </div>

        <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(16,11,52,0.25)]">
          <h2 className="text-xl font-semibold text-white mb-4">How to play</h2>
          <ul className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">Find someone who matches the question.</li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">Tap the square to mark it.</li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">Complete a row, column, or diagonal to win.</li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-4">Celebrate with neon confetti and keep playing for more lines.</li>
          </ul>
        </div>

        <button
          onClick={onStart}
          className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-lg font-semibold text-slate-950 shadow-[0_18px_40px_rgba(255,110,230,0.35)] transition duration-200 hover:bg-accent-light"
        >
          Start the Mixer
        </button>
      </div>
    </div>
  );
}
