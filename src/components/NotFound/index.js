import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <section className="page-shell page-heading">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1>
        That page
        <br />
        isn’t here.
      </h1>
      <p>
        You can find my current projects and engineering case studies in
        Selected Work, or jump to another section below.
      </p>
      <div className="actions">
        <Link className="button" to="/portfolio">
          View selected work →
        </Link>
        <Link className="button button-secondary" to="/">
          Home
        </Link>
        <Link className="text-link" to="/infrastructure">
          Homelab
        </Link>
        <Link className="text-link" to="/contact">
          Contact
        </Link>
      </div>
    </section>
  )
}
