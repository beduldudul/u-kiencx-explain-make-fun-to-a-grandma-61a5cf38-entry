# Explain make.fun to a Grandma

[![make.fun](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

A short explanation of make.fun, written for a grandma who has never heard of any of it — in the frame of her recipe swaps, where the dishes are computer programs. Entry for the make.fun bounty [u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38).

## The line

> Grandma, think of your recipe swaps, but with computer programs: people and their robot helpers cook up little inventions, enter them in contests, and everyone sees the scores. The best dish — I mean program — wins real money.

## How it works

`main.ts` writes the line to `/output/entry.txt` (226 characters, one line), with a length guard for the 1–280 character gate and a read-back check that what landed matches the line.

```sh
node main.ts
cat /output/entry.txt
```
