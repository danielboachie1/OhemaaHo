# Ohemaa Ho — Static Website

Pure **HTML + CSS + JavaScript** version of the Ohemaa Ho resort site. No build step required.

## 📁 Files

```
ohemaa-ho/
├── index.html      ← The page structure (all sections)
├── styles.css      ← Design system, colors, layout, animations
├── script.js       ← Navbar, mobile menu, menu filter, cart, WhatsApp checkout
└── assets/         ← All 10 images
    ├── hero.jpg
    ├── bar.jpg
    ├── hotel.jpg
    ├── pool.jpg
    ├── rooftop.jpg
    ├── events.jpg
    ├── jollof.jpg
    ├── friedrice.jpg
    ├── tilapia.jpg
    └── cocktail.jpg
```

## ▶️ How to run

Just open `index.html` in any browser — that's it.

For a tiny local server (recommended so the Google Maps iframe behaves):
```bash
# Python
python3 -m http.server 8000
# then open http://localhost:8000
```

## 🎨 How to customise

- **Colors / fonts** → top of `styles.css` under `:root`. All colors use HSL so you can tweak hue/saturation/lightness easily.
- **Menu items / prices** → `MENU` array at the top of `script.js`.
- **WhatsApp number** → `WA_NUMBER` constant in `script.js` and `tel:` / `wa.me/` links inside `index.html`.
- **Text & sections** → straight HTML inside `index.html`.

## 🛒 Order flow

1. User clicks **+ Add** on any menu card.
2. A floating cart bubble appears bottom-right.
3. Clicking it opens a drawer with the order summary.
4. **Send order via WhatsApp** opens WhatsApp pre-filled with the order — they hit send and you get the message instantly.
