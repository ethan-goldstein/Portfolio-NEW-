import { useEffect, useState } from 'react'
import { about } from '../content/data'
import DotPicture from '../dots/DotPicture'
import { prefersStill } from '../dots/gl'

const items = about.interests
const EACH = 5200 // ms on each one, until somebody picks

/* Pick an interest and the dots behind the page come forward and draw it. It moves through them by
   itself until the visitor picks one. */
export default function Interests() {
  const [at, setAt] = useState(0)
  const [auto, setAuto] = useState(() => !prefersStill())

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => { if (!document.hidden) setAt((i) => (i + 1) % items.length) }, EACH)
    return () => clearInterval(t)
  }, [auto])

  const pick = (i) => { setAuto(false); setAt(i) }
  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const n = (at + step + items.length) % items.length
    pick(n)
    e.currentTarget.querySelectorAll('button')[n].focus()
  }

  return (
    <div className="likes">
      <ul className="likes-list" onKeyDown={onKey}>
        {items.map(([name], i) => (
          <li key={name}>
            <button className={i === at ? 'on' : ''} aria-current={i === at ? 'true' : undefined} onClick={() => pick(i)}>
              <span className="stretch">{name}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="likes-show">
        <DotPicture className="likes-stage" name={items[at][2]} />
        {/* every line is laid out in the same spot, so the page never jumps when it changes */}
        <div className="likes-text" aria-live={auto ? 'off' : 'polite'}>
          {items.map(([name, text], i) => <p key={name} className={i === at ? 'on' : ''}>{text}</p>)}
        </div>
      </div>
    </div>
  )
}
