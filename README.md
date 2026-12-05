# Folded Invitation

Three folds, one afternoon together.

[Open the live demo](https://kiskiscat.github.io/folded-invitation/)

![Folded Invitation running in Chromium](docs/preview.png)

## Fold and deliver

Replace the meeting details, open the shareable invitation in a second tab and press Enter on the unfold button three times. Fold it again to replay the reveal.

## Run locally

Tested with Node.js 26.12 and pnpm 12.15. Run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [the local app](http://127.0.0.1:5312/). The app runs locally in the browser. The repository includes its visual assets.

## How it works

Three ordered fold parameters travel in the URL fragment. The receiver checks the number and length of fields before it displays the card. Start with [src/invitation.ts](src/invitation.ts).

## Checks

Codec tests cover punctuation, Unicode and truncated links. The browser opens the receiver view and unfolds it with Enter. Playwright runs the scenario at desktop width and at 375 pixels. Stop the development server before the browser check so its port is available.

```sh
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

`pnpm build` includes strict TypeScript checking. Individual component checks are in [tests](tests), and the browser journey is in [e2e/session.spec.ts](e2e/session.spec.ts).

## Scope

Anyone with the URL can read its details. Editing the original produces a different link.

Vue 3 · Vite · TypeScript. The heading typeface is Instrument Serif, distributed locally under the [SIL Open Font License](public/fonts/OFL.txt). Code style follows selected naming and typing conventions from the [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html).
