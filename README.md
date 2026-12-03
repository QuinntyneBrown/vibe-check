# Vibe Check

A five-minute talk on tips for AI-assisted coding ("vibe coding"), as a static, responsive HTML slide deck.

**Open `index.html`** in a browser — there's no build step and nothing to install.

| Keys | Action |
| --- | --- |
| `→` `Space` `PageDown` | next slide |
| `←` `PageUp` | previous slide |
| `Home` / `End` | first / last slide |
| `F` | fullscreen |

On phones and tablets, swipe left or right. The URL hash is the slide number (for example `#4`), so you can link to any slide.

## Slides

0. **Title**: Vibe Check
1. **What I've been building**: a logo wall of 24 recent GitHub projects (data in `js/projects.js`)
2. **Tip 1, Context**: ramble out loud, use voice
3. **Tip 2, Specifications**: high-level → detailed → Gherkin, ATDD, traceability
4. **Tip 3, HTML mocks**: Magic Patterns and 21st.dev
5. **Tip 4, Detailed design**: C4, class and sequence diagrams in PlantUML
6. **Tip 5, Plan & build**: `opusplan`, then thin ATDD slices
7. **Bonus**: git worktrees
8. **Recap**

## Design

The slides were designed in Magic Patterns:
https://www.magicpatterns.com/os/3DP87WNuSXVmtMvZFGqac8

The colours follow Docebo's palette: a violet-to-magenta gradient, a large white grid, aubergine and white pill buttons, and Archivo Expanded type that mixes light and heavy weights.

## Files

```
index.html       slides (one <section class="slide"> each)
css/styles.css   theme, layout, animations (respects prefers-reduced-motion; print = one slide per page)
js/deck.js       navigation: keyboard, swipe, hash, progress
js/projects.js   logo-wall data; icons are from Lucide (ISC licence)
```

To use a real project logo, replace that project's `icon` in `js/projects.js` with SVG markup, or change the renderer in `deck.js` to output an `<img>`.
