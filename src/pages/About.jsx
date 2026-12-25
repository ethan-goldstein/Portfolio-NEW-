import { useSearchParams } from 'react-router-dom'
import { about } from '../content/data'
import Interests from '../components/Interests'

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/'
const PARTS = [['readme', 'README'], ['toolkit', 'Toolkit'], ['interests', 'Interests']]

const Readme = () => (
  <div className="readme">
    <div>
      <p className="readme-lead">{about.readme.lead}</p>
      <p className="readme-more">{about.readme.more}</p>
      <dl>
        {about.readme.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </div>
    <div className="how">
      {about.how.map((h) => <section key={h.title}><h2>{h.title}</h2><p>{h.text}</p></section>)}
    </div>
  </div>
)

const Toolkit = () => (
  <dl className="kit">
    {about.toolkit.map((g) => (
      <div key={g.title}>
        <dt>{g.title}</dt>
        <dd>
          {g.items.map(([name, icon]) => (
            <span key={name}>{icon ? <img src={`${DEVICON}${icon}.svg`} alt="" width="22" height="22" loading="lazy" /> : null}{name}</span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
)

export default function About() {
  const [params, setParams] = useSearchParams()
  const part = PARTS.some(([k]) => k === params.get('part')) ? params.get('part') : 'readme'
  const pick = (k) => setParams(k === 'readme' ? {} : { part: k }, { replace: true, preventScrollReset: true })

  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const n = (PARTS.findIndex(([k]) => k === part) + step + PARTS.length) % PARTS.length
    pick(PARTS[n][0])
    e.currentTarget.children[n].focus()
  }

  return (
    <section className="about screen">
      <h1 className="sr-only">About</h1>
      <div className="tabs" role="tablist" aria-label="About" onKeyDown={onKey}>
        {PARTS.map(([k, label]) => (
          <button key={k} role="tab" id={`tab-${k}`} aria-selected={k === part} aria-controls="part" tabIndex={k === part ? 0 : -1} className={k === part ? 'on' : ''} onClick={() => pick(k)}>
            <span className="stretch">{label}</span>
          </button>
        ))}
      </div>
      <div className="part" role="tabpanel" id="part" aria-labelledby={`tab-${part}`} key={part}>
        {{ readme: <Readme />, toolkit: <Toolkit />, interests: <Interests /> }[part]}
      </div>
    </section>
  )
}
