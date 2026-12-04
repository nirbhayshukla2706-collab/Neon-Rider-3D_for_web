<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/d2db27ab-6455-4c9e-bfd6-05d74d5ba93c

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Host for Free on GitHub Pages

> **Important:** Do **not** set GitHub Pages folder to `/ (root)` — the root `index.html` is a Vite source file and will show a blank white page. Use **`/docs`** or **GitHub Actions** instead:

### Easiest Method (Works even with GitHub Web Upload)
1. Upload/push this project to your GitHub repository (make sure the `docs/` folder is included).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/docs`**, then click **Save**.
5. Your game will go live at `https://<your-username>.github.io/<your-repo-name>/`.

*(Whenever you update source code later, run `npm run build:pages` to refresh `docs/` before pushing, or set **Source → GitHub Actions** so `.github/workflows/deploy.yml` builds automatically on every push.)*
