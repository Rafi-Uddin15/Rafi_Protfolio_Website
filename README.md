# Rafi Uddin: portfolio website

Personal site listing my research projects, publication, experience and CV. Built with Next.js
(App Router) and React; the contact form posts to `app/api/contact/route.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Layout

```
app/          page, layout, global styles, contact API route
components/   page sections (Hero, About, Projects, Experience, Skills, Achievements, Contact)
public/       profile photo, certificates and CV served by the site
```

Project descriptions in `components/Projects.tsx` summarise each repository's README; the numbers
there come from those repositories' committed results.
