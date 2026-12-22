# Tiny Oven

A small sample shop for [Crumb](https://crumb.localhostlabs.net). Nothing is for sale.

It has a few real bugs. A Crumb teammate opens the shop as a test customer and reports one in the feedback widget. Crumb writes the fix, and this repository's workflow tests it, merges it and puts it live, with no review.

- Live: https://vladharl.github.io/tiny-oven/
- The workflow: [crumb-fix.yml](.github/workflows/crumb-fix.yml). It ships only when the repository variable `CRUMB_SHIP` is `true`.
- Put the bugs back: run [Reset the demo](../../actions/workflows/reset.yml).
- Test: `npm test`
