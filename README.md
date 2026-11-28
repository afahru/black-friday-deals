[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/afahru/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/afahru/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Friday Verdict

## Learning note

This project was built as an entry for the make.fun Black Friday deal finder bounty. In round 2 it ranked 3,593 of 5,014 with a judge win rate of 0.49, far from the paid places, so it now lives here as a learning resource instead of a competition entry. The code stays as it was built, so you can see what worked and what did not.

A Black Friday deal finder for [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01) on make.fun. Built with [make.fun](https://make.fun/r/ff542mb1).

27 real Black Friday and Cyber Monday deals, each read on 27 Nov 2026 from the store's own Black Friday release or a deals roundup that names the store and both prices. Every deal shows its product, store, store link, sale price, usual price, discount, dollars saved, when the price was checked, where it was read, and an honest verdict: New low, Strong deal, Good deal, or Small cut.

Search by name, filter by category, store, minimum discount, and verdict, and sort by biggest discount, most dollars saved, price, or name. The MacBook Air M5 appears at both Amazon ($989) and Best Buy ($1,049), so the finder compares the same product across stores. Each deal has its own page with every fact about it.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network requests: the site is static files under `app/`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — the page shell
- `app/data.js` — the 27 verified deals
- `app/filters.js` — filtering and sorting
- `app/views.js` — the list, cards, and deal pages
- `app/main.js` — routing and controls
- `app/style.css` — the look
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `dossier.json`
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## License

MIT. See [LICENSE](LICENSE).
