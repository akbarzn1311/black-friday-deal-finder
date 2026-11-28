# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/akbarzn1311/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/akbarzn1311/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Deal Beacon is a static Black Friday & Cyber Monday 2026 deal finder: 32 real deals the builder found and checked by hand on 28 Nov 2026, each with its store, store link, sale price, usual price, discount, check time and source, plus a verdict on whether it is really a deal (new low, strong, or routine). Search and filter by category, store, discount and verdict; sort by biggest discount, most saved, or lowest price. It runs in a browser from static files with no network request, on desktop and on a phone.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in desktop Chrome (or on a phone). No build step, no network: everything the site loads is a file under `app/`.

To hand it in (what the grader runs):

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=xea0c951&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
