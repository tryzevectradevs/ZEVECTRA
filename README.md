# Zevectra — The Liquidity Continuum

Zevectra is exploring programmable liquidity capacity: time-bound capital reservations, allocation, commitment verification and settlement.

This repository contains the public website and browser-based interactive product demonstration. It is not a deployed liquidity protocol, audited smart contract, or live settlement system.

- Website: https://zevectra.com
- X: https://x.com/ZevectraTech
- Token symbol: ZEV

## Local development

The website is self-contained HTML, CSS and JavaScript. No build step is required. Open `index.html` in a browser or serve the directory using `python3 -m http.server 8000`.

With Node.js 22 or newer, run `npm test` to check website integrity and parse the inline JavaScript. No npm dependencies are required.

## Contract address

Set the `CONTRACT_ADDRESS` constant in `index.html` only when an official address is confirmed. An empty value keeps the copy button disabled. Verify the address and network independently before any public release.

## Deployment

The repository includes a GitHub Pages custom domain configuration (`CNAME`). Keep this file intact. See [website maintenance](docs/website.md) for the release checklist.

## Status

Interactive flows are illustrative simulations, not financial guarantees. Protocol implementation, security review and network deployment are separate milestones.

## Developer repositories

- [zevectra-core](https://github.com/tryzevectradevs/zevectra-core)
- [zevectra-api](https://github.com/tryzevectradevs/zevectra-api)
- [zevectra-sdk](https://github.com/tryzevectradevs/zevectra-sdk)
- [zevectra-mcp](https://github.com/tryzevectradevs/zevectra-mcp)
- [zevectra-contracts](https://github.com/tryzevectradevs/zevectra-contracts)
- [zevectra-indexer](https://github.com/tryzevectradevs/zevectra-indexer)
- [zevectra-examples](https://github.com/tryzevectradevs/zevectra-examples)
- [zevectra-docs](https://github.com/tryzevectradevs/zevectra-docs)

The developer preview is simulation-first. EVM contracts are unaudited prototypes; no live protocol deployment is implied.
