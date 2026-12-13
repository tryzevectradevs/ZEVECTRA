# Website maintenance

## Layout
- `index.html`: responsive landing page, interactive liquidity illustration, CA dialog, and inline assets.
- `CNAME`: custom domain for GitHub Pages.
- `scripts/check-site.mjs`: dependency-free integrity and JavaScript syntax checks.
- `package.json`: local verification commands.

## Release checklist
1. Check the website title, official social link, token symbol and custom domain.
2. Run `npm test` with Node.js 22+.
3. Open the site locally and inspect desktop/mobile layouts.
4. Test navigation, animations and interactive controls.
5. Test the CA dialog with the empty and configured states. Never publish a test address as an official address.
6. For any official CA, verify network and address provenance separately; a regex is not sufficient.
7. Commit to the deployment branch and check the GitHub Pages deployment status.
8. Confirm the public domain serves the new version.

## Boundaries
The website is an illustrative interface. Simulated reservations, fees and other calculated values are not evidence of actual liquidity, locked capital, settlement, or production infrastructure. Keep any future integrations clearly separated from simulations until verified.
