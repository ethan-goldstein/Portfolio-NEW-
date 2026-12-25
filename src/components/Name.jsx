import { forwardRef } from 'react'
import { NAME } from '../dots/name'

/* The name as outlines, so the dots can land exactly on the letters. */
export default forwardRef(function Name({ className }, ref) {
  return (
    <svg ref={ref} className={className} viewBox={NAME.viewBox} aria-hidden="true">
      {NAME.lines.map((l) => <path key={l.y} d={l.d} transform={`translate(0 ${l.y})`} />)}
    </svg>
  )
})
