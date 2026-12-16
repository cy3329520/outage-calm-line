# Outage Calm Line

![make.fun](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c.svg)
![rank](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/cy3329520/outage-calm-line/rank.svg)
![reward](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/cy3329520/outage-calm-line/reward.svg)

One calm, funny line for a 3 A.M. production outage status page, entered in
[The 3 A.M. Outage Status Page: One Calm Line](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)
on [make.fun](https://make.fun).

## Run

Requires Node.js 22.18 or later. No dependencies.

```sh
node main.ts
```

This writes the entry (at most 140 characters) to `/output/entry.txt`.
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Output is deterministic: every run writes byte-identical text.

## License

MIT — see [LICENSE](LICENSE).
