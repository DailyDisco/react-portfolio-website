export const caseStudies = [
  {
    slug: 'property-platform',
    number: '01',
    category: 'Product engineering · Technical leadership',
    title: 'Emmut property management',
    cover: {
      src: '/work/emmut-cover-editorial.webp',
      alt: 'Conceptual property network maquette with three ceramic buildings routed into a graphite dispatch hub.',
      caption: 'Property workflows · conceptual illustration',
    },
    cardTitle: 'Emmut',
    cardSummary:
      'Property management for 1,000+ units. Led four developers; reduced daily admin work from 3 hours to 1 per employee.',
    visual: {
      src: '/work/emmut-maintenance-desktop.png',
      alt: 'Actual Emmut maintenance-worker management dialog rendered with synthetic demo workers.',
      caption: 'Emmut UI · synthetic demo data',
    },
    summary:
      'I led architecture and delivery with a four-developer team. The platform manages 1,000+ property units and cut daily admin work from 3 hours to 1 per employee.',
    outcome: '3 hours → 1 hour of daily admin work',
    role: 'Full Stack Engineer · DFW Software Consulting',
    period: 'March 2025 - Present',
    brief: {
      ownership:
        'Led architecture, schema design, and releases with a four-developer team for a platform managing 1,000+ property units.',
      decision:
        'Use durable PostgreSQL jobs, idempotent requests, and bounded retries so building-alert emails can recover from interrupted workers.',
      verification:
        'Exercised interrupted and concurrent workers against real PostgreSQL and SMTP. Measured daily administrative work fell from three hours to one per employee.',
    },
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker'],
    highlights: [
      { value: '1,000+', label: 'property units managed' },
      { value: '2 hours', label: 'saved per employee each day' },
      { value: '4', label: 'developers on the team' },
    ],
    challenge:
      'Emmut Properties needed to replace legacy SQL Server property software with a modern PostgreSQL and Prisma architecture while supporting daily management of more than 1,000 units. Invoicing, financial calculations, and reporting consumed hours of staff time. The replacement needed to make those workflows easier and keep operational tasks dependable.',
    approach: [
      {
        title: 'Architecture and releases',
        body: 'Working with a four-developer team at DFW Software Consulting, I led architecture, releases, and schema design migrating legacy SQL Server workflows to Next.js, TypeScript, PostgreSQL, and Prisma around a shared operational model.',
      },
      {
        title: 'Invoicing and reporting automation',
        body: 'I automated invoicing, financial calculations, and reporting so staff could spend less time repeating administrative steps. The measured result was a reduction from three hours to one hour of daily administrative work per employee.',
      },
      {
        title: 'Durable email delivery',
        body: 'I rebuilt building-alert email delivery around durable PostgreSQL jobs, idempotent requests, and bounded retries. I tested interrupted and concurrent workers against real PostgreSQL and SMTP to check how delivery behaved when execution failed or overlapped.',
      },
      {
        title: 'Checks that exercise the real database',
        body: 'I found that the integration-test command was skipping its database suites. I restored tests against disposable PostgreSQL and made missing setup fail explicitly. Batching Git reads also reduced a repository-wide hook scan from 9.8 seconds to 0.2 seconds without removing validation gates.',
      },
    ],
    results: [
      'Replaced legacy software with a platform managing 1,000+ property units.',
      'Reduced measured daily administrative work by two hours per employee.',
      'Delivered background email processing with explicit retry and recovery behavior.',
    ],
    links: [],
  },
  {
    slug: 'workflow-migration',
    number: '02',
    category: 'Cloud migration · Data engineering',
    title: 'AWS to Railway workflow migration',
    cover: {
      src: '/work/migration-concept.webp',
      alt: 'Conceptual illustration of graphite and cream compute modules connected by cobalt routing lines.',
      caption: 'Workflow migration · conceptual illustration',
    },
    cardTitle: 'AWS → Railway',
    cardSummary:
      'Moved seven production lead workflows from AWS/Kestra to Railway/n8n, with durable intake and safer retries.',
    visual: {
      src: '/work/migration-map.svg',
      alt: 'Architecture overview showing seven lead workflows moving from Kestra on AWS to n8n on Railway.',
      caption: 'Architecture overview',
    },
    summary:
      'I migrated seven production lead workflows from Kestra on AWS to n8n on Railway for Craft Digital. The new intake saves submissions before processing them.',
    outcome: '7 production lead workflows migrated',
    role: 'Full Stack Engineer · Craft Digital',
    period: 'July 2026 - Present',
    brief: {
      ownership:
        'Migrated seven production lead workflows for Craft Digital, with responsibility for intake durability, cutover checks, and reporting pipelines.',
      decision:
        'Persist submissions before acknowledging them; publish reporting snapshots atomically so readers do not see partial or mixed generations.',
      verification:
        'Checked production routes and the workflow cutover. Built reporting recovery, reconciliation, and rollback checks; full AWS retirement remains a separate milestone.',
    },
    stack: [
      'Python',
      'n8n',
      'Railway',
      'Kestra',
      'AWS',
      'dbt',
      'PostgreSQL',
      'Next.js',
    ],
    highlights: [
      { value: '7', label: 'production lead workflows migrated' },
      {
        value: '27 + 1',
        label: 'franchise tenants plus corporate in reporting builds',
      },
      { value: 'Sep 2026', label: 'lead workflow cutover' },
    ],
    challenge:
      'Joshua Tree Experts needed to move lead intake from Kestra on AWS to n8n on Railway. The work also spanned financial reporting and tenant-facing dashboards, where partial data, inconsistent snapshots, and failed executions needed explicit handling.',
    approach: [
      {
        title: 'Durable intake and the production cutover',
        body: 'I built intake that persists a payload before acknowledging it, with crash recovery and payload reconciliation. Seven production lead workflows moved to n8n on Railway, with route checks and independent verification of the cutover.',
      },
      {
        title: 'Reporting pipelines and atomic publication',
        body: 'I engineered Python and dbt pipelines for 27 franchise tenants plus corporate. Validation runs before the exclusive-lock phase, so existing reports remain readable during those checks. Publication preserves the previous generation on failure, supports rollback, and measures actual reader-blocking time.',
      },
      {
        title: 'Tenant-scoped dashboard readers',
        body: 'I bound tenant-scoped Next.js dashboard drilldowns and freshness indicators to their underlying data generation. This keeps a drilldown consistent with the report it came from and prevents rolled-back data from appearing newly updated. Publication checks also reject incomplete or mixed-generation audience exports.',
      },
    ],
    results: [
      'Completed the production cutover of seven lead-intake workflows.',
      'Built reporting pipelines covering 27 franchise tenants and corporate.',
      'Implemented recovery, rollback, and publication checks across intake and reporting.',
    ],
    links: [],
    note: 'Lead-intake workflows are in production. Reporting work covers implementation and validation; full AWS retirement is a separate milestone.',
  },
  {
    slug: 'realtime-platform',
    number: '03',
    category: 'Backend engineering · Real-time systems',
    title: 'Confidential mixed reality platform',
    summary:
      'Shared state, resumable events, search, and API compatibility for a confidential platform and its Unity client.',
    outcome: 'Resumable events with scoped access',
    role: 'Backend engineering lead · Lumara client engagement',
    period: 'Ongoing client work',
    brief: {
      ownership:
        'Led backend work spanning shared state, real-time event delivery, scoped permissions, and compatibility with the Unity client.',
      decision:
        'Use resumable streams and bounded queues with channel authorization, so reconnects and slow consumers have explicit handling.',
      verification:
        'Exercised failure handling with integration tests and added a CI gate comparing generated OpenAPI contracts with Unity C# calls and models.',
    },
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'AWS',
      'Terraform',
      'Unity / C#',
    ],
    highlights: [
      { value: 'Redis', label: 'shared application state' },
      { value: 'SSE', label: 'resumable event delivery' },
      { value: 'OpenAPI', label: 'Unity contract checks' },
    ],
    challenge:
      'Keep a Unity client and its backend in sync through disconnects, shared-state changes, and API updates, while enforcing access boundaries.',
    approach: [
      {
        title: 'State, streams, and access',
        body: 'I implemented Redis-backed state, resumable server-sent events, bounded queues, backpressure, and channel authorization. Integration tests exercised failure handling. Scoped permissions and Cognito safeguards cover sensitive account changes and audit events.',
      },
      {
        title: 'Search with explicit failure handling',
        body: 'I built image-driven search with validated model outputs and fallbacks for malformed responses, then connected semantic retrieval to query-aware recommendations. These changes are in the backend service; client rollout is a separate step.',
      },
      {
        title: 'Keeping client and API changes compatible',
        body: 'I added a CI gate that generates the current OpenAPI contract and compares it with Unity C# call sites and models. This catches drift between repositories before integration. I also defined development ElastiCache infrastructure in Terraform with private subnets and application-scoped security groups.',
      },
    ],
    results: [
      'Merged shared-state and resumable-stream implementations with integration coverage.',
      'Added scoped authorization and account-security safeguards.',
      'Merged image-driven search and semantic retrieval changes in the backend service.',
      'Added a client/API compatibility gate to CI.',
    ],
    links: [],
    note: 'Client details are confidential. The Terraform work covers infrastructure definitions for the development environment.',
  },
  {
    slug: 'local-inference',
    number: '04',
    category: 'GPU infrastructure · Open source',
    title: 'Local LLM inference and upstream fixes',
    cover: {
      src: '/work/inference-concept.webp',
      alt: 'Conceptual 8-card matte graphite GPU workstation connected by cobalt cable to a single-GPU sidecar tower.',
      caption: 'Local compute · conceptual illustration',
    },
    cardTitle: 'Local AI & open source',
    cardSummary:
      'Three fixes merged upstream. Cold prompts improved 18% and concurrent streaming rose from 3.7 to 24.8 tok/s.',
    visual: {
      src: '/work/inference-benchmark.svg',
      alt: 'Six GPU plates alongside measured cold prompt throughput rising from 1,238 to 1,458 tokens per second.',
      caption: 'Six-GPU benchmark · merged fixes',
    },
    summary:
      'I run 240 GiB of local GPU memory across eight RTX 3090s and an RTX A6000 using LiteLLM, TabbyAPI (ExLlamaV3), and vLLM. Operating the stack led to three merged upstream fixes.',
    outcome:
      '3 upstream fixes merged (+18% cold prompts; 6.7× faster concurrent streaming)',
    role: 'Independent infrastructure owner · Open-source contributor',
    period: 'Ongoing · Upstream fixes merged October 2026',
    brief: {
      ownership:
        'Built and operate a two-host, nine-GPU inference cluster (8 × RTX 3090 running Qwen3.8-Flash-Next + two Inkling instances, plus a Proxmox RTX A6000 Inkling worker) behind LiteLLM; traced bottlenecks and recovery bugs into ExLlamaV3 and TabbyAPI.',
      decision:
        'Route coding agents through LiteLLM across TabbyAPI/ExLlamaV3 and three vLLM Inkling workers; parallelize CPU all-reduce with AVX2, add fair generation scheduling, and release old generators before allocating replacements.',
      verification:
        'Measured 1,238 → 1,458 cold-prompt tokens/second and 3.7 → 24.8 concurrent streaming tokens/second on six GPUs, with solo decode unchanged. All three fixes merged.',
    },
    stack: [
      'C++',
      'Python',
      'LiteLLM',
      'TabbyAPI',
      'ExLlamaV3',
      'vLLM',
      'Linux',
      'Proxmox',
      'Docker',
      'Tailscale',
    ],
    highlights: [
      { value: '9 GPUs', label: '8 × RTX 3090 + 1 × RTX A6000' },
      { value: '240 GiB', label: 'combined local inference VRAM' },
      { value: '3', label: 'fixes merged upstream' },
    ],
    challenge:
      'My local inference cluster serves coding agents across nine GPUs (240 GiB VRAM): an eight-RTX-3090 workstation running one Qwen3.8-Flash-Next instance on TabbyAPI/ExLlamaV3 (4 GPUs) and two Inkling-2-Mini instances on vLLM (4 GPUs), paired with a third Inkling-2-Mini long-context worker on an RTX A6000 (48 GiB) in Proxmox, all unified behind LiteLLM. Operating multi-user agent workloads exposed a CPU communication bottleneck during prompt processing, severe streaming stalls during concurrent long-prompt ingestion, and a cache-lifetime problem during error recovery.',
    approach: [
      {
        title: 'Multi-host inference routing with LiteLLM, TabbyAPI, and vLLM',
        body: 'LiteLLM exposes an OpenAI-compatible gateway across two GPU hosts: four RTX 3090s serve Qwen3.8-Flash-Next through TabbyAPI and ExLlamaV3, four RTX 3090s run two load-balanced vLLM Inkling-2-Mini instances, and a Proxmox RTX A6000 (48 GiB) handles long-context vLLM Inkling requests and overflow.',
      },
      {
        title: 'ExLlamaV3 CPU all-reduce performance',
        body: 'In ExLlamaV3 (PR #447), I implemented multithreaded AVX2 CPU all-reduce for tensor-parallel inference. Cold prompt throughput rose from 1,238 to 1,458 tokens per second in my six-GPU benchmark, an 18% improvement. Decode speed remained unchanged.',
      },
      {
        title: 'ExLlamaV3 fair scheduling under concurrent load',
        body: 'In ExLlamaV3 (PR #448), I added opt-in fair_gen_rounds and fair_chunk_size scheduling between prompt ingestion and token generation. In my six-GPU benchmark during a 33,620-token concurrent prompt ingest, active streaming stayed at 24.8 tokens per second instead of dropping to 3.7 (max token pause dropped from 0.90 s to 0.50 s), trading longer background ingest (62 s vs 29 s) while keeping solo decode unchanged.',
      },
      {
        title: 'TabbyAPI generator replacement',
        body: 'In TabbyAPI (PR #493), I changed generator replacement to release the old instance before constructing its replacement. This prevents overlapping main-process host caches during that recovery path. A regression test checks object release.',
      },
      {
        title: 'Homelab provisioning and operations',
        body: 'Alongside inference, I operate Proxmox virtual machines and self-hosted services with Linux, Docker Compose, Caddy, and Cloudflare Tunnels. Provisioning includes Tailscale-only administration, metrics, and logs from first boot.',
      },
      {
        title: 'Active upstream work in ExLlamaV3, TabbyAPI, and Hermes',
        body: 'As of November 2026, active open contributions cover empty TP rank CPU page-cache shard handling (#616) and fused-decode LoRA adapter support (#607) in ExLlamaV3, wiring LoRA loading/listing/unloading in TabbyAPI (#526), and desktop plugin sharing and update fixes in Hermes Agent (#159347, #145397, #136021).',
      },
    ],
    results: [
      'Three upstream fixes merged across ExLlamaV3 (#447, #448) and TabbyAPI (#493).',
      'Measured 18% higher cold prompt throughput (1,238 to 1,458 tok/s) on the six-GPU setup.',
      'Improved concurrent streaming speed from 3.7 to 24.8 tok/s during long prompt ingestion with solo decode unchanged.',
      'Added regression coverage for the generator-release ordering fix.',
    ],
    links: [
      {
        label: 'ExLlamaV3 #447 · AVX2 CPU all-reduce',
        url: 'https://github.com/turboderp-org/exllamav3/pull/447',
        status: 'merged',
      },
      {
        label: 'ExLlamaV3 #448 · Fair generation scheduling',
        url: 'https://github.com/turboderp-org/exllamav3/pull/448',
        status: 'merged',
      },
      {
        label: 'TabbyAPI #493 · Generator recovery release order',
        url: 'https://github.com/theroyallab/tabbyAPI/pull/493',
        status: 'merged',
      },
      {
        label: 'ExLlamaV3 #616 · Empty TP cache shard handling',
        url: 'https://github.com/turboderp-org/exllamav3/pull/616',
        status: 'open',
      },
      {
        label: 'ExLlamaV3 #607 · Fused-decode LoRA support',
        url: 'https://github.com/turboderp-org/exllamav3/pull/607',
        status: 'open',
      },
      {
        label: 'TabbyAPI #526 · ExLlamaV3 LoRA endpoints',
        url: 'https://github.com/theroyallab/tabbyAPI/pull/526',
        status: 'open',
      },
      {
        label: 'Hermes Agent #159347 · Plugin install link sharing',
        url: 'https://github.com/NousResearch/hermes-agent/pull/159347',
        status: 'open',
      },
    ],
  },
]

export const getCaseStudy = (slug) =>
  caseStudies.find((caseStudy) => caseStudy.slug === slug)

export const featuredCaseStudies = [
  'property-platform',
  'workflow-migration',
  'local-inference',
].map(getCaseStudy)
