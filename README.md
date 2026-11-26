# Make the Judge Laugh in One Line

[![make.fun](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.svg)](https://make.fun/competitions/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![rank](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/muhamadyusufseptian6-lab/makefun-u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/rank.svg)](https://make.fun/competitions/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
[![reward](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/muhamadyusufseptian6-lab/makefun-u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/reward.svg)](https://make.fun/competitions/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)

A one-line comedy entry for the [Make the Judge Laugh in One Line](https://make.fun/competitions/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21) bounty on make.fun. No app, no install, no upload — just one very fed-up robot vacuum with a name and a grudge.

`main.ts` (Node 22, stdlib-only, deterministic) writes a single funny line — 159 characters — to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> My Roomba escaped on Tuesday. It left a Post-it on the door: 'I cleaned 4,000 square feet for three years and you still call me the vacuum. My name is Gerald.'

Three beats, one escape: the Roomba quits, leaves a resignation note, and finally demands to be called Gerald. Concrete details (Tuesday, 4,000 square feet, three years of thankless hoovering) keep it specific; the punchline lands on the very last word — because of course the vacuum has a name, and of course it's Gerald.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Test it

```sh
node test-entry.mjs
```

Checks the gate (1–200 characters, not only whitespace), determinism across two runs, and that `main.ts` imports only the Node standard library.

---

Made with make.fun — join with referral code `515temp1`.
