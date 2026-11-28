# Tetris (React)

A playable Tetris game built with React and Vite.

**Play it:** https://YOUR-USERNAME.github.io/tetris-react/

## Features
- All 7 pieces with a shuffled 7-bag
- Rotation with wall kicks, ghost piece, next-piece preview
- Line clearing, scoring, and levels with increasing speed
- Keyboard and on-screen touch controls

## Controls
← → move, ↑ rotate, ↓ soft drop, Space hard drop, P pause

## Run locally
npm install
npm run dev

## Structure
- `src/game/` pure game logic and the reducer
- `src/hooks/useTetris.js` timer and keyboard handling
- `src/components/` Board, SidePanel, Controls
