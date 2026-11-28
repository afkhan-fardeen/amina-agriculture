# Amina Agriculture Est. — website

One-page bilingual (EN / AR, RTL) site. Next.js App Router · TypeScript · Lenis smooth scroll.

```bash
npm install
npm run dev      # http://localhost:3000   (?lang=ar for Arabic, ?nolenis=1 to disable smooth scroll)
npm run build && npm start
```

- `app/globals.css` — all styling (design tokens at the top, `:root`)
- `lib/i18n.ts` — every EN/AR string; add a key to both languages and render it with `<T k="key" as="p" />`
- `components/` — one file per section; `Behaviors.tsx` holds Lenis, parallax and reveal-on-scroll
- `public/assets/` — images and logo mark
- WhatsApp / phone / email links are in `Header`, `Hero`, `Contact`, `Footer`, `WhatsAppFab`
