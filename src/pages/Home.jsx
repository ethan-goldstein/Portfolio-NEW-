import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../content/data'
import { fieldRef } from '../dots/ref'
import Name from '../components/Name'

const SEEN = 'eg-intro'
const seen = () => { try { return sessionStorage.getItem(SEEN) } catch { return null } }
const mark = () => { try { sessionStorage.setItem(SEEN, '1') } catch { /* private window: it just plays again */ } }

export default function Home({ onIntro }) {
  const name = useRef(null)

  useEffect(() => {
    let skip = () => {}
    let live = true
    const play = (first) => {
      skip()
      const field = fieldRef.current
      if (!field) { onIntro(false); return }
      onIntro(true)
      skip = field.form(name.current, { first, onReveal: () => { if (live) { mark(); onIntro(false) } } })
    }
    play(!seen())
    const again = () => play(true)
    const cut = () => skip()
    window.addEventListener('keydown', cut)
    window.addEventListener('pointerdown', cut)
    window.addEventListener('eg:replay', again)
    return () => {
      live = false
      skip()
      onIntro(false)
      window.removeEventListener('keydown', cut)
      window.removeEventListener('pointerdown', cut)
      window.removeEventListener('eg:replay', again)
    }
  }, [onIntro])

  return (
    <section className="home">
      <p className="home-role"><i />{profile.role} at {profile.company}</p>
      <h1>
        <span className="sr-only">{profile.name}</span>
        <Name ref={name} className="home-name" />
      </h1>
      <p className="home-tagline">{profile.tagline}</p>
      <p className="home-line">{profile.line}</p>
      <div className="actions">
        <Link className="btn solid" to="/projects">See the projects</Link>
        <Link className="btn" to="/resume">Resume</Link>
      </div>
      <p className="home-foot">
        <span>{profile.location}</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
    </section>
  )
}
