# Faizan Zafar — AI Automation Portfolio

A responsive, dark 3D-inspired portfolio built with plain HTML, CSS and JavaScript. No build tools or frameworks are required.

## Files
- `index.html` — page structure and content
- `style.css` — design, layout, colors, animation and responsive styles
- `script.js` — navigation, reveal animations, 3D tilt, project popups and contact form
- `assets/profile-placeholder.svg` — fallback image if your portrait is not added

## Add your photo
1. Open the `assets` folder.
2. Upload your professional portrait.
3. Rename the image to **faizan.jpg** (lowercase).
4. Keep it inside `assets/`, so the path is `assets/faizan.jpg`.

The hero portrait automatically falls back to `profile-placeholder.svg` if `faizan.jpg` is missing.

## Update your contact details before publishing
Open `index.html` and replace:
- `hello@faizanzafar.com` with your real business email in both the contact links and email button.
- `https://www.linkedin.com/in/mrfaizan-ai/` if your LinkedIn URL changes.

The contact form currently opens the visitor's default email application with the form details pre-filled. It does not send or store messages by itself. To receive submissions without the visitor opening an email app, connect a form backend or automation endpoint.

## Publish with GitHub Pages
1. Open your GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the complete `assets` folder to the repository root.
3. Make sure the main page is named exactly `index.html`.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select your main branch (often `main`) and folder `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages settings.

## Customize the theme
At the top of `style.css`, edit the CSS variables in `:root`. The current palette uses near-black/navy, purple, pink, blue, muted red and orange accents.

## Important
The project cards are illustrative concepts, not claims of completed client deployments. Replace them with real demos, screenshots, repositories or case studies as your work becomes available.
