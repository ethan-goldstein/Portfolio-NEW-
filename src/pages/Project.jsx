import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../content/data'
import DotMedia from '../dots/DotMedia'
import DotPicture from '../dots/DotPicture'
import Film from '../components/Film'
import ProjectLinks from '../components/ProjectLinks'
import Rise from '../components/Rise'
import NotFound from './NotFound'

export default function Project() {
  const { slug } = useParams()
  const at = projects.findIndex((q) => q.slug === slug)
  const [film, setFilm] = useState(false)
  if (at < 0) return <NotFound />
  const p = projects[at]
  const next = projects[(at + 1) % projects.length]

  return (
    <article className="project">
      <header>
        <div>
          <Link className="back" to={at ? `/projects?p=${p.slug}` : '/projects'}>All projects</Link>
          <h1 className="wide">{p.name}</h1>
          <p className="project-title">{p.title}</p>
        </div>
        <DotPicture name={p.glyph} />
      </header>
      <DotMedia share calm src={p.media} poster={p.poster} alt={`${p.name}: ${p.title}`} />
      <div className="project-top">
        <p className="project-line">{p.line}</p>
        <ProjectLinks p={p} onFilm={p.film ? () => setFilm(true) : null} />
      </div>
      <dl className="figures">
        {p.figures.map(([n, t]) => (
          <Rise key={n}><dt className="wide">{n}</dt><dd>{t}</dd></Rise>
        ))}
      </dl>
      <div className="story">
        {p.story.map(([h, t]) => (
          <Rise as="section" key={h}><h2>{h}</h2><p>{t}</p></Rise>
        ))}
        <Rise as="section">
          <h2>Built with</h2>
          <p>{p.tags.join(', ')}{p.note ? <small>{p.note}</small> : null}</p>
        </Rise>
      </div>
      <Link className="next" to={`/projects/${next.slug}`}>
        <span>Next</span>
        <b className="stretch">{next.name}</b>
      </Link>
      {film ? <Film p={p} onClose={() => setFilm(false)} /> : null}
    </article>
  )
}
