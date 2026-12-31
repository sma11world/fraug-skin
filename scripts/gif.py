"""Turn a GIF into a fraug GIF, one picture per frame, with the fraug tool's meme flow.

Run with the tool's own Python, from the tool's folder:
  .venv/bin/python <skill>/scripts/gif.py plan  IN.gif [--max 8]      free: frames, price, contact sheet
  .venv/bin/python <skill>/scripts/gif.py first IN.gif [3] --note "..."  1 paid picture: sets the look, from frame 3 (or 0)
  .venv/bin/python <skill>/scripts/gif.py rest  IN.gif                the other frames, all copying that look
  .venv/bin/python <skill>/scripts/gif.py redo  IN.gif 4 5 --note "..."  1 paid picture each: these frames again
  .venv/bin/python <skill>/scripts/gif.py faces IN.gif 35 0 65 40      free: every face up close (left top right bottom, in percent)
  .venv/bin/python <skill>/scripts/gif.py join  IN.gif [--size 480]      free: puts the GIF together again
The tool's monthly cap and ledger count every picture. Work is kept in the tool's library/gifs/.
"""
import argparse, json, re, shutil, sys
from concurrent.futures import ThreadPoolExecutor
from dataclasses import replace
from datetime import date
from pathlib import Path

from PIL import Image, ImageChops, ImageStat

from fraug.engine import Job
from fraug.surfaces.studio import Studio

SMALL = 6

# Sent for every frame after the first. Image 3 is a close-up, because in a wide shot his face is too small to copy.
FRAME = """Image 1 is one frame of a short animation. Image 2 is a finished frame of the same animation, remade with a fraug: a small handmade clay frog character. Image 3 is a close-up of his real face. Remake image 1 so it belongs right next to image 2.
FROM IMAGE 1 take only: the pose, arms, hands, tilt, position in the frame, how much of him is covered, and whatever is happening around him. If the background is the same place as in image 2, copy it from image 2 without changes. If image 1 shows something else, such as a flash, an explosion or another place, show that, in the style and colors of image 1.
HIS FACE never changes, whatever the figure in image 1 does with its face. Copy its shape from images 2 and 3: a wide flat head, wider than his neck and as big compared to his body as in image 2; a thick rolled upper lip that sticks out; one long, almost straight closed mouth line across the whole width of the face, not a frown, not narrow, not a smile; two big lumpy white ball eyes on top of the head, fully visible, with small rough black pupils. No nose, eyebrows, teeth or human features. If arms or hands are in front of the face in image 1, they are in front of his face here too: the pose always wins. Nothing else covers his face or eyes. Hair or a hat, only if asked for below, sits behind the eyes.
HIS BODY AND CLOTHES are exactly those of image 2, down to the feet: the same pieces, colors and trim. What he wears on his feet, or bare feet, is as in image 2, never as in image 1. Any hand that shows has exactly 3 fingers and 1 thumb.
Same clay texture, same green, same lighting on him as in image 2. One finished picture, no borders, no added text.
{refs}"""


def read(path):
    try: im = Image.open(path)
    except OSError: sys.exit(f"{path} isn't a picture file. A saved web page can also end in .gif: download the GIF itself.")
    frames, ms = [], []
    for i in range(getattr(im, "n_frames", 1)): im.seek(i); frames.append(im.convert("RGB")); ms.append(im.info.get("duration") or 100)
    if len(frames) < 2: sys.exit("This has only one frame. Use fraugify_meme for a still picture.")
    return frames, ms


def thin(frames, ms, most):
    """At most `most` frames, evenly spread. Each is held longer, so the GIF lasts as long as before."""
    n = len(frames)
    if not most or n <= most: return frames, ms
    at = [i * n // most for i in range(most)] + [n]
    return [frames[i] for i in at[:-1]], [sum(ms[a:b]) for a, b in zip(at, at[1:])]


def merge(frames, ms):
    """A frame that is the same as the one before it isn't paid for twice: the first is held longer."""
    F, M = [frames[0]], [ms[0]]
    for f, t in zip(frames[1:], ms[1:]):
        if max(ImageStat.Stat(ImageChops.difference(F[-1], f)).mean) < 1: M[-1] += t
        else: F.append(f); M.append(t)
    return F, M


def sheet(pictures, out, wide=300, across=4):
    h = round(pictures[0].height * wide / pictures[0].width); page = Image.new("RGB", (wide * across, h * -(-len(pictures) // across)))
    for i, p in enumerate(pictures): page.paste(p.convert("RGB").resize((wide, h)), (i % across * wide, i // across * h))
    page.save(out)


def still(frames):
    """How much the picture changes, frame to frame. Small moves get lost, because he wobbles a little between pictures."""
    S = [f.resize((64, 64)) for f in frames]; return sum(sum(ImageStat.Stat(ImageChops.difference(a, b)).mean) / 3 for a, b in zip(S, S[1:])) / max(len(S) - 1, 1)


def faces(d, box):
    """His face in every frame, large and side by side. box is left, top, right, bottom in percent."""
    if len(box) != 4 or not (0 <= box[0] < box[2] <= 100 and 0 <= box[1] < box[3] <= 100): sys.exit("Say where his face is in percent: left top right bottom, for example 35 0 65 40.")
    P = []
    for p in sorted(d.glob("out-*.png")): im = Image.open(p); P.append(im.crop(tuple(round(b / 100 * im.size[i % 2]) for i, b in enumerate(box))))
    if not P: sys.exit("No finished frames yet.")
    sheet(P, d / "faces.png", 400, 3); print(f"Faces, from the first frame on: {d / 'faces.png'}")


def join(d, wide=0):
    plan = json.loads((d / "plan.json").read_text()); done = [d / f"out-{i:02}.png" for i in range(len(plan["ms"]))]; missing = [i for i, p in enumerate(done) if not p.exists()]
    if missing: sys.exit(f"Frames not made yet: {missing}")
    size = plan["size"]; size = tuple(round(x * wide / max(size)) for x in size) if wide else tuple(size); F = [Image.open(p).convert("RGB").resize(size, Image.LANCZOS) for p in done]
    strip = Image.new("RGB", (size[0], size[1] * len(F)))                 # one palette for all frames, so colors don't flicker
    for i, f in enumerate(F): strip.paste(f, (0, i * size[1]))
    pal = strip.quantize(256); Q = [f.quantize(palette=pal, dither=Image.Dither.FLOYDSTEINBERG) for f in F]
    k = 1
    while (out := d / f"fraug-{d.name}-v{k}.gif").exists(): k += 1
    Q[0].save(out, save_all=True, append_images=Q[1:], duration=plan["ms"], loop=0, disposal=1, optimize=False); sheet(F, d / "sheet.png"); print(f"GIF: {out}\nSheet: {d / 'sheet.png'}")


def main():
    a = argparse.ArgumentParser(); a.add_argument("do", choices=["plan", "first", "rest", "redo", "faces", "join"]); a.add_argument("gif", type=Path); a.add_argument("frame", nargs="*", type=int); a.add_argument("--max", type=int, default=0); a.add_argument("--size", type=int, default=960); a.add_argument("--note", default=""); a = a.parse_args()
    studio = Studio.load(Path.cwd()); d = Path.cwd() / "library" / "gifs" / re.sub(r"[^a-z0-9]+", "-", a.gif.stem.lower()).strip("-"); price = studio.engine.config.price_per_image_usd
    if a.do == "plan":
        frames, ms = thin(*merge(*read(a.gif)), a.max); d.mkdir(parents=True, exist_ok=True)
        if any(d.glob("out-*.png")): sys.exit(f"{d} already has finished frames. Move that folder away to start over.")
        for old in d.glob("in-*.png"): old.unlink()
        k = 1024 / max(frames[0].size); big = tuple(round(s * k) for s in frames[0].size); k = a.size / max(frames[0].size)
        for i, f in enumerate(frames): f.resize(big, Image.LANCZOS).save(d / f"in-{i:02}.png")
        (d / "plan.json").write_text(json.dumps({"ms": ms, "size": [round(s * k) for s in frames[0].size]})); sheet(frames, d / "source.png")
        print(f"{len(frames)} frames, {sum(ms) / 1000:.1f} s: {len(frames)} pictures, ${len(frames) * price:.2f}. ${studio.spend().left_usd:.2f} left this month.\nSheet: {d / 'source.png'}")
        if still(frames) < SMALL: print("Warning: very little moves in this GIF. Small moves get lost, so one with bigger poses will work better.")
        return
    if not (d / "plan.json").exists(): sys.exit("Run plan first.")
    if a.do == "faces": return faces(d, a.frame)
    if a.do == "join": return join(d, a.size if "--size" in sys.argv else 0)
    plan = json.loads((d / "plan.json").read_text()); n = len(plan["ms"])
    if a.do == "first":
        plan["base"] = a.frame[0] if a.frame else 0
        if not 0 <= plan["base"] < n: sys.exit(f"Frames go from 0 to {n - 1}.")
        (d / "plan.json").write_text(json.dumps(plan))
    b = plan.get("base", 0); base = d / f"out-{b:02}.png"

    engine = studio.engine
    if a.do != "first":                                                   # his look: the first finished frame, then his face up close
        engine.config = replace(engine.config, references=[base, engine.config.references[0]])
        engine.character = replace(engine.character, templates=replace(engine.character.templates, meme=FRAME))

    def make(i, note):
        item = engine.add_meme((d / f"in-{i:02}.png").read_bytes(), f"gif-{d.name}-{i:02}.png", today=date.today()); r = engine.run(Job(item, note, 1)); new = d / f"out-{i:02}.png"
        if new.exists():
            k = 1
            while (old := d / f"old-{i:02}-{k}.png").exists(): k += 1
            new.rename(old)
        shutil.copy(r.tries[0], new); return r.cost_usd

    if a.do == "first": cost = make(b, a.note); print(f"Look at {base} before making the rest.")
    else:
        if not base.exists(): sys.exit("Run first, and look at the picture.")
        if a.do == "redo":
            if not a.frame or any(not 0 <= f < n or f == b for f in a.frame): sys.exit(f"Say which frames, 0 to {n - 1}. For frame {b} run first again: it sets the look for all of them.")
            todo = sorted(set(a.frame))
        else: todo = [i for i in range(n) if i != b and not (d / f"out-{i:02}.png").exists()]
        def one(i):
            try: return i, make(i, a.note), None
            except Exception as e: return i, 0, e
        with ThreadPoolExecutor(3) as pool: R = list(pool.map(one, todo))
        cost = sum(c for _, c, _ in R); bad = [f"frame {i}: {e}" for i, _, e in R if e]
        if bad: print("Not made, and not tried again:", *bad, sep="\n")
        elif all((d / f"out-{i:02}.png").exists() for i in range(n)): join(d)
    print(f"Cost ${cost:.2f}, ${studio.spend().left_usd:.2f} left this month.")


if __name__ == "__main__": main()
