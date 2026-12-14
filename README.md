# One Line, Real Laughs: Life With AI Assistants

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/marzukymavlogig-cloud/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/marzukymavlogig-cloud/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

Entry for the make.fun bounty: https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589

`main.ts` writes one original funny line about daily life with AI assistants
(140 characters or fewer) to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`):

> I asked my assistant to summarize the family group chat; it said 'all good,' burying 214 messages, two feuds, and a casserole trial.

Run locally with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates the line before writing — it must be a single non-empty
line of at most 140 characters, otherwise it throws instead of writing an
invalid entry.
