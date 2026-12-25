import { useEffect, useRef, useState } from 'react'
import { fieldRef } from './ref'
import { GLYPHS } from './glyphs'
import { clamp, smooth, prefersStill } from './gl'

const isVideo = (s) => /\.(mp4|webm)$/i.test(s)
const CLOSE = 260 // ms for the ring to draw shut
const DRAWN = [980, 720] // ms the project's picture is given before it turns into the ring: the first time, then after
const RINGS = 420 // the same, when there is no picture first
const OPEN = 720 // ms for the ring to open
const CORNER = 14

/* A project's video or screenshot inside a ring of gold.
 *
 * The dots behind the page draw the project's picture, run together into a glowing ring, and the
 * ring opens until it frames the video. Give it a new `src` and the ring draws shut and starts
 * again. The video itself never moves or changes size: it is only uncovered.
 *
 * One number, how far open the ring is, sets everything: the shape cut out of the video, the glow
 * round it, and the path the dots run along. The ring is a circle until it meets the nearer edges,
 * then its sides flatten and it becomes the frame.
 *
 * `share` leaves the dots that draw pictures to the page. `calm` keeps the cursor off the ring.
 *
 * With no WebGL the glow still opens by itself. With reduced motion the frame is simply there. */
export default function DotMedia({ src, poster, alt, glyph, share = false, calm = false, className = '' }) {
  const [shown, setShown] = useState({ src, poster, alt, glyph })
  const box = useRef(null), media = useRef(null), halo = useRef(null), stage = useRef(null)
  const now = useRef({ open: 0, spin: 0.4, raf: 0, tick: null, seen: false, shut: false })
  const [still] = useState(prefersStill)

  const cutout = () => {
    const w = box.current.clientWidth, h = box.current.clientHeight
    const near = Math.min(w, h) / 2, far = Math.max(w, h) / 2
    const reach = near * 0.42 + (far - near * 0.42) * now.current.open
    const hx = Math.min(reach, w / 2), hy = Math.min(reach, h / 2)
    const flat = smooth((reach - near) / Math.max(1, far - near))
    return { w, h, hx, hy, r: Math.min(hx, hy) * (1 - flat) + CORNER * flat }
  }
  const lay = () => {
    if (!box.current) return
    const { w, h, hx, hy, r } = cutout(), { open } = now.current
    const x = (w / 2 - hx).toFixed(1), y = (h / 2 - hy).toFixed(1)
    if (media.current) {
      media.current.style.clipPath = media.current.style.webkitClipPath = `inset(${y}px ${x}px round ${r.toFixed(1)}px)`
      media.current.style.opacity = clamp(open * 7)
    }
    halo.current.style.inset = `${y}px ${x}px`
    halo.current.style.borderRadius = `${r.toFixed(1)}px`
  }
  // what the dots ask for, every frame. Moving the ring on from here keeps the dots and the video exactly together
  const where = () => {
    if (!box.current) return null
    now.current.tick?.(performance.now())
    const b = box.current.getBoundingClientRect(), c = cutout()
    return { x: b.left + b.width / 2, y: b.top + b.height / 2, hx: c.hx, hy: c.hy, r: c.r, spin: now.current.spin }
  }
  const run = (ms, each, done) => {
    const s = now.current, t0 = performance.now()
    cancelAnimationFrame(s.raf)
    s.tick = (n) => {
      const t = clamp((n - t0) / ms)
      each(t)
      lay()
      if (t === 1) { s.tick = null; done?.() }
    }
    const step = () => { s.tick?.(performance.now()); if (s.tick) s.raf = requestAnimationFrame(step) }
    s.raf = requestAnimationFrame(step)
  }

  useEffect(() => {
    const ro = new ResizeObserver(lay)
    ro.observe(box.current)
    fieldRef.current?.calm(calm, calm && !share)
    return () => { fieldRef.current?.calm(false, false); ro.disconnect(); cancelAnimationFrame(now.current.raf); fieldRef.current?.ring(null); if (glyph) fieldRef.current?.unshape() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // a new project: draw the ring shut, then swap what is inside
  useEffect(() => {
    if (src === shown.src) {
      if (now.current.shut) setShown({ ...shown }) // picked away and straight back: open it again
      return
    }
    const next = () => setShown({ src, poster, alt, glyph })
    if (still) { next(); return }
    const from = now.current.open
    now.current.spin = 0.5
    now.current.shut = true
    if (from > 0) run(CLOSE * from, (t) => { now.current.open = from * (1 - smooth(t)) })
    const t = setTimeout(next, from > 0 ? CLOSE * from + 20 : 0)
    return () => clearTimeout(t)
  }, [src]) // eslint-disable-line react-hooks/exhaustive-deps

  // the picture, then the ring, then the video
  useEffect(() => {
    const el = media.current, s = now.current, field = fieldRef.current
    if (!el) return
    const video = isVideo(shown.src)
    let gone = false, ready = false, begun = false
    const t0 = performance.now()
    const drew = !still && shown.glyph && field?.shape(stage.current, GLYPHS[shown.glyph])
    halo.current.classList.toggle('on', !drew)
    s.shut = false
    s.tick = null
    s.open = still ? 1 : 0
    s.spin = 0.5
    lay()
    if (drew) field.ring(null)
    else field?.ring(where, !share)

    const open = () => {
      if (begun || gone || still || s.shut) return
      begun = true
      field?.ring(where, !share)
      halo.current.classList.add('on')
      // start the clip from the top now that it can be seen
      if (video && !el.controls && el.currentTime < 3) { try { el.currentTime = 0 } catch { /* not seekable yet: play on */ } }
      const wait = drew ? 0.26 : 0 // let the ring be a ring for a moment first
      run(OPEN / (1 - wait), (t) => {
        const p = clamp((t - wait) / (1 - wait))
        s.open = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
        s.spin = 0.5 - 0.478 * smooth(p)
      }, () => { s.spin = 0.022 })
    }
    const hold = still ? 0 : drew ? DRAWN[s.seen ? 1 : 0] : RINGS
    s.seen = true
    const least = setTimeout(() => { if (ready) open() }, hold)
    const have = () => { ready = true; if (performance.now() - t0 >= hold) open() }
    // the phone won't play it by itself (Low Power Mode, for one): show the still and a play button
    const giveUp = () => { if (gone || ready) return; if (video) { if (shown.poster) el.poster = shown.poster; el.controls = true } have() }
    // Safari on a phone doesn't load a video at all until it is asked to play, so ask straight away
    if (video && !still) { el.muted = true; el.play().catch((e) => { if (e.name === 'NotAllowedError') giveUp() }) }
    if (video ? el.readyState >= 2 : el.complete && el.naturalWidth) have()
    else el.addEventListener(video ? 'loadeddata' : 'load', have)
    const guard = setTimeout(giveUp, 6000) // slow line: stop waiting
    return () => { gone = true; clearTimeout(guard); clearTimeout(least); el.removeEventListener('loadeddata', have); el.removeEventListener('load', have) }
  }, [shown, still]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={box} className={`dotmedia ${className}`}>
      {isVideo(shown.src) ? (
        <video key={shown.src} ref={media} src={shown.src} poster={still ? shown.poster : undefined} aria-label={shown.alt} muted loop playsInline preload="auto" controls={still} />
      ) : (
        <img key={shown.src} ref={media} src={shown.src} alt={shown.alt} draggable="false" />
      )}
      <i className="halo" ref={halo} aria-hidden="true" />
      <i className="dotmedia-stage" ref={stage} aria-hidden="true" />
    </div>
  )
}
