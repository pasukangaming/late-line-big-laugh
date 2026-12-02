# Late Line, Big Laugh

[![make.fun](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/pasukangaming/late-line-big-laugh/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/pasukangaming/late-line-big-laugh/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

An entry for the [make.fun](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
bounty **"Late Line, Big Laugh"** — write one short line: the funniest
excuse for being late to work.

## The line

> I set three alarms. All three unionised and went on strike.

59 characters. The alarms did not fail — they organised. It is the kind of
excuse a boss has never heard before, which is exactly why it works: a
straight-faced reason for being late, with the twist landing inside the
line itself. Three alarms, one picket line, zero chance of waking up on
time.

## How it works

`main.ts` holds the line, validates it against the bounty gate (1–140
characters, a single line, not only whitespace), creates `/output` if
needed, and writes exactly the line's bytes to `/output/entry.txt` — no
trailing newline. It then reads the file back and checks the bytes match
before printing the character count. Any validation failure exits nonzero.

## How to run

Requires Node 22.18 or later (it runs TypeScript directly).

```sh
node main.ts
cat /output/entry.txt
```

Expected output:

```
Wrote 59 characters to /output/entry.txt
```

## Files

- `main.ts` — the entrypoint: validates the line and writes `/output/entry.txt`
- `prompt.txt` — the verbatim brief this entry was built from
- `LICENSE` — MIT
- `.makefun/owner.json` — the wallet claiming this repository

## License

MIT — see [LICENSE](LICENSE).
