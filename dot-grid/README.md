# I want dot-grid paper instead of the grid lines, like a bullet journal: a…

A mod for [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw.git): a change to the real app, kept with the checks that prove it works.

## What it does

_In the author's words:_

> I want dot-grid paper instead of the grid lines, like a bullet journal: a "dots" option for the grid (excalidraw issue #6773)

## Get it

Paste this into your AI coding agent (for example Claude Code), in any folder:

```text
Install ModJolt from https://github.com/apex-engine-dev/modjolt-rc/releases/tag/v0.3.0-rc.11 (a pinned release; check its SHA-256), then add the mod at https://github.com/apex-engine-dev/frankie-excalidraw-mods-test/tree/3d1b7871e9ceceafb85b00e8d68b36185dd8cf0a/dot-grid to excalidraw/excalidraw v0.18.0 and start the customised app for me. Show me what the mod touches before it runs.
```

Your agent fetches the app at the version below, shows what the mod changes, runs every check in isolation and starts your customised copy. Nothing else on your machine is changed.

Without an agent: `apex get excalidraw/excalidraw v0.18.0`, then inside the folder it prints: `apex import https://github.com/apex-engine-dev/frankie-excalidraw-mods-test/tree/3d1b7871e9ceceafb85b00e8d68b36185dd8cf0a/dot-grid`.

## Evidence

- VERIFIED on excalidraw/excalidraw v0.18.0 (`817d8c553c33`), darwin-arm64, Node 22.22.1, 2026-12-10: reported by the author.
- Behaviour checks, each failing without the mod and passing with it: `dots-drawn`
- Guard checks (behaviour that must not change): `lines-unchanged`
- Your copy runs every check again before the mod is used. A passing check proves the behaviour it tests, not that the code is safe or bug-free.

## What it changes

- `packages/excalidraw/actions/actionToggleGridType.tsx`
- `packages/excalidraw/actions/index.ts`
- `packages/excalidraw/actions/types.ts`
- `packages/excalidraw/appState.ts`
- `packages/excalidraw/components/App.tsx`
- `packages/excalidraw/components/CommandPalette/CommandPalette.tsx`
- `packages/excalidraw/components/canvases/StaticCanvas.tsx`
- `packages/excalidraw/data/restore.ts`
- `packages/excalidraw/locales/en.json`
- `packages/excalidraw/renderer/staticScene.ts`
- `packages/excalidraw/types.ts`

## Remove it

Ask your agent to remove the mod, or run `apex remove dot-grid` in the app's folder. `apex undo` goes back one step. This changes the app's code only; data the app stored while the mod ran stays.

## Build on it

Ask your agent for your own idea "on top of the dot-grid mod". Your change becomes its own mod with its own checks, crediting this one; this one stays as it is.

## Licence

The code change modifies excalidraw/excalidraw, which is licensed MIT; sharing it is subject to that licence (its text: [UPSTREAM-LICENSE](UPSTREAM-LICENSE)). 

---
Made with ModJolt, Vibe Modding. _Don't rebuild it. Make it yours._ (This line may be removed.)
