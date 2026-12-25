import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="screen missing">
      <h1 className="wide">Nothing here</h1>
      <p>That page doesn’t exist, or it moved when I rebuilt the site.</p>
      <div className="actions">
        <Link className="btn solid" to="/projects">See the projects</Link>
        <Link className="btn" to="/">Home</Link>
      </div>
    </section>
  )
}
