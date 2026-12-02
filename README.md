# Ragamayi Pilli – Personal Portfolio

Live interactive resume and developer portfolio website for **Pilli Ragamayi** (Full-Stack Developer), built with React, Vite, Tailwind CSS, and deployed on Vercel.

## Features

- **Centralized Resume Data (`src/data/resumeData.js`)**: Single source of truth driving all website sections and the generated portfolio PDF.
- **Original & Formatted Resume PDFs**:
  - Original uploaded resume preserved untouched at `public/resume.pdf`.
  - Auto-generated portfolio PDF created on build at `public/ragamayi-pilli-portfolio-resume.pdf`.
  - Clean `@media print` resume stylesheet via the **Print Resume** button.
- **Complete Portfolio Sections**: Hero, About Me, Technical Skills, Professional Experience Timeline, Personal Projects (with Details modal), Education, Certifications, Contact Form, and Custom 404 Page.
- **Light & Dark Modes**: Persisted theme toggle with no flash on initial load.
- **Contact Endpoint (`api/contact.js`)**: Vercel Serverless Function supporting Resend (`RESEND_API_KEY`) or SMTP (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) with validation, honeypot spam protection, and honest `mailto:` fallback when mail env vars are not configured.

## Project Structure

```text
ragamayi-portfolio/
├── api/
│   └── contact.js
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── resume.pdf
│   └── ragamayi-pilli-portfolio-resume.pdf
├── scripts/
│   └── generate-portfolio-assets.mjs
├── src/
│   ├── assets/
│   │   ├── profile/
│   │   └── projects/
│   ├── components/
│   ├── data/
│   │   └── resumeData.js
│   ├── pages/
│   ├── sections/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Local Installation & Development

```bash
git clone https://github.com/RagamayiSravan/Portfolio.git
cd Portfolio
npm install
npm run dev
```

## Updating Resume Content

1. Edit `src/data/resumeData.js` to update personal info, summary, skills, experience, projects, education, or certifications.
2. To add a profile photograph, place it inside `src/assets/profile/`, import it in `src/data/resumeData.js`, and assign it to `personal.profileImage`.
3. Run `npm run build` (which automatically executes `npm run generate:pdf` to refresh `public/ragamayi-pilli-portfolio-resume.pdf`).
4. Never overwrite `public/resume.pdf` unless you intentionally want to replace the original PDF.

## Production Build & Lint

```bash
npm run lint
npm run build
npm run preview
```

## Deployment on Vercel

1. Push this repository to GitHub (`https://github.com/RagamayiSravan/Portfolio`).
2. Import the repository in [Vercel](https://vercel.com) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
3. Optional: Configure `RESEND_API_KEY` (or `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) and `CONTACT_TO_EMAIL` in Vercel Project Settings -> Environment Variables to enable server-side contact form email delivery.
4. Deploy to production.
