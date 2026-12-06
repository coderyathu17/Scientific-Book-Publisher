# Meridian Press – Scientific Book Publisher Website

Ek simple static website (HTML + CSS + JavaScript), kisi framework ya build tool ki zarurat nahi.

## Files
| File | Kaam |
|------|------|
| `index.html` | Page structure (hero, catalogue, about, manuscript form, footer) |
| `style.css` | Poora design, responsive layout |
| `script.js` | Book data, subject filter, search, form validation, mobile menu |

## Run kaise kare
1. Folder download karo.
2. `index.html` ko browser me double-click karke kholo.
   Ya local server: `python3 -m http.server 8000` aur `http://localhost:8000` kholo.

## Features
- Subject-wise filter aur title/author search
- Book covers CSS se bane hain (images ki zarurat nahi)
- Manuscript submission form with validation
- Mobile responsive, keyboard focus visible, reduced-motion support

## Customize karna
- **Books badalna:** `script.js` me `BOOKS` array edit karo (`title`, `author`, `subject`, `price`).
- **Subjects / colors:** `SUBJECTS` aur `COLORS` objects `script.js` me.
- **Theme colors:** `style.css` ke upar `:root` variables.
- **Name aur contact:** `index.html` me "Meridian Press" aur footer replace karo.

## Note
- Form abhi sirf demo hai, data kahin send nahi hota. Real use ke liye backend ya Formspree jaisi service ko `<form action="...">` se jodo.
- Fonts Google Fonts se aate hain; offline me fallback fonts dikhte hain.

## Deploy
Folder ko GitHub Pages, Netlify ya Vercel par upload kar do.
