# 👑 ALL HAIL QUEEN ILHAME

The official website of Her Majesty Queen Ilhame, Supreme Leader of All Cats,
elected June 25 by a vote of 1,000,000,000 to 1. (The 1 was a dog.)

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173

Add `?party` to the URL (http://localhost:5173/?party) to preview
**coronation day mode** — it turns on automatically at midnight on June 25.

## Make it personal (do this!)

All the jokes live in one file: **`src/content.js`**

- Rename the cat ministers after your friends / her pets
- Add inside jokes to `ROYAL_FACTS` (the Royal Wisdom button)
- Edit `FOOTER_PS` — the one sincere line on the site
- Add headlines to the news ticker

**👑 Her real cat:** drop a photo of her actual cat at `public/queen.jpg`
(roughly square works best) and it automatically becomes the official royal
portrait. Until then, a hand-picked grey green-eyed stand-in holds the throne.

Secret: clicking the 👑 crown in the hero **5 times** unlocks a hidden message.

## Sounds

- **🎺 ROYAL ANTHEM** (bottom-right) — Happy Birthday performed by a real cat:
  one meow recording, pitch-shifted note by note.
- Clicking the crown meows. The oath ticks and gets stamped. Everything can be
  muted with the 🔇 button (remembered between visits).
- Meow recording: [“Meow of a Siamese cat”](https://commons.wikimedia.org/wiki/File:Meow_of_a_Siamese_cat_-_freemaster2.wav)
  — public domain (CC0), via Wikimedia Commons, bundled as `public/meow.wav`.

## Put it online before June 25

The easiest options (all free):

1. **Netlify Drop** — run `npm run build`, then drag the `dist/` folder onto
   https://app.netlify.com/drop — done, you get a link to send her.
2. **Vercel** — `npm i -g vercel`, then run `vercel` in this folder.
3. **GitHub Pages** — push the repo, then use any Vite + Pages guide
   (set `base` in `vite.config.js` to your repo name).

Cat photos come from [cataas.com](https://cataas.com) (random each visit). If
the API is ever down, portraits gracefully fall back to "PORTRAIT CLASSIFIED."
