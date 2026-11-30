---
name: keshari-reel-graphics
description: Edit, re-time, re-brand and re-render the Remotion overlay graphics (animated logo build, project tag, callouts, subsidy counter, contact end card) for Keshari Eco Solar & Architect site/installation reels, and composite them onto the client's footage into one shareable MP4. Use this skill whenever the user wants to change text, phone numbers, timings, colours or logo animation in the reel graphics, add graphics to a NEW site video, re-render or export the reel (preview, transparent WebM/ProRes, or final MP4), or says things like "edit the reel", "change the overlay text", "new site video", "add logo animation to this clip", "render for client", even if they never mention Remotion.
---

# Keshari reel graphics (Remotion)

Overlay-only motion graphics for vertical (1080×1840, 30fps) site reels of **KESHARI ECO SOLAR & ARCHITECT**. The graphics are rendered on a transparent layer and then laid over the client's footage with ffmpeg, so the footage itself is never re-edited — only re-encoded once at the end.

Project lives in the repo at `reel-graphics/` (branch `claude/keen-gauss-m5q7bs` of `Sumntpathak/keshari-content-studio`). If it isn't on disk, clone/attach the repo first, then `cd reel-graphics && npm install`.

## Files you will edit

| File | What lives there |
|---|---|
| `src/theme.ts` | Brand colours, **all contact info** (`INFO`), reel size/FPS and `DURATION` in frames |
| `src/Graphics.tsx` | Every scene + the master timeline at the bottom (`ReelGraphics`) |
| `src/Logo.tsx` | Vector rebuild of the logo and its build-up animation (`f` = frame) |
| `src/fonts.ts` | Loads full Noto Sans Devanagari / Khand / Montserrat from `public/` |
| `public/` | `klogo.png`, `wlogo.png`, `founder.jpg`, font files |

Change phone numbers, name, tagline or partner line **only in `theme.ts`** — the end card reads them from there.

## Workflow for a request

1. **Existing reel, text/colour/timing tweak** → edit, then render a still of the affected frame (below) before doing a full render. Show the still if the change is visual.
2. **New footage** → run `scripts/analyze_footage.sh <video>` first. It prints duration/fps/size, scene-cut times and brightness, and saves a contact sheet. Open the sheet and decide scenes by what is *in* the frame (empty sky = good place for big text; busy panels = use small callouts). Then update the `Sequence from=…` frames in `ReelGraphics` (seconds × 30), set `DURATION` in `theme.ts` (and the logo/end-card Sequence lengths), and rewrite scene copy for the new site.
3. **Render + deliver** → `scripts/render_final.sh <footage.mov> <output.mp4>`; it renders the preview, the transparent WebM and the composited H.264 file with the footage's original audio.

## Rules learned the hard way

- **Check frames, not just code.** Render stills (`npx remotion still KeshariReelPreview out/s.png --frame=N --scale=0.4 --browser-executable=/opt/pw-browsers/chromium_headless_shell`) and look at them over the actual footage cut-frame. Text over busy panels, or over bright sky in white, was unreadable — use solid navy/amber bands behind text on busy footage.
- **Browser:** in this sandbox pass `--browser-executable=/opt/pw-browsers/chromium_headless_shell`; do not let Remotion download one.
- **`tsconfig.json` must exist** in `reel-graphics/` or the CLI refuses to start.
- **Fonts:** always the full Fontsource files in `public/`. The fonts embedded in `index.html` are subsetted and drop new Hindi glyphs.
- **Logo:** the supplied PNG is 600×420 with a baked white background — soft and unscalable. Use `<KeshariLogo>` (vector). If the logo artwork changes, adjust `Logo.tsx`; don't swap in the PNG for big sizes.
- **Hindi text:** line-height ≥ 1.2 for Devanagari headlines and ≥ 1.4 for body, or the matras clip. Keep generic claims generic (don't state panel brand, kW size or savings figures that aren't known); subsidy numbers (₹30,000 / ₹60,000 / ₹78,000 for 1 / 2 / 3 kW+) are the PM Surya Ghar scheme rates and carry a "rates may change" caveat in client copy.
- **Client names** read off signboards (e.g. the hospital) must be flagged to the user to confirm before posting.
- **Slow renders:** ProRes 4444 is ~370 MB and takes minutes — run it with `run_in_background` and never commit `.mov` files (already in `.gitignore`).
- **Compositing:** the alpha WebM must be decoded with the VP9 decoder or the alpha is lost: `ffmpeg -i footage -c:v libvpx-vp9 -i graphics.webm …` (decoder flag goes *before* the second `-i`). `render_final.sh` already does this.

## Compositions

- `KeshariReelGraphics` — transparent overlay (deliverable layer).
- `KeshariReelPreview` — same graphics on a checkerboard, for showing "graphics only".

Current scene map (frames @30fps): 0–542 logo build → corner bug; 48–126 project tag; 140–174 "छत पर अपना बिजलीघर"; 174–214 flash words; 210–312 two callouts; 318–429 sunset line; 432–540 subsidy counter; 540–627 end card.

## Delivering

Send the final MP4 with the file tool, commit it on the working branch, and tell the user what to verify (client/site names, system size, contact numbers). Keep the summary short and in the user's language (Hindi/Hinglish).
