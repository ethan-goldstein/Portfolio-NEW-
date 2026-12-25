import { useEffect, useRef, useState } from 'react'
import { fieldRef } from './ref'
import { GLYPHS, cells, gridFor } from './glyphs'

/* An empty square that the dots behind the page come forward and draw a picture in. Change `name`
   and the same dots walk across to the next picture. There is one set of dots, so one of these at a
   time. `flat` draws it plainly on the page instead, and so does a browser that can't move them. */
export default function DotPicture({ name, flat = false, className = '' }) {
  const [plain, setPlain] = useState(flat)
  const box = useRef(null), canvas = useRef(null), last = useRef(''), latest = useRef(name)
  latest.current = name

  const paint = () => {
    const c = canvas.current, w = box.current.clientWidth, dpr = Math.min(window.devicePixelRatio || 1, 2)
    if (!w) return
    const n = gridFor(w), size = (w * dpr) / n
    c.width = c.height = Math.round(w * dpr)
    const x = c.getContext('2d')
    const ink = x.createLinearGradient(0, 0, c.width, 0)
    ink.addColorStop(0, '#ff7a2f'); ink.addColorStop(0.5, '#9b6bff'); ink.addColorStop(1, '#22c3e6')
    x.fillStyle = ink
    for (const [i, j] of cells(GLYPHS[latest.current], n)) { x.beginPath(); x.arc((i + 0.5) * size, (j + 0.5) * size, size * 0.36, 0, 7); x.fill() }
  }
  const put = (force) => {
    if (!box.current) return
    const b = box.current.getBoundingClientRect(), key = [latest.current, b.left, b.top + window.scrollY, b.width].map((v) => (typeof v === 'number' ? Math.round(v) : v)).join()
    if (key === last.current && !force) return // nothing moved
    last.current = key
    if (!flat && fieldRef.current?.shape(box.current, GLYPHS[latest.current])) { setPlain(false); return }
    setPlain(true)
    paint()
  }

  useEffect(() => { put(true) }, [name]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    let t = 0
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(put, 140) })
    ro.observe(box.current)
    ro.observe(document.documentElement)
    return () => { clearTimeout(t); ro.disconnect(); if (!flat) fieldRef.current?.unshape() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={box} className={`dotpicture ${className}`} aria-hidden="true"><canvas ref={canvas} hidden={!plain} /></div>
}
