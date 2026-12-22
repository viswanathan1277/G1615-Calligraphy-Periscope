# G1615 — Calligraphy Periscope

A two-level, browser-native 2D stealth and optical-alignment simulation set in scroll parchment studios.

## Run locally
No dependencies or build step. Run `python3 -m http.server 8000` from the repository root, then open http://localhost:8000.

## Controls
- Left / Right or A / D: move along the scroll.
- Q / E or Up / Down: rotate the ink-stroke prism stalk.
- Click or drag near the periscope pivot: aim the stalk.
- Space: spot the next safe corridor when aligned.
- Shift: high-speed dash (drains both battery cells).
- R: instantly restart the current level.

## Levels
**01 — The Quiet Atelier:** learn the periscope, read sentry patrols, align and spot each safe corridor. No moving ink spills.
**02 — The Blotted Archive:** three sentry checkpoints, moving ink blots, a longer route and tighter battery management.

A corridor must be spotted while the prism stalk is within its alignment tolerance. Crossing an unspotted checkpoint is blocked. Sentry contact and ink spill contact end the run. Dash drains both cells; both recharge while walking or standing.

## Technology
HTML5 Canvas, vanilla JavaScript ES modules, responsive CSS, optional synthesized Web Audio, and local score persistence. No runtime dependencies.