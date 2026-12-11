# Markbit website

Static landing page for [Markbit](https://github.com/NURULLAHTURGUT/markbit). No build step:
open `index.html` in a browser, or publish the folder with GitHub Pages, Netlify, or Vercel.

| Path | Contents |
| --- | --- |
| `index.html` | Page markup and copy |
| `styles.css` | Design tokens, layout, and motion |
| `main.js` | Interactions: tab tour, runnable code demo, link graph, command palette, dot backdrop, AI modes, logo marquee |
| `i18n.js` | Language menu and the English source text for translations |
| `i18n/<code>.js` | One translation per language; only the visitor's language is downloaded |
| `assets/img/` | Generated art: ink illustrations (`ink-*.webp`), wallpapers (`wall-*.webp`), social card (`og.jpg`) |
| `assets/app/` | App screenshots from `everything/assets/onboarding` |
| `assets/logos/` | Service logos from `everything/assets/brands` |
| `_art-source/` | Full-size PNG originals of the generated art. Not referenced by the page; leave it out when deploying. |

## Languages

The page ships in 16 languages: English, Turkish, German, French, Spanish, Portuguese,
Italian, Dutch, Polish, Russian, Arabic (right to left), Hindi, Simplified Chinese,
Japanese, Korean, and Indonesian.

- The language is the visitor's saved choice (`localStorage` key `markbit-lang`), otherwise
  the first match in the browser's languages, otherwise English.
- Page text is matched by its English wording against the source table in `i18n.js`, so
  `index.html` needs no extra attributes. When you change an English sentence in
  `index.html` or `main.js`, change the same sentence in `i18n.js`, then update that key in
  every `i18n/<code>.js` file. A key missing from a translation falls back to English.
- Translations may use `<a>` without attributes: links keep their original targets.
- To add a language, add it to `LANGS` in `i18n.js` and to the list in the inline script in
  `<head>`, then create `i18n/<code>.js` with the same keys.
- Sample app content (notes, code, the floating cards, the palette) stays in English on purpose:
  it mirrors the app screenshots and the demo video.
