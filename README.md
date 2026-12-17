# Excalidraw dot grid

<!-- modjolt:generated start -->
<img src="images/modjolt-mark.png" alt="ModJolt" width="160">

**Official ModJolt demonstration.** Not a community mod. Not endorsed by the Excalidraw project.

| Excalidraw as it ships | With this mod |
|---|---|
| ![Excalidraw's standard grid lines behind an isometric box sketch](images/before-stock-grid-lines.png) | ![The same sketch on dot-grid paper](images/after-dot-grid.png) |

**Try it now, nothing to install:** download [`excalidraw-5-mods.html`](https://github.com/modjolt/modjolt/releases/download/most-wanted-demo-1/excalidraw-5-mods.html) (8 MB) and open it in your browser. It is Excalidraw 0.18.1 with this mod and four others, and it works offline.

Dot-grid paper instead of grid lines in [Excalidraw](https://github.com/excalidraw/excalidraw) **0.18.1**, switchable from Excalidraw's own menu.

**Asked for in** [excalidraw #6773](https://github.com/excalidraw/excalidraw/issues/6773) ([our answer](https://github.com/excalidraw/excalidraw/issues/6773#issuecomment-7650276803)).

## Install

**Runs on macOS.** Its checks need a browser, so they do not run on a Mac: ModJolt adds the mod and marks it NOT CHECKED ON THIS MAC. It also runs on Linux. Checked on Debian, in a virtual machine.

**1.** Once, in Claude Code:

```text
/plugin install modjolt --marketplace modjolt/modjolt
```

**2.** Paste:

```text
Give me Excalidraw with this exact mod: https://github.com/modjolt/excalidraw-dot-grid/tree/fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3/dot-grid and nothing else. Use ModJolt from its Claude Code plugin; if ModJolt is not installed, stop and ask me to run /plugin install modjolt --marketplace modjolt/modjolt first. Use a fresh copy of the excalidraw version the mod names. Show me what the mod changes and stop for my own approval before any third-party code runs. Then open the working app.
```

Nothing from the mod runs until you approve it in your own terminal. The link is pinned to commit `fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3`.

## What it does and does not do

A visual grid in your own local copy of Excalidraw, switched from Excalidraw's right-click menu. It doesn't change snapping or exports, and it isn't a change to excalidraw.com. The upstream proposal for the same idea is [excalidraw#9893](https://github.com/excalidraw/excalidraw/pull/9893); if Excalidraw ships it, use the built-in option.

**Create.** Ask Claude to extend this mod and keep these checks. That stays on your machine until you share it.

**Share.** A mod you publish is a community mod under your name. It is not an official ModJolt mod.

## Checks and the tested code

| | Application runtime | Check record |
|---|---|---|
| macOS | Native. Installed, built and the feature tried on a Mac, 2026-12-15, with ModJolt 0.4.0-rc.6. | Its checks need a browser and do not run on a Mac when you add the mod. See Linux. |
| Linux | The app runs on Linux. | Debian 13 virtual machine. Code: Excalidraw v0.18.1, mod tree `fe5864ca9d29f920c2625f40c44d5ecaeb20b1f3`. Evidence: `images/before-stock-grid-lines.png` in that tree. `images/after-dot-grid.png` on this page is not in that tree. Checks: `dots-drawn` and `lines-unchanged`. |

Checked with Node.js 22. Yarn via Corepack. Builds the app before its checks.

Older link: commit `4b01d47` (v0.18.0) is no longer the install reference: GHSA-39h7-pwv7-rc3x in Excalidraw 0.18.0 (fixed in 0.18.1); kept so old links resolve.

## Licence

Independent mod, not endorsed by the Excalidraw project; the code change follows Excalidraw's MIT licence; this repository's own files (checks, docs) are MIT too ([LICENSE](LICENSE)) ([UPSTREAM-LICENSE](dot-grid/UPSTREAM-LICENSE)).

Made with [ModJolt](https://github.com/modjolt/modjolt). Make the feature. Keep the change. Share the feature, not the fork.
<!-- modjolt:generated end -->
