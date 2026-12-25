import { useEffect, useRef, useState } from 'react'

/* Text that comes up as it scrolls into view, once. */
export default function Rise({ as: Tag = 'div', className = '', children, ...rest }) {
  const el = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect() } }, { rootMargin: '0px 0px -10% 0px' })
    io.observe(el.current)
    return () => io.disconnect()
  }, [])
  return <Tag ref={el} className={`rise ${on ? 'in' : ''} ${className}`} {...rest}>{children}</Tag>
}
