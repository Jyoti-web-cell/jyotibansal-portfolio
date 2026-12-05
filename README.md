# Jyoti Bansal — Personal Portfolio (Version 2)

A responsive Next.js portfolio focused on Integration Architecture, Data Modernisation, AI and Enterprise Automation.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add your profile photograph

Copy your chosen professional portrait into the `public` folder and name it exactly `jyoti-profile.jpg`. Use a clear, high-resolution portrait with your face visible; a vertical image works best. The About section is already wired to this file.

## Before publishing

1. Confirm all biography and project descriptions accurately reflect your public experience.
2. The contact link currently uses `jyoti.bansal@blocktxm.com`; confirm this is the address you want publicly displayed.
3. Check availability and register `jyotibansal.tech` with a domain registrar.
4. Update `metadataBase` in `app/layout.tsx` if you select another domain.
5. Keep client names, credentials, data models and confidential implementation details out of public case studies.

## Update the live Vercel site

1. Replace the files in your existing GitHub repository with this version (or copy the updated `app` folder into your repo).
2. Add `public/jyoti-profile.jpg`.
3. Commit and push to the `main` branch.
4. Vercel should automatically build and deploy the new commit.

## Deploy manually

Import the GitHub repository into Vercel, use the Next.js preset, and deploy.
