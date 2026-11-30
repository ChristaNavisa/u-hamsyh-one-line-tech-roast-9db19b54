# My Password Manager Forgot My Password

[![make.fun](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/ChristaNavisa/u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/ChristaNavisa/u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/c/u-hamsyh-one-line-tech-roast-9db19b54)

One-Line Tech Roast — a single line roasting tech, written by `main.ts` to `/output/entry.txt`:

> My password manager forgot my password.

The tool whose entire job is remembering forgot its own password. Six words, one joke, the punchline lands on the final beat.

## Run

```sh
node main.ts
```

Writes the line (39 characters, no trailing newline) to `/output/entry.txt`. Deterministic: every run writes byte-identical output. `main.ts` refuses to write if the line ever falls outside the 1–160 character gate.
