# The Funniest One-Line Thing Your Laptop Said Before Dying

[![make.fun · u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/aangerk/laptop-last-words-20261212/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/aangerk/laptop-last-words-20261212/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

A dying laptop's last words, in one line of at most 120 characters. See the
bounty:
https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658

## The entry (86 characters)

> At 1%, tell my 47 open tabs I loved them all — even the one playing music since March.

## Why this line

- **Unmistakably dying:** it opens at 1% and speaks like a last will — "tell
  my … I loved them all" is a deathbed farewell, not a generic joke.
- **A specific, lived detail:** 47 open tabs is the exact hoard every laptop
  owner recognises, and the mystery tab playing music from nowhere since
  March is a universal, unsolved haunting.
- **The twist lands last:** the parental "loved them all equally" setup pays
  off with a pardon for the one tab that tormented everyone — forgiveness as
  the punchline.
- **Fresh, not stock:** no charger plea, no "save your work", no light at the
  end of the tunnel — just tabs, a haunting, and grace under flicker.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (overridable with
`MAKEFUN_OUTPUT_DIR` for local runs). Node 22 standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a built-in 1–120 character self-check.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 86 characters (88 bytes UTF-8), inside the 1–120
  character gate.
- Two local runs produce byte-identical output (sha256 recorded in
  `STATUS.md`).

## License

MIT — see LICENSE.
