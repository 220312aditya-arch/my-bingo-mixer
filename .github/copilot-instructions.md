---
description: GitHub Copilot guidelines for Bingo Mixer development
---

# Copilot Instructions - Bingo Mixer

🚀 **MANDATORY DEVELOPMENT CHECKLIST** (before PR):
- [ ] `npm run lint` — No ESLint issues
- [ ] `npm run build` — Production build succeeds
- [ ] `npm test` — All tests pass

Quick reference for working with GitHub Copilot on this project. Start with [AGENTS.md](../AGENTS.md) for comprehensive codebase documentation.

## Common Tasks

### Add a New Question
Add string to `src/data/questions.ts` array (< 20 chars, board picks 24 randomly).

### Modify Game Logic
Edit `src/utils/bingoLogic.ts`. Rules: (1) Keep pure—no React, no side effects; (2) Write tests first in `bingoLogic.test.ts`; (3) Add JSDoc for algorithms; (4) Test all patterns (rows, cols, diagonals, 4 corners).

### Style Changes
Edit `src/index.css` (Tailwind v4). Before editing: (1) Read [tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md); (2) Use `@theme` for custom tokens; (3) Prefer utilities over custom CSS.

### Add a Component Feature
Pattern: Component (UI) + Hook (state) + Utility (logic). Create in `src/components/`, use `useBingoGame()` for state, add tests for pure functions, keep rendering focused.

### Run & Test
```bash
npm run dev      # Start dev server, see changes instantly
npm test         # Run tests, see coverage gaps
npm run build    # Check production build works
npm run lint     # Ensure code quality
```

---

## Code Quality Checklist

Before creating a PR:

- [ ] **TypeScript** — No `any`, all types explicit
- [ ] **Tests** — New logic has corresponding tests
- [ ] **Naming** — PascalCase for files/components, camelCase for functions
- [ ] **Styling** — Uses Tailwind utilities (not custom CSS unless justified)
- [ ] **Game logic** — No React imports in `src/utils/` files
- [ ] **Accessibility** — Labels, keyboard support for interactive elements

---

## Design-First Development

This project follows design-first principles. When adding UI:

1. **Sketch the idea first** (describe the component in plain English)
2. **Let AI generate variants** (responsive, dark mode, animations)
3. **Review in browser** (hot reload means instant feedback)
4. **Refine iteratively** (ask for color tweaks, layout fixes, etc.)

See [workshop/02-design.md](../workshop/02-design.md) for detailed design workflow.

---

## Game Domain Quick Reference

| Concept | Details |
|---------|---------|
| **Board** | 5×5 grid (25 squares) |
| **Center** | Always FREE_SPACE (auto-marked) |
| **Questions** | 24 random from pool of 24+ questions |
| **Win Condition** | Any 5-in-a-row (row/col/diagonal/corners) |
| **State Machine** | `'start'` → `'playing'` → `'bingo'` |
| **Persistence** | localStorage key: `'bingo-game-state'` |

---

## Useful Commands in Chat

### Ask for explanation
> "Explain how the bingo win detection works in `checkBingo()`"

### Request a feature
> "Add a score tracker component that shows how many squares are marked"

### Ask for tests
> "Write tests for the new `calculateScore()` function"

### Get help debugging
> "Why does the board reset when I refresh the page? Check localStorage logic"

### Request refactoring
> "The `StartScreen` component is getting complex. Can you extract the form into a separate component?"

---

## Resources

- **Main docs:** [AGENTS.md](../AGENTS.md)
- **Tailwind v4:** [.github/instructions/tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md)
- **Workshop:** [workshop/GUIDE.md](../workshop/GUIDE.md)
- **Contributing:** [CONTRIBUTING.md](../CONTRIBUTING.md)

---

**Tip:** When stuck, run `npm run lint` and check browser console first. Most issues surface there immediately due to hot reload!
