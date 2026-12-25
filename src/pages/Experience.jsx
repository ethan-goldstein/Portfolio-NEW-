import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { experience, education } from '../content/data'
import DotPicture from '../dots/DotPicture'

const all = [...experience, ...education]

/* On a desktop: pick on the left, read on the right. On a phone the list goes away and every
   entry is simply there to scroll through. */
export default function Experience() {
  const [at, setAt] = useState(0)
  // on a phone every job is on the page at once, so each gets a plain drawing of its own
  const [phone, setPhone] = useState(() => window.innerWidth <= 640)
  useEffect(() => {
    const size = () => setPhone(window.innerWidth <= 640)
    window.addEventListener('resize', size)
    return () => window.removeEventListener('resize', size)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || window.innerWidth <= 640) return
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
      if (!step) return
      e.preventDefault()
      setAt((i) => (i + step + all.length) % all.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const group = (title, items, from) => (
    <div className="xp-group">
      <h2>{title}</h2>
      <ol>
        {items.map((e, i) => (
          <li key={e.org}>
            <button className={from + i === at ? 'on' : ''} aria-current={from + i === at ? 'true' : undefined} onClick={() => setAt(from + i)}>
              <span className="stretch">{e.short ?? e.org}</span>
              <small>{e.period}</small>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )

  return (
    <section className="xp screen">
      <h1 className="sr-only">Experience</h1>
      <div className="xp-list">
        {group('Work', experience, 0)}
        {group('School', education, experience.length)}
      </div>
      <div className="xp-show">
        {all.map((e, i) => (
          <article key={e.org} className={i === at ? 'on' : ''}>
            <header>
              <div>
                <p className="xp-when">{e.period}<span>{e.place}</span></p>
                <h3 className="wide">{e.role}</h3>
                <p className="xp-org">{e.org}</p>
              </div>
              {phone || i === at ? <DotPicture key={phone ? 'flat' : 'live'} name={e.glyph} flat={phone} /> : null}
            </header>
            <p className="xp-lead">{e.lead}</p>
            {e.points.length ? <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul> : null}
            {e.link ? <Link className="btn" to={e.link[1]}>{e.link[0]}</Link> : null}
          </article>
        ))}
      </div>
    </section>
  )
}
