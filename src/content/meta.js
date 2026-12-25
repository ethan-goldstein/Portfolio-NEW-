/* Title and description for every page. Used live in the browser, and by the build to write a
   real HTML file per page so links preview properly and search engines get a 200. */
import { profile, projects } from './data'

const site = profile.name
export const pages = [
  { path: '/', title: `${site} · ${profile.role}`, text: `${site}, software engineer at ${profile.company}. ${profile.line}` },
  { path: '/projects', title: `Projects · ${site}`, text: 'Drones, search engines, a database that remembers, and a few honest negative results. Eleven projects with the numbers behind them.' },
  { path: '/experience', title: `Experience · ${site}`, text: 'Software engineer at SafeRides, working across four production codebases. Computer Information Systems at the University of South Carolina, May 2027.' },
  { path: '/about', title: `About · ${site}`, text: 'Who I am, how I work, the tools I use, and what I’m into.' },
  { path: '/resume', title: `Resume · ${site}`, text: `Resume of ${site}, software engineer. View it or download the PDF.` },
  { path: '/contact', title: `Contact · ${site}`, text: `Email ${site} at ${profile.email}, or find me on GitHub, LinkedIn and X.` },
  ...projects.map((p) => ({ path: `/projects/${p.slug}`, title: `${p.name}: ${p.title} · ${site}`, text: p.line, image: p.poster || p.media })),
]
export const metaFor = (path) => pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/'))
export const count = projects.length
