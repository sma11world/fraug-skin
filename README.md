# fraug skin

Turns any picture, pfp, meme or GIF into a fraug, a small handmade clay frog. It uses a paid picture service, on your own account.

**See the page: [sma11world.github.io/fraug-skin](https://sma11world.github.io/fraug-skin/)**

![A plain green clay frog](making/final/fraug.jpg)

| | |
|---|---|
| ![A clay frog with a cheese hat, a grey headset, small wings and a blue tie](making/final/background.jpg) | ![A clay frog in pixel sunglasses and an orange shirt](making/final/eyewear.jpg) |

## what it does

You give it any picture or pfp, and it remakes whoever is in it as one clay frog, with their own clothes and details. Drop in a meme or a short GIF, and it comes back with fraugs in place of the people.

## make one

You need a Mac or Linux computer, Python 3.11 and your own [fal.ai](https://fal.ai) account, because you pay for your own pictures. A picture costs about 4 cents.

    git clone https://github.com/sma11world/fraug-skin.git ~/.claude/skills/fraug-skin

Then start Claude Code and say one of these:

- "set up fraug"
- "make me a fraug from ~/Pictures/me.png"
- "turn this meme into fraugs: ~/Desktop/meme.png"
- "turn this GIF into fraugs: ~/Desktop/dance.gif"
- "make a fraug of asset1…"

Claude finds the tool that makes the pictures, or offers to get it, and walks you through the rest. It works in Claude Code, and in Claude Desktop with the chat tools connected ([setup](references/setup.md)). Claude in a browser or on a phone can't make pictures with it, because the tool and your key stay on your computer.

## how it works

- `SKILL.md` tells Claude what to do.
- `references/rules.md` has the house rules. They are learned from rejections: every redo records why, and repeat misses become rules.
- `references/reviewing.md` explains how pictures get checked. Claude looks first, and a person confirms.
- `references/contributing.md` is about sharing and teaching.
- `references/gif.md` and `scripts/gif.py` make GIFs, one picture per frame.
- `references/setup.md` has setup and problems, and `references/lingo.md` has the words.

The tool, the gallery and the rules live in [fraug](https://github.com/sma11world/fraug).

## good to know

- You are asked before anything is paid. Claude says what it will make and what it costs.
- Your key never goes through Claude. You type it into your own terminal. A monthly cap you choose is checked before every paid picture.
- Pictures that exist are free. If somebody already shared one for your pfp, you get that.
- You decide what is kept. Claude never approves a picture for you.
- This skill is written by `fraug skill` from the fraug project, so change it there, not here.

## license

The code and text are free, MIT license. The fraug pictures are CC BY 4.0, so credit "fraug" with a link to this repo. The page font is Zeroes Three, which is in the public domain.

Made by [sma11world](https://github.com/sma11world), with AI. See [how it was made](https://sma11world.github.io/fraug-skin/making/).
