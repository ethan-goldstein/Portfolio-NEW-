# ethangoldstein.dev

The portfolio of **Ethan Goldstein**, software engineer.

**Live site:** [ethangoldstein.dev](https://ethangoldstein.dev)

## The idea

Everything is made of dots. One field of about 27,000 of them draws the opening, forms the name, then becomes the slow ribbon behind every page. Project videos form out of dots too, and come apart again when you pick another one.

| Page | What it is |
|---|---|
| **Home** | Name, role, one sentence. No scrolling. |
| **Projects** | Every project in one list, with the picked one's video, best number and links. Click, arrow keys or swipe. |
| **/projects/name** | One page per project: the full story, the numbers and the film if there is one. |
| **Experience** | Jobs and school on the left, details on the right. |
| **About** | README (who I am and how I work), Toolkit and Interests. |
| **Resume** | The PDF, with a download button. |
| **Contact** | Email and links. |

## How it works

- **`src/dots/field.js`**: the dots behind the page. Raw WebGL2, no library. Each dot's position is worked out on the GPU from its row and column.
- **`src/dots/DotMedia.jsx`**: the video effect. The dots draw the project's picture, run together into a ring of gold, and the ring opens onto the real `<video>`.
- **`src/dots/glyphs.js`**: every picture the dots can draw. `glyph` in `data.js` picks one by name.
- **`src/dots/DotPicture.jsx`**: a spot on a page for one of those pictures (Interests, Experience, project pages).
- **`src/content/data.js`**: every word on the site.
- **`src/content/meta.js`** and **`scripts/pages.mjs`**: the build writes a real HTML file for every page, with its own title, description and preview picture, plus a sitemap.
- With reduced motion switched on, or without WebGL, everything still shows and works. It just skips the dots.

## Changing things

- **Words, projects and jobs**: `src/content/data.js`.
- **Pictures and videos**: put the file in `public/assets/` and name it in `data.js` with `asset('file.mp4')`. Keep pictures under about 500 KB.
- **Resume**: replace `src/assets/ethan-goldstein-resume.pdf`, and `src/assets/resume-page.jpg` with a picture of the page. The build gives the PDF a new address each time, so nobody gets an old copy.

## Stack

React 18, Vite 5, React Router, WebGL2. GitHub Actions to GitHub Pages. Type is Anybody and Mona Sans.

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # production build to dist/
npm run preview  # serve the production build
```

Every push to `master` deploys through `.github/workflows/deploy.yml`.

## License

[MIT](LICENSE)
