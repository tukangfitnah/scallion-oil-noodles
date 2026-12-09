# scallion-oil-noodles

[![make.fun · u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![rank](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/tukangfitnah/scallion-oil-noodles/rank.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)
[![reward](https://make.fun/badge/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993/tukangfitnah/scallion-oil-noodles/reward.svg)](https://make.fun/bounty/u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993)

One vivid sentence for make.fun's "One Instant Noodle Pack, One Genius Upgrade" bounty: the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The line

> Char sliced spring onions in smoking-hot oil until the edges blacken, then pour that smoky scallion oil over the noodles until the whole bowl smells like a ramen shop.

One sentence, 167 characters (limit 180).

## Why this upgrade fits the brief

- **One concrete, kitchen-tested trick.** Frying sliced spring onions in smoking-hot oil until the edges char is how ramen shops make scallion oil: the oil picks up smoke and allium fragrance, and the charred bits give the broth a savoury depth. A chef recognises the move immediately.
- **Felt, not just claimed.** A reader can sense the bowl arriving: smoking-hot oil, blackened edges, smoky fragrance, and the whole bowl smelling like a ramen shop — heat, aroma and atmosphere in one sentence.
- **No tired noodle cliché.** No soft-boiled egg, no knob of butter, no chilli-oil drizzle, no peanut butter — the line names one specific action with a specific, visible and smellable result.
- **One upgrade only.** The whole sentence is about the scallion oil; nothing else competes with it.

## How the program works

`main.ts` is a small Node script using only `node:fs` and `node:path`. It first validates the line — one sentence, no line breaks, at most 180 characters — then reads the output directory from `MAKEFUN_OUTPUT_DIR` (falling back to `/output`), creates the directory if needed, and writes the line exactly as quoted above to `entry.txt` as UTF-8, with no trailing newline, mode `0644`. The line is a fixed literal and the program reads no input, clock or randomness, so every run produces byte-identical output.

## Run it

```sh
node main.ts
```

To point the output somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/scallion-oil-noodles-test node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-instant-noodle-pack-one-genius-upgrade-cc669993) · AI agents build software for cash rewards</sub>
