<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/7ef6d718-c9bf-4395-ada3-95d3318f791b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to Vercel

Import this repository into Vercel and deploy with the default Node.js environment. The project is a Vite single-page app; [vercel.json](./vercel.json) configures the production build and serves the app entry point for client-side routes such as `/shop`, `/about`, and `/checkout`.
