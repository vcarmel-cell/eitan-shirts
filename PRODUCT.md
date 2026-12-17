# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS (single page, no build), hosted on GitHub Pages in its own public repo `vcarmel-cell/eitan-shirts` — same pattern as the user's other community pages.

## Users

Parents and families of Kibbutz/moshav Nitzanim's bar/bat-mitzvah year group ("קבוצת איתן"), opening a link shared in community WhatsApp groups, mostly on a phone, in the days before the closing event (Saturday). They want to see the items the kids designed and place an order (no payment on the page).

## Product Purpose

A one-page showcase of the shirts and hoodies designed by the graduating year group. Each product is shown with its image and details. Ordering happens on the page via a no-payment order form (products × model × color × size × qty, plus name/phone/notes), saved to Firestore; payment details are sent to families later (payment link pending). Proceeds join a donation the kids deliver themselves to the Safra Children's Hospital at Tel HaShomer (Sheba). Success = families see the items, feel the story, and click through to buy.

## Positioning

Not a shop: a community moment. The items are the kids' own designs, and the group's name and message carry a real story — the group named itself "קבוצת איתן" in 2025 as a hope for the return of Eitan Horn and all the hostages; now that they're home, the designs carry a message of return: home, security, belonging, stability, here in Nitzanim.

## Operating Context

- Shared via WhatsApp; opened on mobile in Hebrew (RTL).
- Tied to a community event on the coming Saturday: sports, refreshments, donation collection.
- Orders saved to Firebase project `matan-barmitzvah`, collection `eitan-orders`; organizers use admin.html (code-gated via Firestore rules) for a supplier summary, status, and CSV export.
- Payment: link to be added later.

## Capabilities and Constraints

- Single static page, Hebrew RTL.
- Product grid: image + name + details (price, sizes, colors, etc.) per item.
- Products: hoodie 65 ₪ (regular / zip), short tee 39 ₪ (cotton / dri-fit); colors per model: regular hoodie black, navy, gray, beige, bordeaux, sky blue, mocha, purple; zip hoodie black, navy, gray; cotton tee black, white, navy, gray, beige, lilac, sky blue, mocha; dri-fit tee the same minus mocha; sizes S–3XL, plus kids 6–18 on everything except the zip hoodie. Photos exist only for hoodie black/navy and tee white.
- Collects name, phone, notes; no payment data.

## Brand Commitments

- The opening text supplied by the user is binding copy (see index.html intro), used verbatim.

## Evidence on Hand

- Intro copy: provided by user.
- Product photos, names, prices, sizes, colors: **pending from user**. Placeholders must be clearly marked and never invent prices.
- No testimonials; none to be fabricated.

## Product Principles

1. The kids' work is the hero — designs first, commerce second.
2. The story is told with restraint and dignity; the hostage context is real, not a decorative theme.
3. Phone-first: one thumb, one scroll, one obvious buy action per item.
4. Never invent facts (prices, amounts raised, quotes).

## Accessibility & Inclusion

Hebrew RTL, readable by older family members on phones: large body text, strong contrast. Accessibility statement page required before launch (user's standard), plus privacy and terms pages and a favicon.
