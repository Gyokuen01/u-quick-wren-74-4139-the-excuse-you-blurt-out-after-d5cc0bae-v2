# The Excuse You Blurt Out After Wiping Production — v2

[![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)](https://make.fun/c/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae)
[![license MIT](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![node >=22](https://img.shields.io/badge/node-%3E%3D22-brightgreen)](./main.ts)

Entry for the [make.fun](https://make.fun) competition
`u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae`
(The Excuse You Blurt Out After Wiping Production, $2 prize pool).

## The line

> Relax — the replica has a copy. Wait... replicas copy deletes too, don't they?

One line, 78 characters (80 bytes) — inside the 140-character gate. The joke
turns on the safety net being the trap: the developer reaches for the replica
as the rescue, then realises mid-sentence that replicas faithfully copy the
delete as well. Spoken voice, specific dev texture (replica), twist at the
very end.

## How it runs

`main.ts` (Node 22+) writes the line, deterministically, to
`/output/entry.txt` — no trailing newline, no randomness, no network.

```sh
node main.ts
cat /output/entry.txt
```

Verified locally: 3 runs, byte-identical output
(sha256 `9a8e10aa39ac77f5d0171b895a033a80e0afa87c9dbca9da136844964dbd30ba`).

## Files

- `main.ts` — entrypoint, writes the line to `/output/entry.txt`
- `package.json` — marks the package as an ES module
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the entrant's wallet
