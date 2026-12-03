# Cyfrowe Design System

A design system for **Cyfrowe.pl** — Poland's largest specialist photography & video
e‑commerce store. Cyfrowe sells cameras, lenses, drones, lighting and accessories
(~23 000 products, ~400 brands) online and through stationary salons in Warszawa,
Gdańsk, Poznań and Katowice. Beyond the shop it runs adjacent services: **Cyfrowe.rent**
(equipment rental), **Pro Video**, a B2B/“for business” offer, photo services, courses,
and a used-gear buy‑back programme.

This system captures Cyfrowe's storefront visual language: a clean, square-cornered,
red‑accented utilitarian commerce UI built on **Lato** and **Font Awesome**, tuned for
dense product listings and trust-building merchandising.

## Sources

The system was reconstructed from the company's own materials (do not assume the reader
can open these — they are recorded for provenance):

- **Codebase:** `cyfrowe-sylius/` — the production storefront, **Sylius 1.14 / Symfony 6.4**,
  Vue 3 + SCSS frontend. The authoritative source for tokens and component styling is
  `assets/shop/scss/` — especially `abstracts/variables/_colors.scss` (the full colour
  system), `base/_global.scss`, `base/_titles.scss`, and the `components/` partials
  (`_button.scss`, `_text-input.scss`, `_select.scss`, `_price.scss`, `_promotion-label.scss`,
  `_breadcrumbs.scss`, `_tooltip.scss`, …). Twig templates under
  `templates/bundles/SyliusShopBundle/` describe screen structure; Polish copy lives in
  `translations/messages.pl.yaml`.
- **Figma:** “CF components.fig” — a component library (Button, Checkbox, Radio, Select,
  TextField/Textarea, Alert, Breadcrumbs, Header, Footer, Logo, PriceDiscount, list items)
  with variant axes for size/state/colour. Used to confirm the component inventory and
  states. Where the Figma and the SCSS disagreed, the **SCSS values won** (it is the live
  product).

The root token value of note: the storefront sets `html { font-size: 10px }`, so its `rem`
values equal px ÷ 10. Tokens here are expressed in **px** for portability.

---

## CONTENT FUNDAMENTALS

How Cyfrowe writes — this is a Polish-language brand and copy should be Polish unless a
mock specifically needs English.

- **Language:** Polish. Złoty prices formatted `4 299,99 zł` (space thousands separator,
  comma decimal, grosze + “zł” set small). Dates and addresses Polish.
- **Address form:** informal singular **“Ty”** — *“Czego szukasz?”, “Dodaj do koszyka”,
  “Sprawdź dostępność”, “Wybierz swój zestaw”*. Warm and direct, never corporate-formal.
- **Tone:** enthusiastic, expert, reassuring — a shop run by photography enthusiasts.
  Leans on trust and credentials (*“Ponad 20 lat doświadczenia”, “97% pozytywnych opinii”,
  “54 pasjonatów w zespole”*). Promotions are energetic (*“Cashback Canon, Sony i inne
  promocje”, “Im więcej kupujesz, tym więcej zyskujesz – proste!”*).
- **Casing:** sentence case for headings and buttons (not Title Case, not ALL CAPS).
  Category nav items are capitalised single words (*Aparaty, Obiektywy, Drony*).
- **Microcopy is concrete and benefit-led:** *“Wysyłka w 24h”, “Darmowa dostawa od 200 zł”,
  “30 dni na zwrot”, “Na zamówienie 3–5 dni”, “Cena najniższa z 30 dni”* (Omnibus).
- **Emoji:** none. The brand uses Font Awesome icons, never emoji.
- **Vibe:** trustworthy specialist retailer — part price-driven (cashback, raty, leasing,
  outlet), part expert advisor (doradztwo, kursy, blog, eksperci).

---

## VISUAL FOUNDATIONS

- **Colour:** white-dominant, near-black text (`#525252` body, `#000` titles), broad neutral
  gray ramp. **Red `#dd0031`** is the single hero accent — primary buttons, promotions, the
  “Kategorie” block, sale energy. **Turquoise `#00b7d1`** is secondary (highlights,
  secondary buttons, info). **Yellow `#eee800`** = sale labels + star ratings; **green
  `#4caf50`** = availability/positive; **purple** = “recommended”. Merchandising tints
  (sale/new/recommended) are soft pastels behind bold black text.
- **Type:** **Lato** only (Regular 400 / Bold 700, with Light 300 + Black 900 for display).
  Headings are bold, `line-height: 1.2`. Body 15px desktop / 13px mobile, `line-height: 1.5`.
  No letter-spacing tricks. Prices use a distinctive split layout: big integer, small stacked
  grosze + “zł”.
- **Corners:** **square.** Cards, inputs, buttons and images all have 0 radius. The *only*
  rounding is fully‑pill merchandising labels / discount badges (`50px`) and circular
  icon buttons (`50%`). This sharpness is the most recognisable trait of the UI.
- **Borders:** hairline. Inputs use a **1px outline** (offset inward) that thickens to a
  **2px outline in `--color-text`** on focus, red on error. Buttons carry their border as
  an **inset box-shadow** (1px → 2px on hover) so hover never shifts layout.
- **Shadows:** soft and sparing. Header `0 0 12px rgba(0,0,0,.12)`, dropdowns
  `0 6px 12px`, cards a faint `0 0 12px rgba(0,0,0,.08)` on hover (resting cards use a 1px
  inset hairline instead of a shadow). No heavy drop shadows, no neumorphism.
- **Backgrounds:** flat. Page background is `#f2f2f2` (gray‑50); content sits on white.
  Hero banners are the one place for imagery / dark photographic gradients. No decorative
  textures, no purple gradients, no glassmorphism.
- **Motion:** quiet and utilitarian. `200ms ease-in` on background / colour / box-shadow;
  dropdown chevrons rotate; product photos zoom ~4% on card hover. No bounces, no springs,
  no infinite loops. Respect `prefers-reduced-motion`.
- **Hover/press:** buttons lighten to the `*-hover` token and thicken their inset border;
  links darken grey → black; nav and icon actions darken to title colour; cards raise a
  soft shadow.
- **Layout:** centred container, max width **1366px**, gutter **15px**. Dense product grids
  (3–5 across). Sticky header. Spacing follows a loose 6px rhythm (6/9/12/15/18/24/30/42).
- **Imagery:** product shots are on pure white, contained (never cropped), centred. Brand /
  partner / payment / courier marks are real SVG/WebP logos, shown small and monochrome-ish.

---

## ICONOGRAPHY

- **Icon system:** **Font Awesome 6** is the storefront's icon font (the production app
  licenses **FA 6 Pro**, both Regular and Solid weights, plus some Sharp). Icons are used
  heavily for utility actions (search, cart, heart/wishlist, user), availability, delivery,
  navigation chevrons (`fa-angle-right`), and service tiles.
- **In this system:** because FA Pro is licensed, the cards and UI kit load **Font Awesome 6
  Free** from CDN (`cdnjs … /font-awesome/6.5.2`). The `--font-icon` token still points at
  `'Font Awesome 6 Pro'` with a Free fallback. **Substitution flag:** a handful of Pro-only
  glyphs won't render in Free — if you need exact parity, drop the licensed FA Pro webfonts
  into `assets/fonts/` and add their `@font-face`. *(See CAVEATS.)*
- **Brand / payment / courier marks:** real vector assets, copied into `assets/` —
  `assets/payments/` (Visa, Mastercard, Autopay, Santander, raty, leasing, BLIK-style),
  `assets/couriers/` (DPD, InPost, Poczta Polska, store pickup), `assets/brands/` (Canon,
  Nikon, Sony, Fujifilm, DJI, Leica, Profoto, Sigma partner logos), `assets/awards/`
  (Trusted Shops, Laur Konsumenta, Dobra Marka, Koszyk Roku), `assets/usp/` USP + stats
  icons. Use these directly — do **not** redraw them.
- **No emoji, no unicode-glyph icons.** Always Font Awesome or a real asset.

---

## INDEX

**Root**
- `styles.css` — global entry point (import this one file). Lists `@import`s only.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `fonts.css` (@font-face), `base.css` (reset).
- `assets/` — `fonts/` (Lato), `logo/`, `payments/`, `couriers/`, `brands/`, `awards/`, `usp/`, plus `placeholder.svg`, `cart.svg`.
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.

**Components** (`components/<group>/` — each is `<Name>.jsx` + `.d.ts` + `.prompt.md`, with one `@dsCard` HTML per group)
- `buttons/` — **Button** (variants, sizes, icon, loading, disabled)
- `brand/` — **Logo** (inline SVG wordmark)
- `commerce/` — **Price**, **PriceOld**, **PriceDiscount**, **PromotionLabel**, **Rating**, **ProductCard**
- `forms/` — **TextField**, **Textarea**, **Select**, **Checkbox**, **Radio**, **CheckboxListItem**, **RadioListItem**
- `feedback/` — **Alert**, **Spinner**, **Tooltip**
- `navigation/` — **Breadcrumbs**, **Link**

Mount in card/kit HTML via `const { Name } = window.CyfroweDesignSystem_7dee56` after loading `_ds_bundle.js`.

**UI kit** (`ui_kits/storefront/`)
- `index.html` — interactive storefront: Home → Listing → Product, with working add‑to‑cart toast and screen switcher.
- `Header.jsx`, `Footer.jsx`, `HomePage.jsx`, `ListingPage.jsx`, `ProductPage.jsx`, `data.js` (fake catalogue).

**Other**
- `SKILL.md` — Agent-Skill manifest for using this system in Claude Code.

---

## CAVEATS

- **Font Awesome Pro → Free substitution.** The real shop uses FA 6 **Pro**; this system
  uses FA 6 **Free** from CDN. Most icons match; a few Pro-only glyphs may differ. Provide
  the FA Pro webfonts if exact parity matters.
- The UI kit catalogue, prices and product photos are **illustrative placeholders** (simple
  generated camera silhouettes), not real Cyfrowe product data.
- No slide template was provided, so no deck samples were created.
