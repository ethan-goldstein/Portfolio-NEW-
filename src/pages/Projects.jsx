import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { projects } from '../content/data'
import DotMedia from '../dots/DotMedia'
import Film from '../components/Film'
import ProjectLinks from '../components/ProjectLinks'

const N = projects.length

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const at = Math.max(0, projects.findIndex((p) => p.slug === params.get('p')))
  const p = projects[at]
  const [film, setFilm] = useState(false)
  const list = useRef(null)
  const down = useRef(null)

  const pick = useCallback((i, focus) => {
    const n = (i + N) % N
    setParams(n ? { p: projects[n].slug } : {}, { replace: true, preventScrollReset: true })
    if (focus) list.current?.querySelectorAll('button')[n]?.focus({ preventScroll: true })
    // on a phone the picture sits above the list, so bring it back into view
    if (window.innerWidth <= 640) window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [setParams])

  useEffect(() => {
    if (film) return
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
      if (!step) return
      e.preventDefault()
      pick(at + step, list.current?.contains(document.activeElement))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [at, film, pick])

  // swipe the picture
  const start = (e) => { down.current = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY] }
  const end = (e) => {
    if (!down.current) return
    const dx = e.clientX - down.current[0], dy = e.clientY - down.current[1]
    down.current = null
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) pick(at + (dx < 0 ? 1 : -1))
  }

  return (
    <section className="work screen">
      <h1 className="sr-only">Projects</h1>
      <ol className="work-list" ref={list}>
        {projects.map((q, i) => (
          <li key={q.slug} style={{ '--i': i }}>
            <button className={i === at ? 'on' : ''} aria-current={i === at ? 'true' : undefined} onClick={() => pick(i)}>
              <span className="stretch">{q.name}</span>
              <small>{q.kind}</small>
            </button>
          </li>
        ))}
      </ol>
      <div className="work-show">
        <div className="work-pic" onPointerDown={start} onPointerUp={end} onPointerCancel={() => (down.current = null)}>
          <DotMedia calm src={p.media} poster={p.poster} glyph={p.glyph} alt={`${p.name}: ${p.title}`} />
        </div>
        <div className="work-info" key={p.slug} aria-live="polite">
          <h2>{p.title}</h2>
          <p className="work-line">{p.line}</p>
          <p className="figure"><b>{p.figures[0][0]}</b> <span>{p.figures[0][1]}</span></p>
          <ProjectLinks p={p} more onFilm={p.film ? () => setFilm(true) : null} />
        </div>
      </div>
      {film ? <Film p={p} onClose={() => setFilm(false)} /> : null}
    </section>
  )
}
