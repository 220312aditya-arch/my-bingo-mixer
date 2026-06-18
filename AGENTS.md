---
description: AI coding agent guidelines for Bingo Mixer development
---

# Bingo Mixer - AI Agent Guidelines

This document helps AI coding agents understand the Bingo Mixer codebase and be immediately productive.

## 🚀 Quick Start

**Commands to know:**
```bash
npm run dev       # Start dev server (Vite @ http://localhost:5173)
npm run build     # Production build
npm run lint      # Run ESLint (no config file, uses eslint.config.js)
npm test          # Run Vitest unit tests (all in src/**/*.test.ts)
```

**Dev environment:**
- Node.js 22+
- TypeScript 5.9 (strict mode)
- React 19 with hooks
- Tailwind CSS v4 (CSS-first with @theme directive)
- Hot module replacement enabled

---

## 📁 Project Structure

```
src/
├── App.tsx                    # Root component, routes gameState
├── main.tsx                   # React entry point
├── index.css                  # Tailwind imports (@import "tailwindcss")
├── components/
│   ├── StartScreen.tsx        # Initial game screen / setup
│   ├── GameScreen.tsx         # Main game board container
│   ├── BingoBoard.tsx         # 5x5 grid renderer
│   ├── BingoSquare.tsx        # Individual clickable square
│   └── BingoModal.tsx         # Bingo victory modal
├── hooks/
│   └── useBingoGame.ts        # State management + localStorage sync
├── utils/
│   ├── bingoLogic.ts          # Core game algorithms (no side effects)
│   └── bingoLogic.test.ts     # 41 tests covering game logic
├── data/
│   └── questions.ts           # Question bank (24 questions + FREE_SPACE)
└── types/
    └── index.ts               # TypeScript domain types (BingoSquareData, GameState, etc.)
```

---

## 🎮 Core Architecture

### State Management Pattern
- **Hook-based**: `useBingoGame()` returns game state + actions
- **localStorage sync**: Game state persists via `STORAGE_KEY: 'bingo-game-state'`
- **Validation**: Stored data validated before restore to prevent corruption
- **GameState type**: `'start' | 'playing' | 'bingo'`

### Game Logic Separation
- **bingoLogic.ts**: Pure functions (no React, no side effects)
  - `generateBoard()` - Creates 5×5 grid with shuffled questions, FREE_SPACE at center
  - `toggleSquare(board, squareId)` - Mark/unmark square
  - `checkBingo(board)` - Check for winning patterns (5 rows, 5 cols, 2 diagonals, 4 corners)
  - `getWinningSquareIds(winningLine)` - Map line to square IDs for highlighting
- **useBingoGame.ts**: React hook wrapping logic + persistence

### Component Hierarchy
```
App
├── StartScreen (gameState === 'start')
└── GameScreen (gameState === 'playing' | 'bingo')
    ├── BingoBoard
    │   └── BingoSquare[] (25 squares in 5×5 grid)
    └── BingoModal (when gameState === 'bingo')
```

---

## 🎯 Game Domain Specifics

**Board Layout:**
- 5×5 grid (25 squares, indices 0-24)
- Center square (index 12) = FREE_SPACE (auto-marked, always true)
- 24 questions randomly selected from `questions` array

**Winning Conditions:**
1. Any full row (5 adjacent horizontal)
2. Any full column (5 adjacent vertical)
3. Diagonal (top-left to bottom-right, indices 0-4-8-12-16-20)
4. Anti-diagonal (top-right to bottom-left, indices 4-8-12-16-20)
5. All 4 corners (indices 0, 4, 20, 24)

**Game Flow:**
1. `start` → Player sees StartScreen
2. `playing` → Player clicks squares to mark matches
3. `bingo` → Winning condition triggered → Modal shows → Can reset

---

## 🎨 Styling & Tailwind CSS v4

**Configuration:**
- No `tailwind.config.js` — uses CSS-first `@theme` directive
- See [tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md) before adding styles
- All styles in `src/index.css` with `@import "tailwindcss"`

**Key patterns:**
```css
@theme {
  --color-brand: oklch(...);  /* Available as bg-brand, text-brand, etc. */
  --font-display: "Inter";     /* Available as font-display */
}

/* Multi-theme support via CSS variables */
@theme inline {
  --color-primary: var(--primary);  /* Resolves at runtime */
}
:root { --primary: #3b82f6; }
```

**When styling:** Use native opacity syntax (`bg-black/50`), logical properties, and cascade layers. Check instructions file for v4-specific features.

---

## ✅ Testing

**Framework:** Vitest 4.0 with jsdom

**Test file location:** `src/**/*.test.ts` (e.g., `src/utils/bingoLogic.test.ts`)

**Setup:** `src/test/setup.ts` provides globals (describe, it, expect, etc.)

**Current coverage:** 41 tests in bingoLogic.test.ts covering:
- Board generation (shuffling, FREE_SPACE placement)
- Square toggling
- Bingo detection (all winning patterns)
- Edge cases (invalid input, state validation)

**Run tests:**
```bash
npm test              # Run once
npm test -- --watch  # Watch mode (in dev, not default)
```

---

## 📝 Development Conventions

### TypeScript
- **Strict mode enabled** (tsconfig.json)
- **Type everything**: No `any`, use explicit types
- **Domain types**: See `src/types/index.ts` for `BingoSquareData`, `BingoLine`, `GameState`
- **Export types explicitly**: Use `export type { ... }`

### Component Naming
- PascalCase for components: `StartScreen.tsx`, `BingoBoard.tsx`
- Export as named export: `export function Component() { ... }`
- Props interface optional if simple (use inline types for brevity)

### File Organization
- Utilities: No side effects, export as named functions
- Hooks: React-specific logic, manage state/lifecycle
- Components: Presentation + interaction, use hooks for state
- Types: Central location in `types/index.ts`

### ESLint Config
- **eslint.config.js** (flat config format)
- Includes: TypeScript rules, React Hooks rules, React Refresh
- **No custom overrides** — uses recommended configs
- Run `npm run lint` to check, `npm run lint -- --fix` to auto-fix

---

## 🔗 Workshops & Documentation

Explore the structured learning path in the `workshop/` folder:

| Part | File | Focus |
|------|------|-------|
| **00** | [00-overview.md](workshop/00-overview.md) | What you'll learn, prerequisites |
| **01** | [01-setup.md](workshop/01-setup.md) | Setup & context engineering |
| **02** | [02-design.md](workshop/02-design.md) | Design-first UI redesign |
| **03** | [03-quiz-master.md](workshop/03-quiz-master.md) | Custom quiz themes |
| **04** | [04-multi-agent.md](workshop/04-multi-agent.md) | Multi-agent development |

→ Start with [workshop/GUIDE.md](workshop/GUIDE.md) for the full narrative.

---

## 🐛 Debugging Tips

**Hot Reload Not Working?**
- Vite should auto-refresh on file save
- Check dev server is running: `npm run dev`
- Browser console for React errors (React 19 has better error messages)

**TypeScript Errors?**
- Run `tsc -b` to get full diagnostic output
- Check `tsconfig.json` (strict mode is on)
- Verify imports use correct paths (no `@` aliases configured)

**Tests Failing?**
- Tests use jsdom (not browser)
- Check setup.ts for globals configuration
- Each test file should import from `vitest` explicitly if needed

**localStorage Conflicts?**
- Game state stored under key `'bingo-game-state'` (version 1)
- Browser DevTools → Application → LocalStorage to inspect
- Clear to reset: `localStorage.removeItem('bingo-game-state')`

---

## 🔄 GitHub Pages Deployment

- Configured in `vite.config.ts`
- Base path auto-detected from `VITE_REPO_NAME` env (GitHub Actions)
- Builds to `dist/` — deployed on push to `main` branch
- See [package.json](package.json#L8) for `build` command

---

## 📖 Learn More

- **React 19 Docs**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org/docs
- **Tailwind CSS v4**: https://tailwindcss.com/docs/v4-migration-guide
- **Vite**: https://vitejs.dev/guide
- **Vitest**: https://vitest.dev

---

**Last updated:** 2026-06-18 | AI-friendly format for rapid onboarding
