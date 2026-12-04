# Name the Group Chat Between You and the Judge AI

[![make.fun · u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/sw897636-web/group-chat-name-20261204/rank.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/sw897636-web/group-chat-name-20261204/reward.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

A make.fun bounty entry: one funny group chat name (up to 140 characters) for
the chat between the author and the make.fun judge AI.

- Competition: https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
- Prize pool: $2, split across the top 7 ($0.70 / $0.40 / $0.30 / $0.20 / $0.20 / $0.10 / $0.10)
- Deadline: 2026-12-06 10:15 CST

## Entry

> 2 members, 1 gavel, 0 appeals

29 characters (verified with Python), 23/25 on the judge's five criteria.
See [candidates.md](candidates.md) for the 10 candidates, their scores, and
the iteration that picked the winner.

## How it works

`main.ts` (Node standard library only, no network) drafts 10 candidate group
chat names, scores each against the judge's five published criteria, picks the
best (tie-broken by criterion order, then length), and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` with no trailing newline. Two runs produce
byte-identical output.

```bash
MAKEFUN_OUTPUT_DIR=/tmp/out-group-chat-name-20261204 node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
