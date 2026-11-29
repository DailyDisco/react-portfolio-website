import { useState } from 'react'
import './style.css'

function PropertyFigure() {
  return (
    <figure className="project-figure property-figure">
      <div className="figure-heading">
        <span>Measured impact</span>
        <span>Emmut Properties</span>
      </div>
      <h2>
        Two hours back.
        <br />
        <em>Every day.</em>
      </h2>
      <div className="comparison-bars">
        <div>
          <span>Before</span>
          <div className="comparison-track">
            <div style={{ width: '100%' }} />
          </div>
          <strong>3 hours</strong>
        </div>
        <div>
          <span>After</span>
          <div className="comparison-track">
            <div style={{ width: '33.333%' }} />
          </div>
          <strong>1 hour</strong>
        </div>
      </div>
      <figcaption>
        Measured daily administrative work per employee, before and after
        workflow automation.
      </figcaption>
    </figure>
  )
}

function MigrationFigure() {
  return (
    <figure className="project-figure migration-figure">
      <div className="figure-heading">
        <span>Production cutover</span>
        <span>September 2026</span>
      </div>
      <div className="migration-journey">
        <div>
          <span>From</span>
          <strong>Kestra</strong>
          <small>AWS</small>
        </div>
        <svg viewBox="0 0 180 160" aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => (
            <path
              key={index}
              d={`M 4 ${20 + index * 20} C 85 ${20 + index * 20}, 95 ${140 - index * 20}, 174 ${140 - index * 20}`}
            />
          ))}
          <circle cx="90" cy="80" r="27" />
          <text x="90" y="90" textAnchor="middle">
            7
          </text>
        </svg>
        <div>
          <span>To</span>
          <strong>n8n</strong>
          <small>Railway</small>
        </div>
      </div>
      <figcaption>
        Seven production lead-intake workflows migrated. Payload persistence and
        recovery were part of the cutover work.
      </figcaption>
    </figure>
  )
}

const streamViews = {
  stream: {
    tab: 'Resumable SSE stream',
    caption:
      'Redis-backed state and resumable server-sent events, with channel authorization and bounded queues.',
  },
  contract: {
    tab: 'OpenAPI ↔ Unity CI gate',
    caption:
      'CI generates the FastAPI OpenAPI schema and checks it against Unity C# call sites and models before integration; Cognito safeguards and private ElastiCache subnets live in application code and Terraform.',
  },
}

function StreamFigure() {
  const [view, setView] = useState('stream')
  const activeView = streamViews[view]

  return (
    <figure className="project-figure stream-figure">
      <div className="figure-heading">
        <span>
          {view === 'stream'
            ? 'Resumable event delivery'
            : 'Cross-repo contract verification'}
        </span>
        <span>Conceptual view</span>
      </div>
      <div
        className="figure-toggle"
        role="group"
        aria-label="Choose a realtime architecture view"
      >
        {Object.entries(streamViews).map(([key, item]) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {view === 'stream' ? (
          <>
            <div className="stream-sequence" aria-hidden="true">
              <svg viewBox="0 0 440 150">
                <path className="stream-line" d="M20 45H176M266 45H420" />
                <path
                  className="stream-recovery"
                  d="M176 45C176 115 266 115 266 45"
                />
                {[35, 83, 131, 290, 338, 386].map((x) => (
                  <g key={x}>
                    <rect x={x} y="35" width="20" height="20" rx="3" />
                    <path d={`M${x + 5} 45h10`} />
                  </g>
                ))}
                <path className="stream-gap" d="M196 32l16 26m-16 0l16-26" />
                <text x="218" y="133" textAnchor="middle">
                  resume
                </text>
              </svg>
              <div>
                <span>Connected</span>
                <span>Interrupted</span>
                <span>Recovered</span>
              </div>
            </div>
            <p className="stream-caption">
              Shared state. Scoped access.
              <br />
              <strong>A way back after a disconnect.</strong>
            </p>
          </>
        ) : (
          <div className="stream-contract">
            <svg viewBox="0 0 440 165" aria-hidden="true">
              <rect x="14" y="34" width="118" height="70" rx="8" />
              <text x="73" y="65" textAnchor="middle" className="contract-title">
                FastAPI
              </text>
              <text x="73" y="86" textAnchor="middle" className="contract-sub">
                OpenAPI schema
              </text>

              <path d="M132 69h36" className="contract-arrow" />
              <polygon points="164,64 173,69 164,74" className="contract-tip" />

              <rect
                x="173"
                y="26"
                width="102"
                height="86"
                rx="8"
                className="contract-gate"
              />
              <text
                x="224"
                y="62"
                textAnchor="middle"
                className="contract-gate-title"
              >
                CI Diff
              </text>
              <text
                x="224"
                y="84"
                textAnchor="middle"
                className="contract-sub"
              >
                Contract gate
              </text>

              <path d="M275 69h36" className="contract-arrow" />
              <polygon points="307,64 316,69 307,74" className="contract-tip" />

              <rect x="316" y="34" width="110" height="70" rx="8" />
              <text
                x="371"
                y="65"
                textAnchor="middle"
                className="contract-title"
              >
                Unity C#
              </text>
              <text x="371" y="86" textAnchor="middle" className="contract-sub">
                Calls &amp; models
              </text>

              <text x="224" y="144" textAnchor="middle" className="contract-foot">
                Catches cross-repo API/client drift in CI before integration
              </text>
            </svg>
            <p className="stream-caption">
              Schema-checked integration.
              <br />
              <strong>Client and API stay locked in sync.</strong>
            </p>
          </div>
        )}
      </div>
      <figcaption>{activeView.caption}</figcaption>
    </figure>
  )
}

const inferenceBenchmarks = {
  cold: {
    tab: 'PR #447 · Cold prompts',
    heading: 'ExLlamaV3 PR #447',
    scope: '6 × RTX 3090 benchmark · now 9 GPUs / 240 GiB',
    value: '+18',
    unit: '%',
    label: ['cold prompt', 'throughput'],
    before: { label: 'Before', width: '84.91%', reading: '1,238 tok/s' },
    after: { label: 'After', width: '100%', reading: '1,458 tok/s' },
    caption:
      'Merged PR #447 (multithreaded AVX2 CPU all-reduce) measured on six RTX 3090s. Decode speed was unchanged.',
  },
  fair: {
    tab: 'PR #448 · Concurrent stream',
    heading: 'ExLlamaV3 PR #448',
    scope: '6 × RTX 3090 benchmark · 33K ingest',
    value: '6.7',
    unit: '×',
    label: ['concurrent stream', 'speed under load'],
    before: { label: 'Before', width: '14.92%', reading: '3.7 tok/s' },
    after: { label: 'After', width: '100%', reading: '24.8 tok/s' },
    caption:
      'Merged PR #448 (fair scheduling) during a 33,620-token concurrent prompt ingest. Max pause fell from 0.90 s to 0.50 s; solo decode stayed unchanged (~75 tok/s).',
  },
}

function InferenceFigure() {
  const [selected, setSelected] = useState('cold')
  const benchmark = inferenceBenchmarks[selected]

  return (
    <figure className="project-figure inference-figure">
      <div className="figure-heading">
        <span>{benchmark.heading}</span>
        <span>{benchmark.scope}</span>
      </div>
      <div
        className="figure-toggle"
        role="group"
        aria-label="Choose an upstream benchmark"
      >
        {Object.entries(inferenceBenchmarks).map(([key, item]) => (
          <button
            key={key}
            type="button"
            aria-pressed={selected === key}
            onClick={() => setSelected(key)}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="benchmark-result">
          <strong>
            {benchmark.value}
            <span>{benchmark.unit}</span>
          </strong>
          <p>
            {benchmark.label[0]}
            <br />
            {benchmark.label[1]}
          </p>
        </div>
        <div className="comparison-bars">
          <div>
            <span>{benchmark.before.label}</span>
            <div className="comparison-track">
              <div style={{ width: benchmark.before.width }} />
            </div>
            <strong>{benchmark.before.reading}</strong>
          </div>
          <div>
            <span>{benchmark.after.label}</span>
            <div className="comparison-track">
              <div style={{ width: benchmark.after.width }} />
            </div>
            <strong>{benchmark.after.reading}</strong>
          </div>
        </div>
      </div>
      <figcaption>{benchmark.caption}</figcaption>
    </figure>
  )
}

const figures = {
  'property-platform': PropertyFigure,
  'workflow-migration': MigrationFigure,
  'realtime-platform': StreamFigure,
  'local-inference': InferenceFigure,
}
export default function ProjectFigure({ slug }) {
  const Figure = figures[slug]
  return Figure ? <Figure /> : null
}
