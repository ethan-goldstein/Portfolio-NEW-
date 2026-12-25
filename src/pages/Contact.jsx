import { useEffect, useRef, useState } from 'react'
import { profile, socials, contact } from '../content/data'
import { SOCIAL_ICONS } from '../components/SocialIcons'
import DotMedia from '../dots/DotMedia'

/* Click the address to write, or copy it. If a browser won't copy, it opens mail instead. */
function Mail({ email }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(email) } catch { window.location.href = `mailto:${email}`; return }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1800)
  }
  const Gmail = SOCIAL_ICONS.gmail
  return (
    <div className="mail">
      <a href={`mailto:${email}`}><Gmail />{email}</a>
      <button className="btn" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      <span className="sr-only" role="status">{copied ? 'Email address copied' : ''}</span>
    </div>
  )
}

export default function Contact() {
  return (
    <section className="contact screen">
      <div>
        <h1 className="wide">{contact.headline}</h1>
        <p className="contact-text">{contact.text}</p>
        <Mail email={profile.email} />
        <ul className="socials">
          {socials.map((s) => {
            const Icon = SOCIAL_ICONS[s.icon]
            return (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer"><Icon /><b>{s.label}</b><span>{s.handle}</span></a>
              </li>
            )
          })}
        </ul>
      </div>
      <DotMedia className="portrait" src={profile.photo} alt={profile.name} />
    </section>
  )
}
