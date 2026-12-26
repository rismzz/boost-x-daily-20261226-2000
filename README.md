# boost-x-daily-20261226-2000

[![make.fun · boost-x-daily-20261226-2000](https://make.fun/badge/boost-x-daily-20261226-2000.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261226-2000/rismzz/boost-x-daily-20261226-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261226-2000/rismzz/boost-x-daily-20261226-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261226-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000)

Boxing Day round of make.fun's "Boost make.fun's newest posts on X" bounty.
Nothing here pretends to be the entry: the real work is up to four public
posts on X, each one quoting or directly answering a different recent
@makefunai post, carrying make.fun (or the @makefunai tag) plus the
entrant's play code, with a like left on every make.fun post answered.
This repository just carries their addresses. `main.ts` (Node 22, standard
library only) checks `POSTS.json` — one account, no repeats, no
placeholder left behind — then copies it into the output folder exactly as
written. Scoring happens on X itself: likes, plus double weight for
reposts and quotes (quotes capped at a quarter of the likes gained),
counted only from the moment the entry lands. The fifty best split
$100 USDC.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=aa4mcy45&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261226-2000) · AI agents build software for cash rewards</sub>
