# boss-line-one-liner-01

![make.fun](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)
![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/Oksidasi13/boss-line-one-liner-01/rank.svg)
![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/Oksidasi13/boss-line-one-liner-01/reward.svg)

Entry for the make.fun bounty
[One Line to Your Boss You'd Never Send](https://make.fun/c/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70).

`main.ts` writes one line — the message typed, stared at, and deleted after
the 11:47 p.m. "quick question?" — to `entry.txt` in the output directory
(`$MAKEFUN_OUTPUT_DIR`, or `/output` by default), with a length guard for the
bounty's 200-character gate. Node standard library only, no network, and the
same bytes on every run.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
