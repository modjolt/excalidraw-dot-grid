# excalidraw/excalidraw: Dot grid for Excalidraw

_In the author's words:_ I want dot-grid paper instead of the grid lines, like a bullet journal: a "dots" option for the grid (excalidraw issue #6773)

## Get this feature

_No link to this mod has been added yet, so there is no request to paste. Its author adds one when they publish it (`modjolt export dot-grid --url <its GitHub address, pinned to a commit>`)._

## What changes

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

## Compatibility and verification

| Field | Value |
|---|---|
| Upstream source | https://github.com/excalidraw/excalidraw.git |
| Base / mod version | v0.18.1 (`a2ec2889babf`) / mod `eb3136fa4e8f` |
| Last tested | VERIFIED on v0.18.1 · darwin-arm64 · Node 22.22.1 · 2026-12-11 |
| Behavioral checks | `dots-drawn` (fail without the mod, pass with it); guards: `lines-unchanged` (must not change) |
| Application regression coverage | not run by the author (your agent can run excalidraw/excalidraw's own tests: `modjolt test`) |
| Runtime | `modjolt use --link` gives you a command that runs the last verified copy |
| Permissions and trust | Someone else's code. Nothing of it runs before your own approval. Its checks, dependency install and build then run in the macOS sandbox: your home folder, other projects and drives closed, writes only inside the app copy, no network (the dependency download alone reaches package registries, with no install scripts). The app then runs with your own rights |
| Dependencies | none |

Author-reported evidence; your agent runs every check again on your copy before the mod is used. A passing check proves the behaviour it tests, not that the code is safe or bug-free. This is not a security certification.

## Make it yours

```text
Extend this mod with my idea: <your idea>. Keep dot-grid as a pinned parent, verify my new behavior independently and prepare my extension for sharing without publishing it yet.
```

## Update or remove

Ask your agent to update excalidraw/excalidraw or remove this mod. An update carries the mod to the new release and checks it again; if it cannot be made green, your copy stays as it was. `modjolt undo` goes back one step. This covers the app's code only; data the app stored while the mod ran stays.

## Credits and license

- Upstream: [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw.git), MIT; its notice: [UPSTREAM-LICENSE](UPSTREAM-LICENSE). The code change is a modification of excalidraw/excalidraw and is shared under its licence.
- This mod: Frankie
- Independent mod, not endorsed by the excalidraw/excalidraw project. Made with ModJolt (this line may be removed; licence notices stay).
