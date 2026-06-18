---
description: High-level design and architecture guidance for building the Bingo Mixer UI.
---

# Bingo Mixer Design Guide

## Visual Direction
- Use a cohesive theme across the app: color, typography, spacing, and motion should all support the same mood.
- Keep the UI approachable and playful, while still feeling polished and intentional.
- Prioritize readability for the board text; prompts should never feel crowded.
- Use one dominant accent color, a complementary secondary accent, and soft neutral surfaces.

## Architecture & Component Structure
- Keep components small and focused. Each screen should compose a few presentational pieces.
- `src/components/StartScreen.tsx` should own the entry experience.
- `src/components/GameScreen.tsx` should own layout, instructions, and board placement.
- `src/components/BingoBoard.tsx`, `src/components/BingoSquare.tsx`, and `src/components/BingoModal.tsx` should remain purely presentational.
- Avoid game logic inside UI components; keep it in `src/hooks/useBingoGame.ts` and `src/utils/bingoLogic.ts`.

## Tailwind v4 Practices
- Define theme tokens in `src/index.css` using `@theme`.
- Prefer utility classes over custom CSS when possible.
- Use CSS variables for any repeatable design values not covered by Tailwind utilities.
- Favor `bg-[rgba(...)]`, `text-[color]`, and custom gradients for unique styling.

## Interaction and Feedback
- Provide clear affordances for interactive board squares.
- Highlight marked squares and the winning line with distinct visual feedback.
- Use micro-interactions for button hover states, board focus, and modal appearance.
- Keep game flow obvious: start -> play -> bingo -> reset.

## Dependency Guidance
- Only add dependencies if they materially improve design or UX.
- Prefer built-in Tailwind utilities and CSS-first solutions over new libraries.
- Keep the project lightweight for fast builds and easy maintenance.
