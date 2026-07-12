# Arjun Suresh — Portfolio

A modern, animated, dark-first personal portfolio built with React, Vite, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev      # start local dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Editing your content

Almost everything you'll want to change lives in one file:

`src/data/content.js` — your name, roles, tagline, resume link, About text, skills, experience, projects, achievements, certificates, email/GitHub/LinkedIn links.

Everything else (layout, animation, styling) is component-based and lives in `src/components/`.

## Adding your resume, photo & real links

- Drop your resume PDF at `public/resume.pdf` (already wired to the "Download Resume" button).
- Replace the initials placeholder in `src/components/Hero.jsx` with an `<img>` of your photo if you'd like.
- Update `github`, `demo`, and `certificateUrl` fields in `src/data/content.js` with your real project/certificate links.
- The contact form currently only shows a "sent" confirmation locally — connect it to a service like Formspree, EmailJS, or your own backend inside `src/components/Contact.jsx` (`handleSubmit`) to actually receive messages.

## Tech stack

- React 19 + Vite
- Tailwind CSS v4 (CSS-first `@theme` config in `src/index.css`)
- Framer Motion for animation
- React Icons

## Features

- Dark theme by default with a light mode toggle
- Glassmorphism cards, gradient accents (electric blue → purple), animated aurora background
- Typing effect in the hero, scroll-spy navbar, scroll progress bar, back-to-top button
- Custom cursor on desktop (auto-disabled on touch devices)
- Fully responsive, keyboard-focus visible, respects `prefers-reduced-motion`

## Deploying

The build output in `dist/` is static and can be deployed to Vercel, Netlify, GitHub Pages, or any static host.
