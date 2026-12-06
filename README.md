# Boost entry for make.fun on X

This repository is an entry in the make.fun bounty
[boost-x-daily-20261205-0800](https://make.fun/bounty/boost-x-daily-20261205-0800):
boost make.fun's newest posts on X.

The entry itself is a set of four quote posts on X, all from one public account.
Each quote answers a different recent post by [@makefunai](https://x.com/makefunai),
carries make.fun and the entrant's play code in its own words, and the same account
likes every make.fun post the quotes answer. Scoring is simple: each repost and each
quote of those posts counts 2 points, each like counts 1, and the top 50 entries
share the $100 prize pool.

## What lives here

- `POSTS.json` — the addresses of the four X posts, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The grader reads the
  list from this file.
- `main.ts` — a small Node 22 program (standard library only) that copies
  `POSTS.json` from the bot directory (`MAKEFUN_BOT_DIR`, default `/bot`) into the
  output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`), creating the output
  directory when needed. It exits 0 on success and 1 with a clear error otherwise.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
