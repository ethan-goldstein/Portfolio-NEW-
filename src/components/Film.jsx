import { useEffect, useRef } from 'react'

/* The full video over everything. <dialog> gives Escape, focus and the backdrop for free. */
export default function Film({ p, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const d = dialog.current
    d.showModal()
    return () => d.open && d.close()
  }, [])
  return (
    <dialog ref={dialog} className="film" aria-label={`${p.name}, full video`} onClose={onClose} onClick={(e) => e.target === dialog.current && onClose()}>
      <video src={p.film} poster={p.filmPoster} controls autoPlay playsInline />
      <button className="film-close" onClick={onClose}>Close</button>
    </dialog>
  )
}
