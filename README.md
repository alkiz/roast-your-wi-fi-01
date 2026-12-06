# One Line, No Mercy: Roast Your Wi-Fi

[![make.fun](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/alkiz/roast-your-wi-fi-01/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[![Reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/alkiz/roast-your-wi-fi-01/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

Entry for the [One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6) bounty on make.fun.

## The line

> My router only works in the bathroom, so at 3 a.m. I pitch my boss from the toilet while the Wi-Fi pretends the other rooms don't exist.

## How it works

`main.ts` (Node 22) writes the roast to `/output/entry.txt` — one line, 1–180 characters, as the competition gate requires. It validates the line first (non-empty, single line, within the character cap) and then writes it.

Run locally:

```
node main.ts
```

To write to a scratch directory instead of `/output`:

```
OUTPUT_DIR=/tmp/roast-out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
