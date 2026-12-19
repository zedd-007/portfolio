# Zaid Chikte — AI/ML & Full-Stack Portfolio

A dark-themed, responsive portfolio tailored to your AI/ML and Software Engineering CVs, structured cleanly so you can edit content and deploy in minutes.

## Folder Structure

```text
zaid-chikte-portfolio/
├── index.html          # Main layout & sections
├── css/
│   └── styles.css      # Custom animations, scrollbars, watermark headings
├── js/
│   ├── data.js         # <-- EDIT THIS FILE to update bio, resume, skills & projects
│   └── main.js         # Rendering logic, filters, modals & scroll-spy
└── assets/
    └── cv/
        ├── Zaid_Chikte_Graduate_AI_ML_CV.pdf
        └── Zaid_Chikte_Graduate_Software_Engineer_CV.pdf
```

## How to Customize

1. **Edit Content (`js/data.js`):** Update your bio, roles, resume cards, skills, project descriptions, and individual GitHub/demo links in one place.
2. **Add a Profile Photo:** Place your photo in `assets/profile.jpg` and replace the `<svg>` block in `index.html` (marked with a `TIP:` comment in the Hero section).
3. **Update CVs:** Replace the PDF files inside `assets/cv/` with newer versions keeping the same filenames (or update the paths in `js/data.js`).

## How to Run Locally

Open `index.html` directly in your browser, or run a local server in VS Code using **Live Server** (or `python -m http.server 8000`).

## Quick Deployment

- **Netlify:** Drag and drop the `zaid-chikte-portfolio` folder into Netlify Drop.
- **Vercel / GitHub Pages:** Push this folder to a GitHub repository and enable GitHub Pages (or import the repo in Vercel).
