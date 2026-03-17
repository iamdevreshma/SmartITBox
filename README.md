# SMART ITBOX — React.js Clone

A pixel-perfect React.js clone of [smartitbox.in](https://www.smartitbox.in/) built with React 18, Redux Toolkit, React Router v6, and plain CSS.

## Project Structure

```
smartitbox/
├── public/
│   └── index.html
├── src/
│   ├── App.js                    # Root router & layout
│   ├── index.js                  # Entry point + Redux Provider
│   ├── styles/
│   │   └── global.css            # CSS variables, resets, shared utilities
│   ├── store/
│   │   └── index.js              # Redux store (ui, auth, contact slices)
│   ├── components/
│   │   ├── Navbar.js / .css      # Responsive navbar with dropdown + mobile menu
│   │   └── Footer.js / .css      # Footer with newsletter subscribe
│   └── pages/
│       ├── Home.js / .css        # Landing page (hero, about, services, process, CTA)
│       ├── About.js / .css       # About page (timeline, values, tech, culture, achievements)
│       ├── Contact.js / .css     # Talk to Us / contact form (Redux-connected)
│       ├── Certificate.js / .css # Certificate verification tool
│       ├── Login.js              # Login page (Redux auth)
│       ├── Register.js           # Register page (Redux auth + password strength)
│       ├── Team.js / .css        # Leadership team page
│       ├── Privacy.js            # Privacy Policy
│       ├── Cookies.js            # Cookie Policy + preferences toggle
│       ├── Auth.css              # Shared auth page styles
│       └── Policy.css            # Shared policy page styles
└── package.json
```

## Pages Implemented

| Page | Route |
|------|-------|
| Home / Landing | `/` |
| About Us | `/about` |
| Our Team | `/team` |
| Privacy Policy | `/policies/privacy` |
| Cookie Policy | `/cookies` |
| Certificate Verification | `/certificate` |
| Talk to Us / Contact | `/contact` |
| Login | `/login` |
| Register | `/register` |

## Tech Stack

- **React 18** (JSX only — no TypeScript)
- **Redux Toolkit** — `ui`, `auth`, `contact` slices
- **React Router v6** — client-side routing
- **Lucide React** — icons
- **Plain CSS** — scoped per component, CSS variables for theming
- **Google Fonts** — Syne (headings) + Inter (body)

## Quick Start

```bash
cd smartitbox
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Redux State

| Slice | State | Actions |
|-------|-------|---------|
| `ui` | `mobileMenuOpen`, `activeService` | `toggleMobileMenu`, `closeMobileMenu`, `setActiveService` |
| `auth` | `user`, `isLoggedIn`, `loading`, `error` | `loginStart/Success/Failure`, `registerStart/Success/Failure`, `logout`, `clearError` |
| `contact` | `submitted`, `loading`, `error` | `submitStart/Success/Failure`, `resetContact` |

## Demo Login

Use these credentials on the `/login` page:
- **Email:** `demo@smartitbox.in`
- **Password:** `demo123`

## Design System

| Token | Value |
|-------|-------|
| Primary accent | `#ff6b35` |
| Background | `#0a0a0a` |
| Card background | `#161616` |
| Border | `#2a2a2a` |
| Text muted | `#888` |
| Heading font | Syne |
| Body font | Inter |

## Responsive Breakpoints

- Desktop: 1200px container
- Tablet: ≤ 1024px (2-col grids)
- Mobile: ≤ 768px (1-col, hamburger menu)
