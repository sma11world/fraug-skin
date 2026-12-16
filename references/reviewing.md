# Reviewing SKINs

How Claude looks at new SKINs before a person does, so the person only confirms. It's free:
Claude reads the pictures itself. Run the commands in the tool's folder.

**Never approve or redo on your own.** Your verdicts show on the page's REVIEW tab with the card
marked and the reasons ticked; the person presses the button.

## The first look

1. `.venv/bin/fraug prescreen list --limit 20` prints one JSON line per waiting SKIN: the figure,
   the tries of its newest run, its traits and the rules they trigger.
2. Open the figure and **every try** at full size. Thumbnails hide the misses that matter.
3. Judge each try against the figure, with the checks below. A run passes if **one** try meets
   every rule.
4. Record one verdict per SKIN:
   - `.venv/bin/fraug prescreen record <item> --run <n> --try <best try> --verdict pass`
   - `.venv/bin/fraug prescreen record <item> --run <n> --verdict redo --reasons <keys> --note "<what you saw>"`
5. Tell the person how many passed, which you'd redo and why.

Reason keys, separated by commas: `ears` (Ears), `muzzle` (Nose/muzzle), `teeth` (Teeth/whiskers), `eyes` (Eyes/lenses), `background` (Glow/background), `frog` (Not frog enough), `other` (Other). The note is shown on the card, so write it for the
person. When unsure, say redo and why: they can clear it with one click, but nobody looks twice
at a wrong pass.

## What to check

1. It's a fraug at first glance: a small handmade clay frog character. Compare with `../assets/fraug-original.png`.
2. The rules for every SKIN in `rules.md` hold.
3. Each rule in the line's `trait_rules` and `variant_rules` holds.
4. Everything else comes from the figure: costume, colors, props, backdrop. Nothing is invented.

### For fraug

Check, in this order:

1. **Frog head first.** Wide flat clay frog head, big round white eyes sitting *on top*, long
   wide flat mouth. The head's outline must read as a frog at a glance. A big hood, hair or
   fur mass wrapping the whole head hides that outline: that is "Not frog enough" (`frog`),
   even when every detail is right.
2. **Eyes once** (`eyes`). Fraug's two white eyes appear exactly once. No extra eyes, spider
   dots or the figure's eyes behind glasses. Lenses are solid and dark; at most one eyewear item.
3. **Nothing banned** (`ears`, `muzzle`, `teeth`). Ears only where a rule allows them: rat ears
   (the generator picks none, small or big per NFT: see the line's `variant_rules`), floppy
   dog ears, small cat ears. No nose, muzzle or snout, no teeth, whiskers or tags. No hood unless
   a trait rule asks for one (Shark's hoodie), and never fur or hair. The face from the eyes down
   is green clay.
4. **Backdrop** (`background`). A flat bright wall in the figure's own background color. No
   black, glow, halo, vignette or fog.
5. **The costume is the figure's** (`other`, say what). Headwear color, clothing, lettering,
   props and eyewear come from the figure. Missing glasses the figure wears, or costume colors
   that aren't the figure's, is a miss.

What went wrong in each example pair's bad one:

| Pair | Problem |
|---|---|
| `eyes` | Extra eyes: the figure's spider-eye dots drawn under fraug's eyes, inside a hood. |
| `eyewear` | Two eyewear items stacked (pixel shades over round glasses). |
| `background` | Black backdrop with a glow around the character instead of the figure's flat color. |
| `frog` | A fur hood wraps the whole head, so the frog outline is lost; the approved one shows the plain green frog head. |

Learned from comparing Claude's verdicts with the owner's (2026-12-10, 28 blind backtest runs):

- On runs decided **before** the current rules existed, agreement was 50%: Claude rejected
  black or glowing backdrops, a cream chin and extra eye dots that were approved back then. Always
  backtest with `--since`.
- On runs under the current rules, agreement was 31%. Most misses were "Not frog enough"
  rejects that Claude passed: hoods and hair masses that hide the frog head outline (now check 1).

### Example pairs

`../assets/examples/` has pairs of the same NFT: `<key>-bad.webp` was rejected,
`<key>-good.webp` approved. Look at them before your first verdict.

## Learning this person's eye

- `.venv/bin/fraug prescreen score` shows how often your verdicts matched the person's. Look
  again at each of its `misses` and tell them what you think the unwritten rule is. A miss that
  repeats is a rule to propose (`contributing.md`).
- **Backtest before you're trusted.** `.venv/bin/fraug prescreen list --backtest 20 --since <date>`
  lists SKINs already decided, with the decision hidden. Judge them the same way, add
  `--backtest` to each `record`, then run `.venv/bin/fraug prescreen score --backtest`. Pick a
  date after the last rule change: older decisions followed other rules.
