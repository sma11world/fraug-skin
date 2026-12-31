# Make a fraug GIF

The meme flow, once per frame. The first finished frame becomes the look for all the others, so
fraug, his outfit and the room stay alike. Best for short GIFs, about 10 frames or fewer, with
big, clear poses. Tiny movements get lost: he wobbles a little between pictures.

Run `scripts/gif.py` from this skill with the tool's own Python, from the tool's folder:

| Step | Command | Pictures paid for |
|---|---|---|
| 1. Price it | `.venv/bin/python <skill>/scripts/gif.py plan IN.gif` | none |
| 2. Set the look | `… first IN.gif --note "…"` | 1 |
| 3. Make the rest | `… rest IN.gif` | 1 for every other frame |
| Check his face | `… faces IN.gif 35 0 65 40` | none |
| Fix frames | `… redo IN.gif 4 5 --note "…"` | 1 each |
| Join again | `… join IN.gif`, with `--size 480` for a smaller one | none |

1. **`plan`** says how many frames there are and the cost, and warns when very little moves. Frames
   that are the same are paid for once. If it's still a lot, add `--max 8`: it uses fewer frames and
   holds each one longer. Tell the person the price, and any warning, and wait for a yes.
2. **`first`** makes frame 0, or the one you name (`first IN.gif 3`). Pick a frame where the face and
   the whole outfit show clearly, because every other frame copies it. In the note, name each piece
   of clothing, and say what is on his feet. Look at the picture. If it's off, say so: another
   `first` is one more paid picture, so ask unless the yes covered it.
3. **`rest`** makes the other frames and joins them with the original timing. Each frame also gets a
   close-up of his real face. Use the note for things that change on the way, tied to what the frame
   shows: "only if image 1 shows an explosion: gold clay hair, behind his eyes". If a frame failed,
   it says which. Running `rest` again makes only the missing ones.
4. **`faces`** shows his face large in every frame. Give the part of the picture it's in, in percent:
   left, top, right, bottom. Always do this, and look at `sheet.png` next to `source.png` too.
   In the small sheet a wrong mouth is easy to miss.
5. Say what is off, and offer `redo` for those frames only. Say the price first.

## What to look for

| What goes wrong | What to do |
|---|---|
| The head gets small, or the mouth turns narrow or into a frown | `redo`, and say "his head is as wide as in image 2" |
| Hair or a hat covers his eyes | `redo`: "all of it behind his eyes" |
| Boots, straps or other clothes from the original come back | `redo`, and name what he wears there instead |
| Arms in front of the face move away from it | `redo`, and describe the arms |
| A plain flash or black and white frame comes back in color | `redo`, or draw it yourself for free, save it over `out-NN.png` and `join` |
| He hops around although little should move | The GIF is too subtle. Suggest one with bigger poses |

- Everything is in the tool's `library/gifs/<name>/`. Old tries are kept as `old-*.png`, and every
  `join` makes a new version of the GIF.
- After a new `first`, the other frames still have the old look. Move that folder away and begin
  again with `plan` if they no longer match.
- Slack has size limits for GIFs and emoji. For those, use the open skill
  [slack-gif-creator](https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator)
  on the finished GIF.
