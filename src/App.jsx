import { useEffect, useRef, useState } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { createField } from './dots/field'
import { fieldRef } from './dots/ref'
import { metaFor } from './content/meta'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Project from './pages/Project'
import Experience from './pages/Experience'
import About from './pages/About'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const poseFor = (path) => {
  const [a, b] = path.split('/').filter(Boolean)
  return !a ? 'home' : a === 'projects' && b ? 'project' : a
}

/* The dots behind every page. One canvas for the whole visit, so changing page moves the same
   dots somewhere new instead of starting again. */
function DotField() {
  const canvas = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => {
    const field = (fieldRef.current = createField(canvas.current))
    if (field && poseFor(window.location.pathname) !== 'home') field.open()
    return () => { field?.destroy(); fieldRef.current = null }
  }, [])
  useEffect(() => { fieldRef.current?.pose(poseFor(pathname)) }, [pathname])
  return <canvas className="field" ref={canvas} aria-hidden="true" />
}

/* New page: right title, back to the top. */
function PageChange() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = metaFor(pathname)?.title ?? 'Page not found · Ethan Goldstein'
  }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  // Home holds everything back until the dots have formed the name
  const [intro, setIntro] = useState(pathname === '/')
  return (
    <div className={`app ${intro ? 'is-intro' : ''}`}>
      <div className="glow" aria-hidden="true" />
      <DotField />
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <PageChange />
      <main id="main" key={pathname} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home onIntro={setIntro} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<Project />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          {/* addresses from the old site */}
          <Route path="/background" element={<Navigate to="/about" replace />} />
          <Route path="/skills" element={<Navigate to="/about?part=toolkit" replace />} />
          <Route path="/interests" element={<Navigate to="/about?part=interests" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
