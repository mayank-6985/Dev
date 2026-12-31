# Dev — Software Engineer Portfolio (React + Vite)

A modern, responsive personal portfolio built with **React 19**, **Vite 6**, **Lucide Icons**, and custom CSS design tokens.

## Privacy & Profile Details

- **Name:** `Dev`
- **Email:** `devvv@gmail.com`
- **Employer:** Anonymized (`Anonymous, Rajkot`) — company name omitted throughout the app and printable resume

## Project Structure

```text
├── index.html                    # Vite HTML entry
├── package.json                  # React & Vite scripts and dependencies
├── vite.config.js                # Vite configuration
├── public/
│   └── favicon.svg               # Monogram favicon
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # Root layout, modals, theme & scroll state
    ├── data/
    │   └── portfolioData.js      # Centralized portfolio content (edit here)
    ├── hooks/
    │   ├── useTheme.js           # Persisted dark/light theme hook
    │   ├── useClipboard.js       # Copy-to-clipboard with toast state
    │   ├── useScrollSpy.js       # Active nav highlighting & scroll progress
    │   └── useReveal.js          # Scroll reveal IntersectionObserver hook
    ├── components/
    │   ├── Header.jsx            # Sticky navbar, theme toggle, Resume button & mobile drawer
    │   ├── Hero.jsx              # Hero section & quick contact actions
    │   ├── HeroConsole.jsx       # Tabbed Overview / Stack / Career profile card
    │   ├── About.jsx             # Summary, pillars & grounded highlights
    │   ├── Skills.jsx            # Filterable technical skill matrix
    │   ├── Experience.jsx        # Anonymized vertical career timeline
    │   ├── Projects.jsx          # Filterable project showcase grid
    │   ├── ProjectMockup.jsx     # Custom theme-aware UI/architecture mockups
    │   ├── ProjectModal.jsx      # Portal-based project case study modal
    │   ├── Education.jsx         # BCA education card
    │   ├── Contact.jsx           # Direct contact cards & validated mailto/copy form
    │   ├── ResumeModal.jsx       # Portal-based printable A4 CV preview
    │   ├── Footer.jsx            # Minimal footer
    │   ├── SpotlightCard.jsx     # Pointer-tracking spotlight hover surface
    │   └── Toast.jsx             # Accessible feedback pill
    └── styles/
        └── global.css            # Dark/light theme tokens, responsive layout & A4 print CSS
```

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

To update any content later, edit `src/data/portfolioData.js`.
