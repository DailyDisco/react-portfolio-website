import { useEffect, useState } from 'react'
import { Cpu, Play, RotateCcw, Server, Workflow } from 'lucide-react'
import TechStack, { TechIcon } from '../TechStack'
import ServerExplorer from '../ServerExplorer'
import './style.css'

const views = {
  machine: {
    label: 'The machine',
    number: '01',
    category: 'Hardware',
    title: 'Nine GPUs. 240 GiB for local inference.',
    description:
      'An eight-RTX-3090 server (192 GiB) runs Qwen3.8-Flash-Next plus two Inkling instances, paired with an RTX A6000 (48 GiB) long-context Inkling worker on Proxmox.',
    details: [
      ['Primary host', '8 × NVIDIA RTX 3090', 'NVIDIA'],
      ['Primary VRAM', '24 GiB each · 192 GiB combined'],
      ['Worker host', '1 × NVIDIA RTX A6000 (48 GiB)', 'NVIDIA'],
      ['Total local VRAM', '240 GiB across 9 GPUs'],
    ],
    illustration:
      'Illustration of nine GPUs totaling 240 GiB: eight RTX 3090 GPUs (192 GiB) paired with an RTX A6000 worker host (48 GiB)',
    caption: 'Schematic illustration · 8 × RTX 3090 (192 GiB) + RTX A6000 (48 GiB)',
  },
  software: {
    label: 'The software',
    number: '02',
    category: 'Inference stack',
    title: 'From a coding agent to local compute.',
    description:
      'LiteLLM exposes an OpenAI-compatible gateway routing coding agents across TabbyAPI (ExLlamaV3) for Qwen3.8-Flash-Next on four 3090s, two vLLM Inkling instances on the other four 3090s, and a third vLLM Inkling worker on an RTX A6000.',
    details: [
      ['Gateway', 'LiteLLM (OpenAI-compatible)', 'LiteLLM'],
      ['Primary model', 'TabbyAPI + ExLlamaV3 (1 × Qwen Flash-Next)', 'ExLlamaV3'],
      ['Worker pool', 'vLLM (2 × 3090 Inkling + 1 × A6000 Inkling)', 'vLLM'],
    ],
    illustration:
      'Conceptual request path: coding agent, LiteLLM OpenAI-compatible gateway, then three local GPU lanes: TabbyAPI with ExLlamaV3 on four RTX 3090s, two vLLM Inkling workers on four RTX 3090s, and a vLLM RTX A6000 worker.',
    caption: 'Conceptual request path · LiteLLM, TabbyAPI & vLLM',
  },
  homelab: {
    label: 'The homelab',
    number: '03',
    category: 'Operations',
    title: 'Provisioning, networking, and recovery.',
    description:
      'My homelab is where I work through provisioning, networking, observability, and recovery for self-hosted services.',
    details: [
      ['Compute & delivery', ['Proxmox', 'Linux', 'Docker Compose']],
      ['Networking', ['Tailscale', 'Caddy']],
      ['Operations', 'Metrics, logs, backup and restore validation'],
    ],
    illustration:
      'Capabilities map linking Linux and Proxmox with Docker, Tailscale, Caddy, metrics, logs, and restore validation',
    caption: 'Capabilities map · Self-hosted infrastructure',
  },
}

function MachineDrawing() {
  return (
    <>
      <path className="lab-guide" d="M38 286H442" />
      {Array.from({ length: 8 }, (_, index) => (
        <g
          className={`lab-board ${index < 4 ? 'lab-board-flash' : 'lab-board-inkling'}`}
          key={index}
          transform={`translate(${42 + index * 6} ${36 + index * 27})`}
        >
          <path
            className="lab-board-edge"
            d="M0 17L31 0H186L218 20V35H34L0 23Z"
          />
          <path className="lab-board-face" d="M0 17L34 27H218L185 17Z" />
          <path className="lab-board-line" d="M34 27V35M43 30H100M111 30H175" />
          <path className="lab-board-chip" d="M125 5H151L167 14H141Z" />
          <path
            className="lab-board-circuit"
            d="M58 5H96L109 13M61 10H90M170 6H185"
          />
        </g>
      ))}
      <text className="lab-svg-total" x="366" y="102" textAnchor="middle">
        240
      </text>
      <text
        className="lab-svg-label lab-svg-accent"
        x="366"
        y="132"
        textAnchor="middle"
      >
        GiB · 9 GPUs
      </text>
      <path className="lab-trace lab-trace-accent" d="M366 146V180" />
      <circle className="lab-dot" cx="366" cy="180" r="4" />
      <g className="lab-board-a6000" transform="translate(296 194)">
        <rect x="0" y="0" width="140" height="58" rx="8" />
        <path className="lab-board-chip" d="M16 14H40L52 24H28Z" />
        <text className="lab-svg-secondary" x="70" y="45" textAnchor="middle">
          A6000 · 48G
        </text>
      </g>
    </>
  )
}

const routingScenarios = {
  flash: {
    label: 'Main coding',
    summary:
      'Coding agent → LiteLLM → TabbyAPI/ExLlamaV3 → 4 × RTX 3090 (Qwen3.8-Flash-Next, 262K ctx).',
    path: 'M114 70H260V128Q260 154 234 154H118Q92 154 92 180V200',
    target: { x: 92, y: 224 },
  },
  pool: {
    label: 'Fast workers',
    summary:
      'Coding agent → LiteLLM → vLLM load-balanced pool → 2 × Inkling-2-Mini on 4 × RTX 3090.',
    path: 'M114 70H260V150L244 166V200',
    target: { x: 244, y: 224 },
  },
  a6000: {
    label: '>150K context',
    summary:
      'Coding agent → LiteLLM smart promotion → vLLM → Proxmox RTX A6000 (48 GiB Inkling, 262K ctx).',
    path: 'M114 70H260V128Q260 154 286 154H370Q396 154 396 180V200',
    target: { x: 396, y: 224 },
  },
}

function SoftwareDrawing({ scenario, trace, onTraceComplete }) {
  const active = routingScenarios[scenario]
  return (
    <>
      <path className="lab-request-path" d={routingScenarios.flash.path} />
      <path className="lab-request-path" d={routingScenarios.pool.path} />
      <path className="lab-request-path" d={routingScenarios.a6000.path} />
      <path className="lab-request-path-active" d={active.path} />
      <path className="lab-arrow" d="M180 63L190 70L180 77" />

      <circle className="lab-operation-node" cx="92" cy="70" r="22" />
      <path
        className="lab-operation-icon"
        d="M83 64L90 70L83 76M94 77H103"
      />
      <text className="lab-svg-secondary" x="92" y="114" textAnchor="middle">
        Agent
      </text>

      <circle className="lab-operation-node" cx="260" cy="70" r="24" />
      <path className="lab-gateway" d="M250 56V84M260 56V84M270 56V84" />
      <text className="lab-svg-secondary" x="260" y="40" textAnchor="middle">
        LiteLLM
      </text>

      {[
        { key: 'flash', x: 92, top: 'TabbyAPI', sub: '4 × 3090' },
        { key: 'pool', x: 244, top: 'vLLM pool', sub: '2 × Inkling' },
        { key: 'a6000', x: 396, top: 'vLLM', sub: 'A6000 48G' },
      ].map((lane) => (
        <g
          key={lane.key}
          className={
            scenario === lane.key
              ? 'lab-lane-node is-selected'
              : 'lab-lane-node'
          }
        >
          <circle cx={lane.x} cy="224" r="22" />
          <circle className="lab-api-center" cx={lane.x} cy="224" r="7" />
          <text
            className="lab-svg-secondary"
            x={lane.x}
            y="272"
            textAnchor="middle"
          >
            {lane.top}
          </text>
          <text
            className="lab-svg-secondary"
            x={lane.x}
            y="298"
            textAnchor="middle"
          >
            {lane.sub}
          </text>
        </g>
      ))}

      {trace.run > 0 && (
        <g
          key={`${scenario}-${trace.run}`}
          className={`lab-request-trace${trace.status === 'complete' ? ' is-complete' : ''}`}
          aria-hidden="true"
        >
          <path
            className="lab-request-progress"
            d={active.path}
            pathLength="1"
          />
          <circle
            className="lab-request-node lab-request-agent"
            cx="92"
            cy="70"
            r="28"
          />
          <circle
            className="lab-request-node lab-request-gateway"
            cx="260"
            cy="70"
            r="30"
          />
          <circle
            className="lab-request-node lab-request-gpus"
            cx={active.target.x}
            cy={active.target.y}
            r="30"
            onAnimationEnd={() => onTraceComplete(trace.run)}
          />
        </g>
      )}
    </>
  )
}

function HomelabDrawing() {
  return (
    <>
      <path
        className="lab-trace"
        d="M135 170H178V56H206M178 132H206M178 208H206M178 170V284H206"
      />
      <g className="lab-server">
        <rect x="46" y="121" width="89" height="29" rx="3" />
        <rect x="46" y="156" width="89" height="29" rx="3" />
        <rect x="46" y="191" width="89" height="29" rx="3" />
        <path d="M60 135H106M60 170H106M60 205H106" />
        <circle cx="121" cy="135" r="2" />
        <circle cx="121" cy="170" r="2" />
        <circle cx="121" cy="205" r="2" />
      </g>
      <text className="lab-svg-label" x="92" y="260" textAnchor="middle">
        Proxmox
      </text>
      <text className="lab-svg-secondary" x="92" y="287" textAnchor="middle">
        Linux
      </text>
      <g className="lab-capability-labels">
        <circle className="lab-dot" cx="211" cy="56" r="4" />
        <text className="lab-svg-label" x="229" y="65">
          Docker Compose
        </text>
        <circle className="lab-dot" cx="211" cy="132" r="4" />
        <text className="lab-svg-label" x="229" y="141">
          Tailscale · Caddy
        </text>
        <circle className="lab-dot" cx="211" cy="208" r="4" />
        <text className="lab-svg-label" x="229" y="217">
          Metrics + logs
        </text>
        <circle className="lab-dot" cx="211" cy="284" r="4" />
        <text className="lab-svg-label" x="229" y="293">
          Restore checks
        </text>
      </g>
    </>
  )
}

const drawings = {
  machine: MachineDrawing,
  software: SoftwareDrawing,
  homelab: HomelabDrawing,
}
const controlIcons = { machine: Cpu, software: Workflow, homelab: Server }

export default function LabExplorer({ compact = false }) {
  const [selectedView, setSelectedView] = useState('machine')
  const [scenario, setScenario] = useState('flash')
  const [trace, setTrace] = useState({ run: 0, status: 'idle' })
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const view = views[selectedView]
  const Drawing = drawings[selectedView]

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    function updatePreference() {
      setReducedMotion(preference.matches)
      if (preference.matches) {
        setTrace((current) =>
          current.status === 'playing'
            ? { ...current, status: 'complete' }
            : current
        )
      }
    }
    if (typeof preference.addEventListener === 'function') {
      preference.addEventListener('change', updatePreference)
      return () => preference.removeEventListener('change', updatePreference)
    }
    if (typeof preference.addListener === 'function') {
      preference.addListener(updatePreference)
      return () => preference.removeListener(updatePreference)
    }
    return undefined
  }, [])

  function selectView(nextView) {
    if (nextView === selectedView) return
    setSelectedView(nextView)
    setTrace({ run: 0, status: 'idle' })
  }

  function selectScenario(nextScenario) {
    if (nextScenario === scenario) return
    setScenario(nextScenario)
    setTrace({ run: 0, status: 'idle' })
  }

  function traceRequest() {
    setTrace((current) => ({
      run: current.run + 1,
      status: reducedMotion ? 'complete' : 'playing',
    }))
  }

  function completeTrace(run) {
    setTrace((current) =>
      current.run === run ? { ...current, status: 'complete' } : current
    )
  }

  return (
    <section
      className={`lab-explorer${compact ? ' lab-explorer-compact' : ''}`}
      aria-label="Explore my infrastructure"
      data-view={selectedView}
    >
      <div
        className="lab-explorer-controls"
        role="group"
        aria-label="Choose an infrastructure view"
      >
        {Object.entries(views).map(([key, item]) => {
          const Icon = controlIcons[key]
          return (
            <button
              type="button"
              key={key}
              aria-pressed={selectedView === key}
              onClick={() => selectView(key)}
            >
              <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
      <div className="lab-explorer-content">
        <div
          className="lab-explorer-copy"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="lab-view-category">{view.category}</p>
          <h2>{view.title}</h2>
          <p>{view.description}</p>
        </div>
        <figure className="lab-explorer-figure">
          {selectedView === 'machine' ? (
            <ServerExplorer
              fallback={
                <svg
                  className="lab-explorer-drawing"
                  viewBox="0 0 480 330"
                  role="img"
                  aria-label={view.illustration}
                >
                  <MachineDrawing />
                </svg>
              }
            />
          ) : (
            <svg
              key={selectedView}
              className="lab-explorer-drawing"
              viewBox="0 0 480 330"
              role="img"
              aria-label={view.illustration}
            >
              <Drawing
                scenario={scenario}
                trace={trace}
                onTraceComplete={completeTrace}
              />
            </svg>
          )}
          <figcaption>{view.caption}</figcaption>
          {selectedView === 'software' && (
            <div className="lab-request-controls">
              <div
                className="lab-scenario-controls"
                role="group"
                aria-label="Choose a LiteLLM routing scenario"
              >
                {Object.entries(routingScenarios).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={scenario === key}
                    onClick={() => selectScenario(key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="lab-trace-button"
                data-umami-event="trace-litellm-request"
                onClick={traceRequest}
              >
                {trace.run > 0 ? (
                  <RotateCcw size={16} aria-hidden="true" />
                ) : (
                  <Play size={16} aria-hidden="true" />
                )}
                {trace.run > 0 ? 'Replay request trace' : 'Trace a request'}
              </button>
              <p className="lab-trace-status" role="status" aria-atomic="true">
                <span>
                  {trace.status === 'playing'
                    ? 'Tracing the conceptual request path.'
                    : trace.status === 'complete'
                      ? 'Trace complete.'
                      : 'Request path'}
                </span>
                {routingScenarios[scenario].summary}
              </p>
            </div>
          )}
        </figure>
        <dl className="lab-explorer-details">
          {view.details.map(([label, value, iconName]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className={iconName ? 'lab-detail-with-icon' : undefined}>
                {Array.isArray(value) ? (
                  <TechStack
                    items={value}
                    label={`${label} technologies`}
                    compact
                  />
                ) : (
                  <>
                    {iconName && <TechIcon name={iconName} size={18} />}
                    {value}
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
