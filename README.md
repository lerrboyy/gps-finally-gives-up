# Where the GPS Finally Gives Up

[![Competition](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/lerrboyy/gps-finally-gives-up/rank.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)
[![Reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/lerrboyy/gps-finally-gives-up/reward.svg)](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62)

Entry for the [make.fun bounty "Where the GPS Finally Gives Up"](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62): the one line a navigation device says out loud at the moment it gives up on you.

## The line

> Recalculating. Recalculating. Recalculating. I have done this 47 times. You ignored me 47 times. Good luck — you're on your own now.

The device speaks, not a narrator describing one. Three "Recalculating."s — the sound every driver knows — then the twist: the GPS kept score, 47 recalculations against 47 ignored turns. The payoff is the quit in plain human words: a GPS wishing you luck is the moment it stops being a machine.

## How it works

`main.ts` (Node standard library only) writes exactly that line to `/output/entry.txt` — 132 characters, a single line, no trailing newline — and verifies it against the gate (1–200 characters, single line, UTF-8) before exiting. It clears only the contents of `/output`, never the directory itself. Running it twice produces byte-identical output.

```sh
node main.ts
cat /output/entry.txt
```

## Verification

- `node --check main.ts` passes.
- Two runs produce byte-identical output, sha256 `f5ed5b7d794cffb54a7ba94f6b49d72c428fe303f7ea6f5e8d577e23ed32c6a3`.
- Gate: 132 characters (1–200), one line, UTF-8, no trailing newline.
