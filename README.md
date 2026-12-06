# Science Books Publisher Website

A simple, responsive website for a science book publisher, built with plain HTML, CSS and JavaScript. No frameworks or build tools are required.

## Features
- Navbar, hero section, books catalogue, about section and contact form
- Filter books by subject (Physics, Chemistry, Biology, Maths)
- Prices shown in Indian rupees (Rs.)
- Basic contact form validation

## Project Structure
| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `style.css`  | Colors, layout and styling |
| `script.js`  | Book data, subject filter and form logic |

## How to Run
1. Download or clone this repository.
2. Open `index.html` in any web browser.

## How It Works
1. `index.html` defines the sections: navbar, hero, books, about and contact.
2. `style.css` styles the sections and lays out the book cards in a responsive grid.
3. `script.js` stores the books in an array. The `showBooks()` function loops through the array and creates a card for each book.
4. Clicking a subject button calls `showBooks("Physics")` (or another subject) and displays only the matching books.
5. The `sendMessage()` function checks that the name and email fields are filled in.

## Customization
- **Add or edit books:** change the `books` array at the top of `script.js`.
- **Change colors:** replace `#1b4fd6` in `style.css`.
- **Change the site name:** edit "Science Books" in `index.html`.

## Deployment
Host it for free with GitHub Pages: go to **Settings > Pages**, select the `main` branch and the `/ (root)` folder, then save.

## License
Free to use for learning purposes.
