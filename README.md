# Vishal Dhanasekaran – Portfolio

React, TypeScript and Tailwind CSS (Vite).

## Run
    npm install
    npm run dev      # local development
    npm run build    # type check + production build into dist/

## Contact form
1. Get a free access key at https://web3forms.com using your email address.
2. Copy `.env.example` to `.env` and paste the key.
3. On your host, add the same variable `VITE_WEB3FORMS_ACCESS_KEY`, then rebuild.
4. Send a test message and confirm it arrives.

Without a key the form opens the visitor's email app. The key is designed to be public
(it appears in the built site), so it is not a secret.

## Deploy
Vercel or Netlify: import the GitHub repository, build command `npm run build`, output folder `dist`.

## Edit content
Most text is in `src/data/portfolio.ts`. The About, Hero and Leadership wording is in those components.
To update the CV, replace the PDF in `public/` and keep the same filename.
