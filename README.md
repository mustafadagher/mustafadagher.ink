# mustafadagher.ink

An Arabic-first author website, with an English translation. The site is made of static files and can be served directly by GitHub Pages; no build step is needed.

To publish it, choose the branch containing the site and the `/ (root)` folder under **Settings → Pages → Build and deployment**.

The homepage shows the bio and a cropped, optimized portrait in `assets/portrait.jpg`. A close-up of the same portrait is used for the site favicon (`favicon.ico`). Text is Arabic by default; English translations are stored in `data-en` attributes. The language switch also updates image descriptions and page direction.

The blog menu item opens WordPress in a new tab. `blog.html` redirects older links there. The recordings page (`performances.html`) lists poems, stories and interviews. Each item has a `data-category` (`poetry`, `storytelling` or `interviews`), `data-language` (`ar` or `en`) and `data-date` (`YYYY-MM-DD`). Category buttons and language/year dropdowns work together to show matching items. Clickable tags beneath each title set the corresponding filter; date tags filter by year. The recording language is separate from the site's display language. When adding recordings, keep their metadata, tags and available year options consistent. Videos use an embedded YouTube player, with a direct YouTube link as an alternative.

The book cover is saved in `assets/book-cover/`: `original.jpg` is the full-size image (1254×1932), and resized copies named by width (160, 320, 480 and 800 pixels). The books page uses `srcset`, so browsers load the size that fits the screen. The excerpt stays in Arabic in both language views. The publisher links on the home and books pages open the book's Qayym product page in a new tab, and the Goodreads link also opens in a new tab.

Typography uses Noto Naskh Arabic and Source Serif 4 for text, with IBM Plex Sans Arabic and Source Sans 3 for navigation and forms. Fonts load from Google Fonts, with local serif and sans-serif fallbacks.

The contact form opens the visitor's email app with a prepared message. GitHub Pages does not process or send form submissions.
