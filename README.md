# Jayant Kurekar - Portfolio

Source code for my portfolio: AI and software engineering work, plus Web3.

**Live:** [jayantt.vercel.app](https://jayantt.vercel.app/)

## Sections

Each section has its own link.

| Link | What's there |
| --- | --- |
| `/#work` | Experience, skills, featured projects and GitHub contributions |
| `/#projects` | More projects |
| `/#opensource` | Repositories I contribute to |
| `/#wins` | Hackathons |
| `/#about` | About me |

## Tech Stack

- React 19 and Vite
- Plain CSS with a neo-brutalist theme
- [lucide-react](https://lucide.dev/) icons
- [react-github-calendar](https://github.com/grubersjoe/react-github-calendar) for the contribution graph
- ESLint

## Running Locally

Needs Node.js 18 or later.

```bash
git clone https://github.com/Iam-jayant/jayant-portfolio.git
cd jayant-portfolio
npm install
npm run dev
```

Then open `http://localhost:5173`.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds for production into `dist/` |
| `npm run preview` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Updating Content

| To change | Edit |
| --- | --- |
| Experience, projects, skills, hackathons, open source | `src/data.js` |
| About text and page layout | `src/App.jsx` |
| Styling | `src/App.css` |
| Page title and social preview | `index.html` |
| Resume | Replace the PDF in `public/` and update `resume` in `src/data.js` |

The open source list is maintained by hand, so update it as contributions change.

## Connect

- [GitHub](https://github.com/Iam-jayant)
- [LinkedIn](https://linkedin.com/in/jayant-kurekar)
- [X](https://x.com/0xjayantxyz)
