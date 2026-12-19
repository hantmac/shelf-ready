# Looping header and search videos

Header and search results videos autoplay, muted, and repeat. A good one is slow, calm and loops with no visible jump.

## Make the loop exact

Drive everything from time `t` in `[0, T)` and make every motion periodic in `T`:

- Scrolling scenery: make the scenery periodic over its width `P` and move it `P` per loop (speed `P / T`). Parallax layers use a period that divides the movement exactly (half speed → period `P / 2`).
- Walking cycles, twinkles, pulses: use `sin(2π · k · t / T)` with whole-number `k`.
- Render frames `0 … T·fps − 1`. Frame `T·fps` would equal frame 0, so leave it out.
- Check: the last frame should be one step before the first, not identical to it.

No randomness at render time. Seed any random layout once, before the first frame.

## Pace

- 10–15 s is enough; Apple allows 5–30 s.
- One idea moving slowly. No cuts, no flashing, nothing that moves faster than a person walking across the frame in a few seconds.
- Text stays still and readable for the whole loop. Don't animate headlines in and out; the loop restarts mid-read.
- The first frame doubles as the poster frame. Make it work as a still.

## Keep it in the safe area

Place the subject and all text inside the art safe area from specs.md. Use the outside for sky, ground and texture that can be cropped.

## Render

1. Write the scene as an HTML page with `window.render(t)` that draws one frame (canvas is easiest).
2. `node scripts/render-frames.mjs 'scene.html?mode=header' 3840 1646 12 30 /tmp/frames`
3. Encode:

```bash
ffmpeg -framerate 30 -i /tmp/frames/f%04d.png -c:v libx264 -profile:v high \
  -pix_fmt yuv420p -crf 14 -preset slow -movflags +faststart header-3840x1646.mp4
```

4. Check: `ffprobe` shows the right size, 30 fps and duration; watch the loop at least three times through.
