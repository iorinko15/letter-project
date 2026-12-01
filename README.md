# Christmas Letter Website

A small static website (HTML, CSS, vanilla JavaScript; no build step) for GitHub Pages.
A folded letter opens, is written one character at a time, asks Yes / No, and reveals a final screen.

## File structure

    christmas-letter-site/
    |-- index.html
    |-- styles.css
    |-- script.js
    |-- README.md
    |-- assets/
        |-- starry-background.png   <- ADD YOUR EXISTING FILE (not included)
        |-- gingham-ribbon-bow.png
        |-- striped-tape.png
        |-- gingham-star.png
        |-- denim-heart.png
        |-- push-pin-1.png

File names are case-sensitive on GitHub Pages.

## Edit the letter and final message

Open `script.js`. At the top, type between the backticks:

    const LETTER_TEXT = ``;
    const FINAL_MESSAGE = ``;

Line breaks are kept. Do not use a backtick, a backslash or `${` in your text.
Aim for about 300 words at most for the letter.

## Typing speed

Change `TYPE_DELAY_MS` in `script.js` (milliseconds per character, default 42).
At 42, 300 words (roughly 1,700 characters) takes a little over 70 seconds.

## Preview locally

Open `index.html` in a browser, or run `python -m http.server` in this folder and visit
http://localhost:8000. To try it on a phone, use your computer's local network address.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `styles.css`, `script.js` and the `assets` folder to the repository root.
3. Open **Settings**, then **Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose `main` and `/ (root)`, then save.
6. Wait for publishing to finish, then open the URL on a real phone and run through it.

Make the QR code only after the public URL is confirmed.

Anyone with the link can view the site, and your text is readable in `script.js`.
A public repository also shows it on GitHub. Bear this in mind for the meeting location.
