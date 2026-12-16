# fraug-skin

A skill that lets Claude turn any picture or NFT into a **fraug**: a small handmade clay frog character. Ask for a
profile picture, or drop in a meme and get it back with fraugs in place of its people.

![fraug](assets/fraug-original.png)

## Install

You need a Mac or Linux computer, Python 3.11, and your own [fal.ai](https://fal.ai) account: you
pay for your own pictures.

```sh
git clone https://github.com/sma11world/fraug-skin.git ~/.claude/skills/fraug-skin
```

Then start Claude Code and say:

- "set up fraug"
- "make me a fraug from ~/Pictures/me.png"
- "turn this meme into fraugs: ~/Desktop/meme.png"
- "make a fraug of asset1…"

Claude finds the tool that makes the pictures, or offers to get it, and walks you through the rest.

**Where it works:** Claude Code, and Claude Desktop with the chat tools connected
([setup](references/setup.md)). Claude in a browser or on a phone can't make pictures with it,
because the tool and your key stay on your computer.

## What to expect

- **You're asked before anything is paid.** Claude says what it will make and what it costs.
- **Your key never goes through Claude.** You type it into your own terminal. A monthly cap you
  choose is checked before every paid picture.
- **SKINs that exist are free.** If someone already shared one for your NFT, you get that.
- **You decide what's kept.** Claude never approves a picture for you.

## What makes fraug different

- **Its rules are learned from rejections.** Every redo on the review page records why (ears,
  eyes, background, not frog enough…). Repeat misses become house-style rules, and those rules go
  into the prompt the image model gets. First-try approval went from 26% to 73% with the
  frog-first prompt, and 92% of later SKINs needed no retry.
- **Claude reviews first, and is graded.** Claude looks at every new SKIN at full size and
  suggests pass or redo; a person confirms. A blind backtest on decisions already made measures
  how often Claude agrees, and the misses show the taste nobody has written down yet.

## More

[Setup and problems](references/setup.md) · [House rules](references/rules.md) ·
[Reviewing](references/reviewing.md) · [Sharing and teaching](references/contributing.md) ·
[Words](references/lingo.md)

The tool, the gallery and the rules live at https://github.com/sma11world/fraug.

This skill is written by `fraug skill` from that project, so change it there, not here.
