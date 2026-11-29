import PageSurface from '../PageSurface'
import NextChapter from '../NextChapter'
import { ArrowUpRight, Radio } from 'lucide-react'
import { Link } from 'react-router-dom'
import { featuredCaseStudies } from '../../data/caseStudies'
import TechStack from '../TechStack'
import WorkCard from '../WorkCard'
import './work.css'
export default function Portfolio() {
  return (
    <PageSurface className="page-shell work-page segmented-page">
      <section className="page-panel page-panel-primary">
        <header className="page-heading">
          <p className="eyebrow">SELECTED WORK / 2025–2026</p>
          <h1>What I’ve shipped.</h1>
          <p>
            Products people use, production workflows, and the infrastructure
            behind them. For code you can inspect, see my{' '}
            <a
              className="text-link"
              href="https://github.com/DailyDisco/react-golang-starter-kit"
              target="_blank"
              rel="noreferrer"
            >
              React & Go starter <ArrowUpRight size={17} aria-hidden="true" />
            </a>{' '}
            with tenant authorization, Stripe billing, and PostgreSQL-backed
            jobs.
          </p>
        </header>
        <div className="selected-work-grid">
          {featuredCaseStudies.map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </div>
      </section>
      <aside
        className="page-panel supporting-project"
        aria-label="More engineering work"
      >
        <Radio size={23} strokeWidth={1.4} aria-hidden="true" />
        <div>
          <p className="eyebrow">ALSO BUILT / CONFIDENTIAL CLIENT</p>
          <h2>Real-time systems for mixed reality.</h2>
          <p>
            Shared state, resumable event streams, semantic search, and scoped
            access, with executable contract checks for the Unity client.
          </p>
          <TechStack
            items={['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Terraform']}
            label="Confidential mixed reality technologies"
            className="supporting-stack"
            compact
          />
        </div>
        <Link to="/work/realtime-platform">
          Engineering details <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </aside>
      <section
        className="page-panel additional-systems"
        aria-labelledby="additional-systems-heading"
      >
        <div className="additional-systems-heading">
          <p className="eyebrow">MORE SHIPPED SYSTEMS</p>
          <h2 id="additional-systems-heading">
            Open-source starter &amp; applied AI.
          </h2>
        </div>
        <div className="additional-systems-grid">
          <article className="additional-system-card">
            <p className="additional-system-kicker">Open-source code sample</p>
            <h3>React &amp; Go SaaS Starter</h3>
            <p>
              Public React/TypeScript and Go/Chi workspace with tenant-scoped
              authorization, Stripe billing, PostgreSQL-backed background jobs,
              and integration tests.
            </p>
            <TechStack
              items={['React', 'TypeScript', 'Go', 'PostgreSQL']}
              label="React and Go starter technologies"
              className="additional-system-stack"
              compact
            />
            <div className="additional-system-footer">
              <a
                href="https://github.com/DailyDisco/react-golang-starter-kit"
                target="_blank"
                rel="noreferrer"
                data-umami-event="portfolio-starter-click"
              >
                Inspect repository{' '}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </article>
          <article className="additional-system-card">
            <p className="additional-system-kicker">
              Technical lead · 5 developers
            </p>
            <h3>CM Data Truck Damage Estimator</h3>
            <p>
              Led five developers building a commercial truck repair estimator.
              Designed the Node.js API and built the React/Next.js frontend with
              Gemini image analysis and VIN extraction.
            </p>
            <TechStack
              items={['Next.js', 'React', 'Node.js', 'TypeScript']}
              label="CM Data estimator technologies"
              className="additional-system-stack"
              compact
            />
            <p className="additional-system-meta">
              Client production product · DFW Software Consulting
            </p>
          </article>
        </div>
      </section>
      <NextChapter
        to="/infrastructure"
        title="Go under the hood"
        description="The machines, services, and upstream fixes behind the work."
      />
    </PageSurface>
  )
}
