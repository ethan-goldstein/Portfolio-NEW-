import { profile } from '../content/data'
import page from '../assets/resume-page.jpg'

export default function Resume() {
  return (
    <section className="resume screen">
      <header>
        <h1 className="wide">Resume</h1>
        <div className="actions">
          <a className="btn solid" href={profile.resumeUrl} download={profile.resumeFilename}>Download PDF</a>
          <a className="btn" href={profile.resumeUrl} target="_blank" rel="noreferrer">Open full size</a>
        </div>
      </header>
      {/* Phones can't show a PDF inside a page, so they get a picture of it that opens the real one. */}
      <iframe src={`${profile.resumeUrl}#view=FitH&toolbar=0&navpanes=0`} title={`${profile.name}, resume`} />
      <a className="resume-image" href={profile.resumeUrl} target="_blank" rel="noreferrer">
        <img src={page} loading="lazy" alt={`Resume of ${profile.name}. Opens the PDF.`} />
      </a>
    </section>
  )
}
