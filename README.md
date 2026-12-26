# True Colours Decorating & Property Maintenance

Draft website for a Jersey decorating and property maintenance firm in St Helier. Plain HTML, Tailwind 3 and one small script. No CDNs.

**Pages:** Home, Exteriors, Interiors, Repairs, Cherry picker, Our work, About, Contact, plus thanks and 404.

## Do this first: switch the form on

The quote form is **off** in this draft. It checks what's typed, then says it isn't switched on and nothing was sent. The build reads the address from an environment variable, so no team email is kept in the code. To turn it on, run this with your own address, then commit and push:

```
npm install
FORM_EMAIL=you@example.com npm run build
```

Every later build needs `FORM_EMAIL` set too, or the form goes off again. The address will then be visible in `contact/index.html`, as with any FormSubmit form. The first message sent triggers FormSubmit's activation email.

## Brand

| Name | Hex | Sampled from | Used for |
|---|---|---|---|
| Brand | `#044688` | Logo, bottom of the COLOURS lettering | Full-width bands, menu, icons |
| Action | `#0667b9` | Logo, middle of the brush stroke | Call, message, send, links |
| Spray | `#8cc8f5` | Tint of the logo stroke | Lines and marks on dark grounds |
| Ink | `#1f252b` | Logo charcoal `#353c44`, darkened | Text, footer |
| Mist | `#e9eef3` | Logo silver, tinted | Second background |
| Adelphi | `#1d3f43` | The Adelphi, wall in shade | The paint-it-yourself section |
| Navy, charcoal, plum, moss, sea green | in `src/pages.mjs` | Finished jobs in the photos | Page heroes and the stripe under each job. Matched by eye, not paint references |

**Font:** Encode Sans (variable, self-hosted, OFL licence in `assets/fonts`). Wide and heavy for headings, normal for text.

**Motif:** the dry brush stroke in the logo. It makes the section edges, the ends of photos, the tile labels, the job stripes, list marks, link marks, the button hover, the page change, the line drawing on blue bands and the 404 page. On the home page the logo's own brush paints The Adelphi from grey to green.

**Logo:** the house, brush and TRUE COLOURS lettering were redrawn as SVG by tracing the 960px profile picture (`images/brand/logo.svg`, plus an all-white version). Not a new logo. The round frame, small print and icons are left off because they can't be read at header size. `mark.svg` is a simplified roof and stroke for the browser tab.

## Editing

- Words: `src/pages.mjs`
- Phone, email, address, web address: top of `src/site.mjs`
- Colours: `tailwind.config.js`. Styles: `src/input.css`
- Then `npm install` once and `npm run build` (with `FORM_EMAIL`, see above)

## Stock photos to swap

Everything else is the business's own photo from the pack. Details in `images/stock/credits.json`.

| File | Page |
|---|---|
| `stock/roller-blue` | Home, closing section |
| `stock/carpenter-hands` | Repairs, Carpentry |
| `stock/brush-white` | About, review section |
| `stock/roller-tray` | Contact, top photo |

## Assumptions to check with the owner

- **Name:** the page says "Property Maintenance", the logo says "Property Development". The site uses the page name.
- Chris runs the business and answers the phone (from posts signed Chris and "call Chris").
- They work across all of Jersey. The pack only gives St Helier.
- Quotes are free (from their "books are open" posters).
- Cherry picker rental is still offered. We don't know the working height, price, or whether an operator comes with it.
- The "How an outside job goes" steps, and what's listed under each service, describe a normal job of that kind.
- The So Bar "before" photos are matched to So Bar by the room, not by a caption. The tree mural is shown there as a feature wall, without saying who hung it.
- The media wall was built by WoodWorkx Construction, and the pond platform and garden steps by Riverwood Construction. The site says so.
- Happy for the other firms, the pubs and the Royal Court to be named, and for the team photo to be used.
- The Adelphi "before" photo was straightened and cropped to line up with the "after". Nothing was painted in or removed.

**Left out:** hiring posts and the January vacancies event, "slots available" posts, the cartoon posters, storm warning, festive messages, follower numbers. The pack also lists an email for WoodWorkx, which is a different firm, so it isn't used. No opening hours, prices or reviews were in the pack.

## Going live: checklist

- [ ] Replace the placeholder review card on About with real reviews, or remove it
- [ ] Swap the four stock photos for the client's own where they have them
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30 to £40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name, connect this repo to Cloudflare Pages (production branch `main`, no build command, output = repo root) and add their domain
- [ ] Change `url` in `src/site.mjs` to the real domain and run the build (updates canonical, share tags, JSON-LD, sitemap and the form's return page)
- [ ] Build with the client's address in `FORM_EMAIL` in place of the team's, and activate FormSubmit
- [ ] Confirm phone and email, and get the client to sign off the services wording and the assumptions above
- [ ] Optional: transfer the repo to the client's own GitHub

Built from the Facebook pack in `_fb-pack/`, which is not published on the live site.
