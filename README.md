# Scorpio

A dark, playful, mystical website for people who feel everything: tarot, an oracle, a seer, games, and small rituals, held together by one gold-on-plum visual language.

**[Original Claude prototype](https://claude.ai/artifact/GnUedPTechBL1fSKL2JZLL)** · **[Case study](docs/case-study.md)** · **[Hero explorations](explorations/hero-mocks.html)**

Recreated from the supplied `files.zip`. Both supplied copies of `index.html` were byte-identical. The original inline SVG assets, fonts, palette, copy, five-room navigation, fourteen screens, and all six alternative hero mockups are preserved.

Small browser fixes keep hero copy within the mobile viewport, enforce the Heart-before-Crossing order for keyboard users, correct the constellation's accessible description, and keep the seer's fallback notice visible. The hero exploration and case-study files are unchanged.

## What's inside

Five rooms, fourteen short screens, no long scroll.

| Room | Screens |
| --- | --- |
| **Home** | The Scorpius constellation draws itself and sparkles, with four arched doorways |
| **Oracles** | Tarot (daily card, three-card, Celtic cross with 22 illustrated cards), the black pearl, the seer |
| **Understanding the Scorpions** | Shadow quiz, bonds (quick and deep reading), moon tonight, whispers |
| **Games** | Cipher seals, star memory, riddles, star weaver |
| **Rituals** | Candle and sigil, burn a secret |

## Run it

It is a single static file with no build step.

```bash
# open index.html in a browser, or serve it locally:
python3 -m http.server 8000
# then visit http://localhost:8000
# hero mockups: http://localhost:8000/explorations/hero-mocks.html
```

## Browser checks

Node.js is needed only for the development tests, not to run the site.

```bash
npm ci
npx playwright install chromium
npm test
```

The checks cover all fourteen screens at desktop and mobile sizes, room and keyboard-tab navigation, tarot spreads, the browser-only seer fallback, games, rituals, moon dates, and the six hero explorations.

## Deploy on GitHub Pages

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

This repository is private. GitHub Pages availability depends on the account's plan; the instructions above do not mean hosting is already enabled.

## Good to know

- **Fonts** (Italiana and Cormorant Garamond) load from Google Fonts, so the page needs an internet connection to look right.
- **Claude-only features.** The seer chat (answered by Claude), saving a sigil as an image, and the spoken voice only work inside Claude's viewer. Anywhere else the seer answers with a tarot card, and the save and voice buttons stay hidden. Everything else works on any host.
- **Accessibility.** Keyboard access, labels, and reduced-motion support are in place. It has not yet been tested with assistive-technology users.
- **Prototype scope.** Readings are entertainment, not predictions or professional advice. There is no backend or production AI integration. Game records and preferences may use this browser's local storage; burning a secret does not store or transmit its text.
- **Case study.** The supplied case study is retained as historical source documentation; its original author placeholders and prior testing claims are not new claims about this recreation.

## Structure

```
index.html              the whole site (HTML, CSS, JS)
docs/case-study.md      design case study
explorations/           hero direction mockups
tests/                  desktop and mobile browser checks
playwright.config.js    browser test configuration
```

## Credits

Supplied concept, art direction, illustrations, and original implementation are preserved. The supplied documentation credits Claude as the original design-to-code collaborator. This recreation does not assign authorship or introduce a license on behalf of the owner.
