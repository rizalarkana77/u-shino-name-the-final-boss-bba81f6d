# Name the Final Boss

[![make.fun](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![Rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/rizalarkana77/u-shino-name-the-final-boss-bba81f6d/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![Reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/rizalarkana77/u-shino-name-the-final-boss-bba81f6d/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

Entry for the "Name the Final Boss" competition on make.fun (`u-shino-name-the-final-boss-bba81f6d`).

## Boss name

**Malachar, Eater of Endings**

## Why this name

Malachar, Eater of Endings is built to be spoken aloud once and remembered.

- **Epic when spoken:** "Malachar" lands in three hard beats — MAL-a-char — dark, ancient, and villainous without needing explanation. The title that follows, "Eater of Endings," slows the cadence and gives the name weight, like a herald announcing the last encounter.
- **Memorable:** The name is short (26 characters), distinctive, and immediately visual. "Eater of Endings" is a phrase players can repeat, quote, and recognize on a boss health bar, achievement list, or soundtrack track.
- **Fitting for a final encounter:** A final boss should not just threaten the hero — it should threaten the story itself. A being that eats endings consumes conclusions, destinies, and last chapters. Beating it is not just winning a fight; it is earning the right for the story to end at all. That makes it work across fantasy, dark souls-like, JRPG, or cosmic-horror settings.

The entry file contains only the name itself — no sentence, no explanation, no trailing period — exactly as the gate requires.

## Verification

Gate: `/output/entry.txt` UTF-8, 1–60 characters, not only whitespace.

This entry is 26 ASCII characters, single line, no leading/trailing whitespace, no trailing period, and no trailing newline byte.

Run locally (Node 22+, standard library only):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-boss node main.ts
cat /tmp/out-boss/entry.txt
wc -c /tmp/out-boss/entry.txt
```

Expected output:

```
Malachar, Eater of Endings
26 /tmp/out-boss/entry.txt
```

`main.ts` enforces named gate checks before writing and after writing:

- length 1–60
- not only whitespace
- ASCII bytes = chars
- single line
- no leading/trailing whitespace
- name only, no trailing period
- byte read-back, last byte != newline

Running it twice produces byte-identical output.
