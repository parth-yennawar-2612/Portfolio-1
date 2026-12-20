/**
 * ATELIER PORTFOLIO DATA CONFIG
 * Edit this file to customize projects, experience, process, capabilities, and endorsements.
 */

window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "kinetix-os",
      number: "01",
      featured: true,
      category: "systems",
      categoryLabel: "Design Systems",
      year: "2026",
      client: "Kinetix Cloud",
      role: "Lead Design Architect",
      title: "Kinetix Foundry — Multi-Brand Token & UI Architecture",
      summary:
        "Architected a unified design token pipeline and 64 accessible React primitives powering four enterprise SaaS surfaces across web and desktop.",
      impact: "-54% UI delivery time · 100% WCAG AA",
      tags: ["Design Tokens", "React 19", "Radix Primitives", "Figma API", "CSS Layers"],
      metrics: [
        { value: "64", label: "Core UI Primitives" },
        { value: "-54%", label: "Feature Handoff Time" },
        { value: "99.4", label: "Lighthouse Accessibility" }
      ],
      challenge:
        "Four acquired product teams maintained fragmented CSS libraries with inconsistent keyboard navigation, conflicting spacing scales, and duplicate dark-mode overrides.",
      architecture:
        "Built a W3C-aligned semantic token compiler that transforms Figma variables directly into typed CSS custom properties and zero-runtime React primitives with deterministic focus management.",
      outcomes: [
        "Automated Figma-to-GitHub token PRs with visual regression snapshots.",
        "Reduced CSS bundle footprint across core dashboards by 41%.",
        "Adopted by 38 engineers across 5 squads within 90 days."
      ],
      liveUrl: "https://example.com/kinetix",
      artwork: `
        <svg class="project-artwork" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="440" height="260" rx="16" fill="var(--surface)" stroke="var(--border-strong)"/>
          <rect x="26" y="26" width="130" height="228" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <circle cx="46" cy="46" r="5" fill="var(--accent)"/>
          <circle cx="62" cy="46" r="5" fill="var(--border-strong)"/>
          <circle cx="78" cy="46" r="5" fill="var(--border-strong)"/>
          <rect x="40" y="68" width="102" height="10" rx="5" fill="var(--text-primary)" opacity="0.8"/>
          <rect x="40" y="90" width="84" height="8" rx="4" fill="var(--text-muted)" opacity="0.45"/>
          <rect x="40" y="110" width="94" height="8" rx="4" fill="var(--text-muted)" opacity="0.3"/>
          <rect x="40" y="142" width="102" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <rect x="52" y="156" width="54" height="7" rx="3.5" fill="var(--accent)"/>
          <rect x="52" y="170" width="76" height="5" rx="2.5" fill="var(--accent)" opacity="0.5"/>
          <rect x="172" y="26" width="262" height="104" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="190" y="44" width="68" height="68" rx="10" fill="var(--accent)"/>
          <rect x="272" y="44" width="68" height="68" rx="10" fill="var(--accent-2)"/>
          <rect x="354" y="44" width="62" height="68" rx="10" fill="var(--surface-muted)" stroke="var(--border-strong)"/>
          <rect x="172" y="144" width="126" height="110" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <path d="M190 226 L214 196 L238 208 L266 168 L282 182" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="266" cy="168" r="4.5" fill="var(--accent)"/>
          <rect x="310" y="144" width="124" height="110" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="328" y="164" width="88" height="12" rx="6" fill="var(--text-primary)" opacity="0.85"/>
          <rect x="328" y="186" width="66" height="8" rx="4" fill="var(--text-muted)" opacity="0.4"/>
          <rect x="328" y="210" width="88" height="26" rx="13" fill="var(--text-primary)"/>
        </svg>`
    },
    {
      id: "sonora-spatial",
      number: "02",
      featured: false,
      category: "interactive",
      categoryLabel: "3D & Motion",
      year: "2026",
      client: "Sonora Labs",
      role: "Creative Technologist",
      title: "Sonora Spatial — Browser-Native Neural Audio Studio",
      summary:
        "Real-time WebGL acoustic field visualizer paired with low-latency WebAudio stem sculpting and tactile rotary controls.",
      impact: "60 FPS WebGL · FWA of the Day",
      tags: ["Three.js", "WebAudio API", "GLSL Shaders", "TypeScript"],
      metrics: [
        { value: "60fps", label: "Shader Frame Budget" },
        { value: "<11ms", label: "Audio-Visual Sync" },
        { value: "180k", label: "Launch Week Sessions" }
      ],
      challenge:
        "Desktop audio plugins felt intimidating for creators testing spatial stems on the web, while naive canvas visualizers dropped frames on laptop GPUs.",
      architecture:
        "Wrote custom instanced GLSL vertex displacement shaders driven by FFT audio buffers offloaded to a WebWorker, paired with hardware-accelerated spring knobs.",
      outcomes: [
        "Featured by Chrome Experiments & FWA of the Day.",
        "Sustained 60fps across mobile Safari and integrated GPUs.",
        "Cut onboarding drop-off in half via interactive guided presets."
      ],
      liveUrl: "https://example.com/sonora",
      artwork: `
        <svg class="project-artwork" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="440" height="260" rx="16" fill="var(--surface)" stroke="var(--border-strong)"/>
          <circle cx="230" cy="126" r="82" stroke="var(--border-strong)" stroke-dasharray="4 4"/>
          <circle cx="230" cy="126" r="56" stroke="var(--accent)" stroke-width="1.5"/>
          <circle cx="230" cy="126" r="24" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <path d="M46 126 Q92 78 138 126 T230 126 T322 126 T414 126" stroke="var(--accent-2)" stroke-width="2.2" fill="none"/>
          <path d="M46 126 Q92 174 138 126 T230 126 T322 126 T414 126" stroke="var(--accent)" stroke-width="1.8" opacity="0.7" fill="none"/>
          <rect x="34" y="220" width="392" height="32" rx="8" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="48" y="232" width="140" height="8" rx="4" fill="var(--accent)"/>
          <circle cx="386" cy="236" r="6" fill="var(--text-primary)"/>
          <circle cx="408" cy="236" r="6" fill="var(--accent-2)"/>
        </svg>`
    },
    {
      id: "meridian-ledger",
      number: "03",
      featured: false,
      category: "product",
      categoryLabel: "Web Platforms",
      year: "2025",
      client: "Meridian Treasury",
      role: "Staff Product Engineer",
      title: "Meridian — Institutional Liquidity & Risk Cockpit",
      summary:
        "High-density real-time treasury platform handling multi-currency settlement flows, keyboard-first command palettes, and live stress testing.",
      impact: "$4.2B Monthly Volume · 0.4s TTI",
      tags: ["Next.js", "WebSockets", "Canvas Charts", "Command-K"],
      metrics: [
        { value: "$4.2B", label: "Monthly Flows" },
        { value: "420ms", label: "Interaction Latency" },
        { value: "4.9/5", label: "CFO Usability Score" }
      ],
      challenge:
        "Treasury analysts navigated 14 disconnected spreadsheets and slow legacy tables to approve cross-border liquidity moves under tight market windows.",
      architecture:
        "Engineered virtualized data grids with Canvas sparklines, optimistic mutation queues, and a deterministic Cmd+K command router for zero-mouse execution.",
      outcomes: [
        "Shortened daily cash-positioning workflow from 45m to 6m.",
        "Zero layout shift under 200+ websocket price ticks per second.",
        "Passed SOC2 front-end security & CSP hardening audit."
      ],
      liveUrl: "https://example.com/meridian",
      artwork: `
        <svg class="project-artwork" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="440" height="260" rx="16" fill="var(--surface)" stroke="var(--border-strong)"/>
          <rect x="28" y="28" width="404" height="34" rx="8" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="44" y="40" width="112" height="10" rx="5" fill="var(--text-primary)" opacity="0.75"/>
          <rect x="336" y="37" width="82" height="16" rx="8" fill="var(--accent-soft)" stroke="var(--accent)"/>
          <rect x="28" y="76" width="256" height="174" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <path d="M48 214 L92 184 L132 194 L178 134 L218 148 L266 102" stroke="var(--accent)" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M48 228 L266 228" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
          <rect x="298" y="76" width="134" height="80" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="314" y="94" width="66" height="8" rx="4" fill="var(--text-muted)" opacity="0.5"/>
          <rect x="314" y="114" width="98" height="18" rx="4" fill="var(--accent-2)"/>
          <rect x="298" y="170" width="134" height="80" rx="10" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="314" y="188" width="76" height="8" rx="4" fill="var(--text-muted)" opacity="0.5"/>
          <rect x="314" y="208" width="92" height="18" rx="4" fill="var(--text-primary)"/>
        </svg>`
    },
    {
      id: "atelier-horology",
      number: "04",
      featured: false,
      category: "brand",
      categoryLabel: "Brand Flagships",
      year: "2025",
      client: "Vespera Genève",
      role: "Art Director & Dev",
      title: "Vespera — Editorial Horology Flagship & Calibre Explorer",
      summary:
        "Bespoke digital flagship for an independent Swiss watchmaker featuring exploded mechanical calibre layers and quiet typographic luxury.",
      impact: "+168% Bespoke Inquiries · Awwwards SOTD",
      tags: ["Editorial Grid", "SVG Mechanics", "Smooth Scroll", "Headless Commerce"],
      metrics: [
        { value: "+168%", label: "Collector Inquiries" },
        { value: "3m 42s", label: "Avg. Time on Site" },
        { value: "98", label: "Performance Score" }
      ],
      challenge:
        "Generic luxury e-commerce templates flattened the craftsmanship behind Vespera's hand-finished tourbillon calibres.",
      architecture:
        "Crafted an asymmetric Swiss grid paired with scroll-scrubbed vector calibre blueprints and tactile micro-transitions modeled after mechanical escapements.",
      outcomes: [
        "Awarded Awwwards Site of the Day & Developer Award.",
        "Sold out inaugural 50-piece Collector Edition within 14 days.",
        "Sub-second page transitions across 18 editorial stories."
      ],
      liveUrl: "https://example.com/vespera",
      artwork: `
        <svg class="project-artwork" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="440" height="260" rx="16" fill="var(--surface)" stroke="var(--border-strong)"/>
          <circle cx="156" cy="140" r="88" stroke="var(--text-primary)" stroke-width="1.8"/>
          <circle cx="156" cy="140" r="74" stroke="var(--border-strong)" stroke-dasharray="2 6"/>
          <circle cx="156" cy="140" r="18" stroke="var(--accent)" stroke-width="2"/>
          <line x1="156" y1="140" x2="156" y2="82" stroke="var(--text-primary)" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="156" y1="140" x2="204" y2="160" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
          <rect x="278" y="54" width="140" height="14" rx="4" fill="var(--text-primary)"/>
          <rect x="278" y="80" width="110" height="10" rx="4" fill="var(--accent)" opacity="0.85"/>
          <rect x="278" y="112" width="140" height="8" rx="4" fill="var(--text-muted)" opacity="0.35"/>
          <rect x="278" y="128" width="128" height="8" rx="4" fill="var(--text-muted)" opacity="0.35"/>
          <rect x="278" y="144" width="98" height="8" rx="4" fill="var(--text-muted)" opacity="0.35"/>
          <rect x="278" y="182" width="116" height="34" rx="17" fill="var(--text-primary)"/>
        </svg>`
    },
    {
      id: "canvas-synth",
      number: "05",
      featured: false,
      category: "product",
      categoryLabel: "Web Platforms",
      year: "2024",
      client: "Looma AI",
      role: "Founding Frontend Engineer",
      title: "Looma Canvas — Multiplayer Node-Based Research Workspace",
      summary:
        "Infinite spatial canvas enabling researchers to connect citations, synthesize documents, and collaborate live with CRDT sync.",
      impact: "120k Active Researchers · 10k Nodes @ 60fps",
      tags: ["HTML5 Canvas", "CRDT / Yjs", "Spatial Index", "React"],
      metrics: [
        { value: "10k+", label: "Nodes at 60fps" },
        { value: "120k", label: "Monthly Researchers" },
        { value: "0ms", label: "Local Pan/Zoom Lag" }
      ],
      challenge:
        "DOM-heavy node editors stuttered past 300 cards, breaking spatial memory during deep literature synthesis.",
      architecture:
        "Implemented a quadtree-culled hybrid renderer combining a crisp Canvas 2D viewport with virtualized interactive DOM overlays only for active selections.",
      outcomes: [
        "Scaled smoothly to 10,000+ linked nodes per board.",
        "Seamless offline-first conflict resolution via Yjs.",
        "Helped power Looma's $18M Series A product milestone."
      ],
      liveUrl: "https://example.com/looma",
      artwork: `
        <svg class="project-artwork" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="440" height="260" rx="16" fill="var(--surface)" stroke="var(--border-strong)"/>
          <path d="M138 92 C192 92 188 156 244 156" stroke="var(--accent)" stroke-width="2.2"/>
          <path d="M138 196 C192 196 188 156 244 156" stroke="var(--accent-2)" stroke-width="2.2"/>
          <path d="M332 156 L362 156" stroke="var(--text-primary)" stroke-width="2"/>
          <rect x="34" y="58" width="104" height="68" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
          <rect x="48" y="76" width="64" height="8" rx="4" fill="var(--accent)"/>
          <rect x="48" y="94" width="76" height="6" rx="3" fill="var(--text-muted)" opacity="0.4"/>
          <rect x="34" y="160" width="104" height="68" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
          <rect x="48" y="178" width="58" height="8" rx="4" fill="var(--accent-2)"/>
          <rect x="48" y="196" width="74" height="6" rx="3" fill="var(--text-muted)" opacity="0.4"/>
          <rect x="244" y="114" width="94" height="84" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
          <circle cx="291" cy="144" r="12" fill="var(--accent)"/>
          <rect x="262" y="168" width="58" height="7" rx="3.5" fill="var(--text-primary)"/>
          <rect x="362" y="122" width="66" height="68" rx="10" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
        </svg>`
    },
    {
      id: "monolith-motion",
      number: "06",
      featured: false,
      category: "brand",
      categoryLabel: "Brand Flagships",
      year: "2024",
      client: "Forma Architecture",
      role: "Interactive Designer",
      title: "Forma — Brutalist Spatial Archive & Exhibition Map",
      summary:
        "Interactive architectural monograph uniting high-resolution material textures, ambient scroll choreography, and structural blueprints.",
      impact: "CSSDA Best UI & Innovation",
      tags: ["Kinetic Type", "CSS Grid", "Accessible Motion", "Astro"],
      metrics: [
        { value: "3x", label: "Press Coverage" },
        { value: "0.8s", label: "First Contentful Paint" },
        { value: "100", label: "SEO & Best Practices" }
      ],
      challenge:
        "Forma needed an online exhibition space that respected quiet architectural pacing rather than noisy agency tropes.",
      architecture:
        "Built on Astro islands with zero-JS static editorial shells and targeted GPU-composited clip-path reveals respecting reduced-motion preferences.",
      outcomes: [
        "Won CSS Design Awards Best UI, Best UX, and Innovation.",
        "Zero cumulative layout shift across 120 archival photographs.",
        "Reduced hosting bandwidth by 68% with adaptive asset pipelines."
      ],
      liveUrl: "https://example.com/forma",
      artwork: `
        <svg class="project-artwork" viewBox="0 0 460 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="440" height="260" rx="16" fill="var(--surface)" stroke="var(--border-strong)"/>
          <rect x="36" y="34" width="166" height="212" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
          <line x1="36" y1="34" x2="202" y2="246" stroke="var(--border)"/>
          <line x1="202" y1="34" x2="36" y2="246" stroke="var(--border)"/>
          <rect x="74" y="88" width="90" height="104" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5"/>
          <rect x="226" y="34" width="198" height="96" fill="var(--bg-elevated)" stroke="var(--border)"/>
          <rect x="246" y="58" width="136" height="16" fill="var(--text-primary)"/>
          <rect x="246" y="86" width="94" height="10" fill="var(--accent)"/>
          <rect x="226" y="148" width="92" height="98" fill="var(--text-primary)"/>
          <rect x="332" y="148" width="92" height="98" fill="var(--bg-elevated)" stroke="var(--border-strong)"/>
        </svg>`
    }
  ],

  process: [
    {
      step: "01",
      title: "Discovery & First-Principles Audit",
      subtitle: "DECONSTRUCTING COMPLEXITY BEFORE TOUCHING PIXELS",
      description:
        "Every engagement begins by mapping user friction, business constraints, and technical bottlenecks. I audit existing flows, analytics, and design debt to identify the highest-leverage architecture.",
      deliverables: [
        "Product & UX Heuristic Audit",
        "Technical Architecture Blueprint",
        "Information Hierarchy Map",
        "Measurable KPI & Performance Targets"
      ]
    },
    {
      step: "02",
      title: "Visual Architecture & Systems",
      subtitle: "TYPOGRAPHIC RIGOR MEETS TOKENIZED SCALABILITY",
      description:
        "I establish an unmistakable visual language—pairing expressive editorial typography, semantic color tokens, and modular grids that scale smoothly from marketing flagships to dense web applications.",
      deliverables: [
        "Multi-Theme Design Token Spec",
        "Interactive Component Prototypes",
        "Responsive Grid & Breakpoint Rules",
        "Accessible Contrast & Focus System"
      ]
    },
    {
      step: "03",
      title: "Motion Choreography & Engineering",
      subtitle: "60FPS INTERACTION PHYSICS & RESILIENT CODE",
      description:
        "Interfaces come alive through purposeful physics. I build clean, typed frontend architectures using modern React, Canvas/WebGL shaders, and GPU-composited transitions that guide attention naturally.",
      deliverables: [
        "Production TypeScript & CSS Architecture",
        "Custom Canvas / WebGL Interactions",
        "Keyboard-First & ARIA Compliance",
        "Fluid Micro-Interaction Library"
      ]
    },
    {
      step: "04",
      title: "Telemetry, Polish & Launch",
      subtitle: "ZERO LAYOUT SHIFT, SUB-SECOND LOAD, LASTING HANDOFF",
      description:
        "Before shipping, I profile frame budgets, bundle sizes, and Core Web Vitals across real devices—delivering living documentation and clean handoffs so internal teams move faster long after launch.",
      deliverables: [
        "Core Web Vitals & Frame Profiling",
        "Cross-Browser & Touch QA Matrix",
        "Interactive Component Documentation",
        "Post-Launch Telemetry Review"
      ]
    }
  ],

  disciplines: [
    {
      id: "frontend",
      code: "SYS // 01",
      title: "Frontend & Application Architecture",
      tagline: "Type-safe, resilient web applications engineered for longevity and speed.",
      tools: ["TypeScript", "React 19", "Next.js", "Astro", "Vite", "State Machines", "WebSockets", "REST / GraphQL"],
      benchmarks: [
        { value: "99+", label: "Lighthouse Vitals" },
        { value: "<120ms", label: "Interaction to Next Paint" },
        { value: "0.00", label: "Cumulative Layout Shift" }
      ],
      notes:
        "Focused on deterministic state flows, keyboard navigation, optimistic UX, and clean module boundaries without unnecessary runtime bloat."
    },
    {
      id: "design-systems",
      code: "SYS // 02",
      title: "Design Systems & Token Engineering",
      tagline: "Bridging Figma variables and production codebases with zero drift.",
      tools: ["CSS Custom Properties", "W3C Design Tokens", "Radix / Aria", "Storybook", "Playwright Visuals", "Style Dictionary"],
      benchmarks: [
        { value: "100%", label: "WCAG AA Contrast" },
        { value: "60+", label: "Accessible Primitives" },
        { value: "2x", label: "Team Shipping Velocity" }
      ],
      notes:
        "Crafting living component ecosystems with strict accessibility defaults, automated token sync, and multi-brand theme support."
    },
    {
      id: "motion",
      code: "SYS // 03",
      title: "Creative Coding, Motion & 3D",
      tagline: "Tactile shaders, physics-driven UI, and editorial storytelling.",
      tools: ["HTML5 Canvas", "Three.js / WebGL", "GLSL Shaders", "GSAP", "SVG Choreography", "WebAudio API"],
      benchmarks: [
        { value: "60fps", label: "Locked Frame Pacing" },
        { value: "GPU", label: "Composited Transforms" },
        { value: "A11y", label: "Reduced-Motion Aware" }
      ],
      notes:
        "Every animation earns its place—clarifying spatial relationships, rewarding curiosity, and gracefully respecting user motion settings."
    },
    {
      id: "product",
      code: "SYS // 04",
      title: "Product Strategy & Art Direction",
      tagline: "Turning ambiguous founder visions into unmistakable digital flagships.",
      tools: ["Figma", "Interactive Prototyping", "UX Research", "Editorial Typography", "Conversion Design", "Information Architecture"],
      benchmarks: [
        { value: "+140%", label: "Avg. Engagement Lift" },
        { value: "42", label: "Products Shipped" },
        { value: "7 yrs", label: "Global Advisory" }
      ],
      notes:
        "Combining Swiss editorial hierarchy with crisp product positioning so visitors immediately grasp value within three seconds."
    }
  ],

  experience: [
    {
      period: "2024 — PRESENT",
      role: "Principal Creative Developer & Founder",
      company: "Vance Atelier",
      location: "Remote · Global"
    },
    {
      period: "2022 — 2024",
      role: "Staff Frontend Architect",
      company: "Meridian Treasury",
      location: "New York / Remote"
    },
    {
      period: "2020 — 2022",
      role: "Senior Design Engineer",
      company: "Looma AI Labs",
      location: "San Francisco"
    },
    {
      period: "2019 — 2020",
      role: "Interactive Product Designer",
      company: "Studio Kōan",
      location: "London / Tokyo"
    }
  ],

  endorsements: [
    {
      quote:
        "Aarav is the rare hybrid who writes rock-solid systems architecture in the morning and refines typography and shader physics by afternoon. Our flagship launch tripled enterprise demos in three weeks.",
      author: "Elena Rostova",
      role: "VP of Product, Kinetix Cloud"
    },
    {
      quote:
        "Working with Vance Atelier felt like adding an entire world-class design and engineering pod overnight. Every interaction detail was intentional, measurable, and effortlessly fast.",
      author: "Marcus Thorne",
      role: "Co-Founder & CTO, Meridian Treasury"
    },
    {
      quote:
        "He translated a century of mechanical watchmaking heritage into an interactive digital flagship that exceeded every collector expectation—without compromising speed or elegance.",
      author: "Julian Moreau",
      role: "Creative Director, Vespera Genève"
    }
  ],

  awards: [
    { badge: "AWWWARDS", title: "3× Site of the Day", detail: "Developer & Design Honors" },
    { badge: "FWA", title: "2× FWA of the Day", detail: "Interactive WebGL Craft" },
    { badge: "CSSDA", title: "4× Best UI / UX", detail: "Innovation & Motion" },
    { badge: "GITHUB", title: "Open Source Maintainer", detail: "4.8k+ Stars on UI Utilities" }
  ]
};
