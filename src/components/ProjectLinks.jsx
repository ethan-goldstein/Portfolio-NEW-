import { Link } from 'react-router-dom'

const Out = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function ProjectLinks({ p, more, onFilm }) {
  return (
    <div className="actions">
      {more ? <Link className="btn solid" to={`/projects/${p.slug}`}>Read about it</Link> : null}
      {onFilm && p.film ? (
        <button className={`btn ${more ? '' : 'solid'}`} onClick={onFilm}>
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor" /></svg>
          Watch the film
        </button>
      ) : null}
      {p.url ? <a className="btn" href={p.url} target="_blank" rel="noreferrer">Live site <Out /></a> : null}
      {p.repoUrl ? <a className="btn" href={p.repoUrl} target="_blank" rel="noreferrer">Code <Out /></a> : null}
      {p.private ? <span className="private">{p.private}</span> : null}
    </div>
  )
}
