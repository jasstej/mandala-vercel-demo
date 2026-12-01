"use client"

import { useState, useEffect, useMemo } from 'react'

type Section = 'overview' | 'architecture' | 'connect' | 'systems' | 'dashboard'

const NAV: { id: Section; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'connect', label: 'Connection Flow' },
  { id: 'systems', label: 'Systems' },
  { id: 'dashboard', label: 'Dashboard' },
]

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const services = [
  { name: 'Control Server', port: ':443', role: 'REST + agent WS + remote WS + SPA', status: 'online' as const, icon: '◈', detail: 'Root of trust: identity, policy, peer maps, audit' },
  { name: 'Relay', port: ':444', role: 'Opaque channel-muxed frame transporter', status: 'online' as const, icon: '⇌', detail: 'Untrusted transport — cannot read WG or tunnel payloads' },
  { name: 'Signal', port: ':8444', role: 'WebSocket ICE candidate exchange', status: 'online' as const, icon: '⌁', detail: 'NAT traversal for direct peer-to-peer links' },
  { name: 'PostgreSQL', port: ':5432', role: 'Source of truth (nodes, fleet, audit, apps)', status: 'online' as const, icon: '▤', detail: '24 migrations, hash-chained audit events' },
  { name: 'Redis', port: ':6379', role: 'Metrics / alerts side channel', status: 'online' as const, icon: '◐', detail: 'Health snapshots and alert fan-out' },
  { name: 'Control JSON', port: ':8443', role: 'Register / Authenticate / Map / Ping', status: 'online' as const, icon: '◇', detail: 'JSON-over-HTTP alternative to the agent WS' },
]

const devices = [
  { id: 'a1b2c3d4', hostname: 'ghost-laptop', os: 'Ubuntu 24.04', ip: '100.64.0.2', status: 'online' as const, role: 'exit node', cpu: 12, mem: 38 },
  { id: 'e5f6a7b8', hostname: 'lab-workstation', os: 'Debian 12', ip: '100.64.0.3', status: 'online' as const, role: 'agent', cpu: 8, mem: 24 },
  { id: 'c9d0e1f2', hostname: 'dev-pi', os: 'Raspberry Pi OS', ip: '100.64.0.4', status: 'online' as const, role: 'agent', cpu: 5, mem: 17 },
  { id: 'b3a4c5d6', hostname: 'old-tablet', os: 'Android 14', ip: '—', status: 'offline' as const, role: 'agent', cpu: 0, mem: 0 },
]

const capabilities = [
  { area: 'WireGuard mesh VPN', icon: '🕸', status: 'DONE' as const, detail: 'Direct P2P tunnels with ICE/NAT traversal, relay fallback, kernel TUN or userspace netstack.' },
  { area: 'Device identity', icon: '🪪', status: 'DONE' as const, detail: 'Persistent machine.key, stable node key, short-lived 24h node certificates from the built-in CA.' },
  { area: 'RBAC / ABAC policy', icon: '⛊', status: 'DONE' as const, detail: 'Default-deny engine with role, time, IP and device-posture conditions. Deny precedence.' },
  { area: 'Remote screen & input', icon: '🖥', status: 'DONE' as const, detail: 'Screen capture and input injection across X11, Wayland, Windows and Android accessibility.' },
  { area: 'Port-forward tunnels', icon: '⇌', status: 'DONE' as const, detail: 'TCP forwarders routed through encrypted relay channels with per-node v2 keys.' },
  { area: 'Exit nodes & subnet routes', icon: '🌐', status: 'DONE' as const, detail: 'nftables MASQUERADE egress and LAN subnet routing for agent-less devices.' },
  { area: 'Health monitoring', icon: '♡', status: 'DONE' as const, detail: 'CPU/mem/disk/network telemetry, mesh topology, alert rules with webhook/SMTP notifiers.' },
  { area: 'Audit event timeline', icon: '◔', status: 'PARTIAL' as const, detail: 'Hash-chained, HMAC-anchored event log with export and retention. Coverage still incomplete.' },
  { area: 'OIDC SSO & API keys', icon: '🔑', status: 'PARTIAL' as const, detail: 'OIDC login with PKCE and scoped API keys. TOTP implemented but not wired to login.' },
  { area: 'Enrollment tokens', icon: '🎫', status: 'PARTIAL' as const, detail: 'One-time, scoped, expiring, revocable tokens. Legacy master-key path still accepted.' },
  { area: 'Apps & signed updates', icon: '📦', status: 'PARTIAL' as const, detail: 'Ed25519-signed artifacts, assignments, pin/rollback. Scheduled check path not wired.' },
  { area: 'Invitations / multi-tenant', icon: '👥', status: 'PLANNED' as const, detail: 'Scoped friend enrollment and organization scoping are on the roadmap, not shipped.' },
]

const flowSteps = [
  { n: 1, title: 'Enroll', icon: '🪪', text: 'Agent presents machine.key + auth. Server issues a 24h node cert and assigns a 100.64.x.x mesh address.' },
  { n: 2, title: 'Authenticate', icon: '🔐', text: 'Handshake authorized by master key, HMAC join token, one-time enrollment token or valid node cert.' },
  { n: 3, title: 'Map', icon: '🗺', text: 'Server pushes policy-filtered peer map. Each agent learns only peers it is allowed to connect to.' },
  { n: 4, title: 'Traverse', icon: '⌁', text: 'Peers exchange ICE candidates via Signal, test direct UDP with MAC-verified checks.' },
  { n: 5, title: 'Connect', icon: '🕸', text: 'Direct WireGuard tunnel if confirmed; otherwise encrypted traffic rides the opaque relay.' },
  { n: 6, title: 'Operate', icon: '⚙', text: 'Screen, input, terminal, file and tunnel requests pass the policy engine and emit audit events.' },
]

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */

function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Mandala logo">
      <circle cx="16" cy="16" r="13" stroke="#00d4aa" strokeWidth="1.4" opacity="0.4" />
      <circle cx="16" cy="16" r="8" stroke="#00d4aa" strokeWidth="1.6" opacity="0.75" />
      <circle cx="16" cy="16" r="3.2" fill="#00d4aa" />
    </svg>
  )
}

function StatusPill({ status, label }: { status: 'online' | 'offline' | 'warn'; label?: string }) {
  const colors = {
    online: { bg: 'rgba(0,212,170,.12)', color: '#00d4aa', dot: '#00d4aa' },
    offline: { bg: 'rgba(255,92,122,.12)', color: '#ff5c7a', dot: '#ff5c7a' },
    warn: { bg: 'rgba(255,180,84,.12)', color: '#ffb454', dot: '#ffb454' },
  }
  const c = colors[status]
  return (
    <span className="badge mono" style={{ background: c.bg, color: c.color }}>
      <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot }} />
      {label || status}
    </span>
  )
}

function Header({ active, setActive }: { active: Section; setActive: (s: Section) => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl" style={{ background: 'rgba(7,9,14,.82)', borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <button onClick={() => setActive('overview')} className="flex items-center gap-3 group">
          <Logo />
          <div className="text-left">
            <div className="font-bold tracking-tight leading-tight">Mandala</div>
            <div className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Control Plane</div>
          </div>
        </button>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map(n => (
            <button key={n.id} onClick={() => setActive(n.id)}
              className="px-3 py-1.5 rounded-lg text-sm transition-colors"
              style={{
                color: active === n.id ? 'var(--accent)' : 'var(--text-muted)',
                background: active === n.id ? 'rgba(0,212,170,.08)' : 'transparent',
              }}>
              {n.label}
            </button>
          ))}
        </nav>
        <a href="https://github.com/jasstej/mandala" target="_blank" rel="noopener"
          className="btn btn-ghost btn-sm hidden sm:inline-flex">GitHub ↗</a>
      </div>
      {/* Mobile nav */}
      <div className="md:hidden flex overflow-x-auto px-4 pb-2 gap-1">
        {NAV.map(n => (
          <button key={n.id} onClick={() => setActive(n.id)}
            className="px-3 py-1.5 rounded-lg text-xs whitespace-nowrap"
            style={{
              color: active === n.id ? 'var(--accent)' : 'var(--text-muted)',
              background: active === n.id ? 'rgba(0,212,170,.08)' : 'transparent',
            }}>
            {n.label}
          </button>
        ))}
      </div>
    </header>
  )
}

function Overview({ setActive }: { setActive: (s: Section) => void }) {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative py-20 md:py-28 px-5 grid-bg overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs mb-6"
            style={{ background: 'rgba(0,212,170,.08)', border: '1px solid rgba(0,212,170,.2)', color: 'var(--accent)' }}>
            <span className="pulse-dot" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }} />
            Self-hosted · Zero-trust · Open source
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] max-w-3xl">
            Your network.<br />
            <span style={{ color: 'var(--accent)' }}>On your infrastructure.</span>
          </h1>
          <p className="mt-6 text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Mandala unifies device identity, fine-grained authorization, an encrypted WireGuard mesh,
            remote operations and a tamper-evident audit trail into one control plane you own — no vendor
            lock-in, no telemetry, no back doors.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button onClick={() => setActive('connect')} className="btn btn-primary">▶ Watch a device connect</button>
            <button onClick={() => setActive('architecture')} className="btn btn-ghost">Explore architecture</button>
          </div>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {[
              ['6', 'services in one release'],
              ['24', 'database migrations'],
              ['100%', 'self-hosted'],
              ['0', 'third-party control planes'],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>{v}</div>
                <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four pillars */}
      <section className="px-5 py-14 max-w-6xl mx-auto">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-2xl font-bold">Five pillars, one platform</h2>
          <span className="text-sm mono" style={{ color: 'var(--text-muted)' }}>identity + authorization + connectivity + operations + audit</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { t: 'Identity', d: 'Persistent machine keys, short-lived certs, one-time enrollment tokens.', i: '🪪', c: '#6366f1' },
            { t: 'Authorization', d: 'Default-deny RBAC/ABAC with time, IP and posture conditions.', i: '⛊', c: '#f59e0b' },
            { t: 'Encrypted connectivity', d: 'WireGuard mesh with ICE NAT-traversal and relay fallback.', i: '🕸', c: '#8b5cf6' },
            { t: 'Remote operations', d: 'Screen, input, terminal, files, tunnels, power and WOL.', i: '⚙', c: '#22c55e' },
            { t: 'Auditability', d: 'Hash-chained events, signed daily anchors, export and retention.', i: '◔', c: '#00d4aa' },
          ].map(p => (
            <div className="card" key={p.t}>
              <div className="text-2xl mb-3">{p.i}</div>
              <h3 className="font-semibold mb-1" style={{ color: p.c }}>{p.t}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA strip */}
      <section className="px-5 pb-16 max-w-6xl mx-auto">
        <div className="card flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          style={{ background: 'linear-gradient(135deg, rgba(0,212,170,.08), var(--surface))' }}>
          <div>
            <h3 className="text-xl font-bold mb-1">See it connect, end to end</h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Walk through enroll → authenticate → map → ICE → WireGuard → operate, step by step.
            </p>
          </div>
          <button onClick={() => setActive('connect')} className="btn btn-primary whitespace-nowrap">Run the flow →</button>
        </div>
      </section>
    </div>
  )
}

function Architecture() {
  const planes = [
    { name: 'Control plane', color: '#6366f1', items: ['Control server :443 — REST + agent WS + remote WS', 'Control JSON :8443', 'PostgreSQL :5432 — source of truth', 'Redis :6379 — metrics / alerts', 'Policy engine + hash-chained audit'] },
    { name: 'Connectivity plane', color: '#8b5cf6', items: ['Signal :8444 — ICE candidate exchange', 'Relay :444 — opaque channel mux', 'WireGuard P2P mesh (51820/UDP)', 'Exit nodes & LAN subnet routes', 'MagicDNS-lite hostnames'] },
    { name: 'Device plane', color: '#22c55e', items: ['Agents — Linux / Windows / macOS / Android', 'Persistent machine.key + 24h node cert', 'Screen / input / terminal / files', 'Inventory & health telemetry (5m / 30s)', 'Signed apps & updates'] },
  ]
  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-5 py-14">
      <h2 className="text-3xl font-bold mb-2">How the pieces fit together</h2>
      <p className="mb-10 max-w-2xl" style={{ color: 'var(--text-muted)' }}>
        Three planes, one deployment. The control plane makes decisions, the connectivity plane moves traffic,
        and agents do the work at the edge.
      </p>

      {/* ASCII-style flow diagram */}
      <div className="card mono text-xs md:text-sm overflow-x-auto mb-10" style={{ lineHeight: 1.9 }}>
        <pre style={{ color: 'var(--text)' }}>{`Web SPA ──▶ nginx ──▶ Control Server :443 (REST + agent WS + remote WS)
                              │  :8443 control JSON
                              ├── PostgreSQL :5432   (nodes, fleet, audit, apps)
                              └── Redis :6379        (metrics, alerts)

                     Relay :444 ◀────── Signal :8444
                   (opaque frames)     (ICE candidates)
                              │
                              ▼
                   WireGuard mesh 51820/UDP
                  P2P direct · relay + ICE fallback
                              │
                              ▼
                    Agents (100.64.x.x/32)`}</pre>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {planes.map(p => (
          <div className="card" key={p.name} style={{ borderTop: `2px solid ${p.color}` }}>
            <h3 className="font-bold mb-4" style={{ color: p.color }}>{p.name}</h3>
            <ul className="space-y-3">
              {p.items.map(i => (
                <li key={i} className="flex gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <span style={{ color: p.color }}>▸</span>{i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 card">
        <h3 className="font-bold mb-4">Trust boundaries</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg p-4" style={{ background: 'rgba(99,102,241,.08)', border: '1px solid rgba(99,102,241,.25)' }}>
            <div className="font-semibold mb-2" style={{ color: '#818cf8' }}>Trusted — Control Server</div>
            <p style={{ color: 'var(--text-muted)' }}>Root of trust. Owns HMAC key, CA keys, DB, policy decisions and peer maps. Compromise = fleet compromise.</p>
          </div>
          <div className="rounded-lg p-4" style={{ background: 'rgba(255,180,84,.08)', border: '1px solid rgba(255,180,84,.25)' }}>
            <div className="font-semibold mb-2" style={{ color: 'var(--warn)' }}>Untrusted — Relay / Signal</div>
            <p style={{ color: 'var(--text-muted)' }}>Cannot read WG traffic (opaque) or tunnel payloads (per-session ChaCha20-Poly1305). Learns metadata only.</p>
          </div>
          <div className="rounded-lg p-4" style={{ background: 'rgba(34,197,94,.08)', border: '1px solid rgba(34,197,94,.25)' }}>
            <div className="font-semibold mb-2" style={{ color: '#4ade80' }}>Trusted — Enrolled Agent</div>
            <p style={{ color: 'var(--text-muted)' }}>Holds machine key + cert + mesh identity. Revocation removes mesh membership and invalidates the cert.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ConnectionFlow() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return
    if (step >= flowSteps.length - 1) { setPlaying(false); return }
    const t = setTimeout(() => setStep(s => s + 1), 1400)
    return () => clearTimeout(t)
  }, [playing, step])

  const current = flowSteps[step]
  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-5 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">What happens when a device connects</h2>
          <p style={{ color: 'var(--text-muted)' }}>Six steps from first contact to a governed, encrypted session.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setStep(s => Math.max(0, s - 1))} className="btn btn-ghost btn-sm" disabled={step === 0}>← Back</button>
          <button onClick={() => setPlaying(p => !p)} className="btn btn-primary btn-sm">
            {playing ? '❚❚ Pause' : step === flowSteps.length - 1 ? '↻ Replay' : '▶ Auto-play'}
          </button>
          <button onClick={() => { setStep(s => Math.min(flowSteps.length - 1, s + 1)); setPlaying(false) }} className="btn btn-ghost btn-sm" disabled={step === flowSteps.length - 1}>Next →</button>
        </div>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-1 md:gap-2 mb-8 overflow-x-auto pb-2">
        {flowSteps.map((s, i) => (
          <button key={s.n} onClick={() => { setStep(i); setPlaying(false) }} className="flex-1 min-w-[80px] text-center">
            <div className="mx-auto w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold mb-2 transition-all"
              style={{
                background: i < step ? 'rgba(0,212,170,.18)' : i === step ? 'var(--accent)' : 'var(--surface-2)',
                color: i <= step ? (i === step ? '#04120e' : 'var(--accent)') : 'var(--text-muted)',
                border: i === step ? '2px solid var(--accent)' : '1px solid var(--border)',
              }}>
              {i < step ? '✓' : s.n}
            </div>
            <div className="text-xs font-medium" style={{ color: i === step ? 'var(--text)' : 'var(--text-muted)' }}>{s.title}</div>
          </button>
        ))}
      </div>

      {/* Active step detail */}
      <div className="card animate-fade-in" key={step}>
        <div className="flex items-start gap-5">
          <div className="text-4xl">{current.icon}</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="badge mono" style={{ background: 'rgba(0,212,170,.1)', color: 'var(--accent)' }}>STEP {current.n} / {flowSteps.length}</span>
              <h3 className="text-xl font-bold">{current.title}</h3>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>{current.text}</p>
          </div>
        </div>
      </div>

      {/* Animated topology */}
      <div className="card mt-6 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Live topology view</h3>
          <StatusPill status="online" label={step >= 5 ? 'session active' : step >= 3 ? 'tunnel negotiating' : 'registering'} />
        </div>
        <svg viewBox="0 0 800 340" className="w-full" style={{ height: 300 }}>
          {/* grid */}
          <defs>
            <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M40 0H0V40" fill="none" stroke="#1a2230" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="340" fill="url(#g)" />

          {/* Server */}
          <g>
            <circle cx="120" cy="170" r="30" fill="#0d1a1a" stroke="#00d4aa" strokeWidth="2" />
            <text x="120" y="176" textAnchor="middle" fill="#00d4aa" fontSize="18">◈</text>
            <text x="120" y="220" textAnchor="middle" fill="#8b96a8" fontSize="11">Control Server</text>
          </g>

          {/* Relay */}
          <g opacity={step >= 3 ? 1 : 0.3}>
            <circle cx="400" cy="70" r="26" fill="#1a1024" stroke="#8b5cf6" strokeWidth="2" />
            <text x="400" y="76" textAnchor="middle" fill="#a78bfa" fontSize="16">⇌</text>
            <text x="400" y="112" textAnchor="middle" fill="#8b96a8" fontSize="11">Relay :444</text>
          </g>

          {/* Signal */}
          <g opacity={step >= 2 ? 1 : 0.3}>
            <circle cx="400" cy="270" r="26" fill="#101a2a" stroke="#5b8cff" strokeWidth="2" />
            <text x="400" y="277" textAnchor="middle" fill="#7ea6ff" fontSize="16">⌁</text>
            <text x="400" y="312" textAnchor="middle" fill="#8b96a8" fontSize="11">Signal :8444</text>
          </g>

          {/* Agents */}
          {[{ x: 680, y: 90, h: 'ghost-laptop' }, { x: 680, y: 250, h: 'lab-workstation' }].map((a, i) => (
            <g key={a.h} opacity={step >= i + 1 ? 1 : 0.3}>
              <circle cx={a.x} cy={a.y} r="24" fill="#0e1a12" stroke="#22c55e" strokeWidth="2" />
              <text x={a.x} y={a.y + 6} textAnchor="middle" fill="#4ade80" fontSize="14">▣</text>
              <text x={a.x} y={a.y + 46} textAnchor="middle" fill="#8b96a8" fontSize="11">{a.h}</text>
            </g>
          ))}

          {/* Connections */}
          {step >= 1 && <line x1="150" y1="170" x2="656" y2="90" stroke="#00d4aa" strokeWidth="1.5" strokeDasharray="6 6" opacity=".5" />}
          {step >= 1 && <line x1="150" y1="170" x2="656" y2="250" stroke="#00d4aa" strokeWidth="1.5" strokeDasharray="6 6" opacity=".5" />}
          {step >= 2 && <line x1="425" y1="252" x2="656" y2="262" stroke="#5b8cff" strokeWidth="1.5" strokeDasharray="6 6" opacity=".7" />}
          {step >= 3 && <line x1="425" y1="88" x2="656" y2="100" stroke="#8b5cf6" strokeWidth="1.5" strokeDasharray="6 6" opacity=".7" />}
          {step >= 4 && <line x1="680" y1="114" x2="680" y2="226" stroke="#22c55e" strokeWidth="2" strokeDasharray="8 4" className="animate-flow" />}

          {step >= 5 && (
            <g className="animate-fade-in">
              <rect x="600" y="150" width="160" height="30" rx="6" fill="rgba(0,212,170,.12)" stroke="#00d4aa" />
              <text x="680" y="170" textAnchor="middle" fill="#00d4aa" fontSize="12">encrypted session</text>
            </g>
          )}
        </svg>
      </div>

      <div className="mt-6 card">
        <h3 className="font-semibold mb-3">Protocol detail</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <div className="mono text-xs mb-2" style={{ color: 'var(--accent)' }}>Agent WS messages</div>
            <ul className="space-y-1.5" style={{ color: 'var(--text-muted)' }}>
              <li><span className="mono">0x01</span> Register — machine key + auth</li>
              <li><span className="mono">0x02</span> RegisterResponse — cert + mesh IP</li>
              <li><span className="mono">0x05/0x06</span> Map / MapResponse — peers</li>
              <li><span className="mono">0x0B/0x0C</span> Ping / Pong — 15s keepalive</li>
            </ul>
          </div>
          <div>
            <div className="mono text-xs mb-2" style={{ color: '#a78bfa' }}>Relay frame format</div>
            <pre className="mono text-xs p-3 rounded-lg" style={{ background: 'var(--bg)', color: 'var(--text)' }}>{`[u16 tgtLen][tgt ID]
[u16 chanID][payload]

chan 0   = WireGuard VPN
chan ≥1  = tunnel stream
empty    = EOF / close`}</pre>
          </div>
        </div>
      </div>
    </div>
  )
}

function Systems() {
  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-5 py-14">
      <h2 className="text-3xl font-bold mb-2">System status</h2>
      <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
        All services in a single Mandala release. Demo values shown — a real deployment reads these from <span className="mono">/health</span> and the topology API.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {services.map(s => (
          <div className="card" key={s.name}>
            <div className="flex items-start justify-between mb-3">
              <div className="text-2xl">{s.icon}</div>
              <StatusPill status={s.status} />
            </div>
            <h3 className="font-bold">{s.name} <span className="mono text-xs font-normal" style={{ color: 'var(--accent)' }}>{s.port}</span></h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{s.role}</p>
            <p className="text-xs mt-3 pt-3 border-t" style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}>{s.detail}</p>
          </div>
        ))}
      </div>

      <h3 className="text-xl font-bold mb-4">Fleet devices</h3>
      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)', background: 'var(--surface-2)' }}>
              <th className="px-5 py-3">Hostname</th><th className="px-5 py-3">OS</th><th className="px-5 py-3">Mesh IP</th>
              <th className="px-5 py-3">Role</th><th className="px-5 py-3">CPU</th><th className="px-5 py-3">Mem</th><th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {devices.map(d => (
              <tr key={d.id} className="border-t" style={{ borderColor: 'var(--border)' }}>
                <td className="px-5 py-3 mono" style={{ color: 'var(--accent)' }}>{d.hostname}</td>
                <td className="px-5 py-3" style={{ color: 'var(--text-muted)' }}>{d.os}</td>
                <td className="px-5 py-3 mono">{d.ip}</td>
                <td className="px-5 py-3"><span className="badge" style={{ background: 'var(--surface-2)' }}>{d.role}</span></td>
                <td className="px-5 py-3 mono">{d.cpu}%</td>
                <td className="px-5 py-3 mono">{d.mem}%</td>
                <td className="px-5 py-3"><StatusPill status={d.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-4">
        {[
          ['4', 'mesh nodes', '#00d4aa'],
          ['3', 'online agents', '#22c55e'],
          ['1', 'offline', '#ff5c7a'],
        ].map(([v, l, c]) => (
          <div className="card text-center" key={l}>
            <div className="text-4xl font-bold" style={{ color: c }}>{v}</div>
            <div className="text-xs mt-1 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Dashboard() {
  const [tab, setTab] = useState<'terminal' | 'screen' | 'audit'>('terminal')
  const [cmd, setCmd] = useState('')
  const [history, setHistory] = useState<{ cmd: string; out: string }[]>([
    { cmd: 'whoami', out: 'mandala' },
    { cmd: 'mandala vpn state', out: 'interface: mandala0\n  address: 100.64.0.2/32\n  peers: 2\n  exit node: configured' },
  ])

  const responses: Record<string, string> = {
    'whoami': 'mandala',
    'pwd': '/home/mandala',
    'ls': 'mandala/  config/  data/',
    'id': 'uid=1000(mandala) gid=1000(mandala) groups=1000(mandala)',
    'uname -a': 'Linux ghost-laptop 6.12.0-amd64 #1 SMP x86_64 GNU/Linux',
    'df -h': 'Filesystem  Size  Used  Avail  Use%  Mounted on\n/dev/sda1   40G   12G    26G    32%  /',
    'mandala vpn state': 'interface: mandala0\n  address: 100.64.0.2/32\n  peers: 2\n  exit node: configured',
    'mandala peers': '100.64.0.3  lab-workstation  direct  12ms\n100.64.0.4  dev-pi          relay   38ms',
    'help': 'Available: whoami, pwd, ls, id, uname -a, df -h, mandala vpn state, mandala peers, clear',
  }

  function run() {
    if (!cmd.trim()) return
    if (cmd.trim() === 'clear') { setHistory([]); setCmd(''); return }
    const out = responses[cmd.trim()] || `command not found: ${cmd.trim()}`
    setHistory(h => [...h, { cmd: cmd.trim(), out }])
    setCmd('')
  }

  const auditEvents = [
    { t: '14:32:08', type: 'session.start', actor: 'admin', obj: 'device:a1b2c3d4', result: 'allowed' },
    { t: '14:31:52', type: 'policy.check', actor: 'operator', obj: 'tunnel:8080', result: 'allowed' },
    { t: '14:28:11', type: 'auth.login', actor: 'admin', obj: '10.0.0.5', result: 'success' },
    { t: '14:25:44', type: 'cert.issue', actor: 'system', obj: 'node:a1b2c3d4', result: 'success' },
    { t: '14:22:03', type: 'device.approve', actor: 'admin', obj: 'device:a1b2c3d4', result: 'success' },
    { t: '14:20:17', type: 'auth.login', actor: 'unknown', obj: '203.0.113.9', result: 'denied' },
  ]

  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-5 py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Dashboard preview</h2>
          <p style={{ color: 'var(--text-muted)' }}>A taste of the operator console — remote terminal, screen and audit trail.</p>
        </div>
        <div className="flex gap-2">
          {(['terminal', 'screen', 'audit'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className="btn btn-sm"
              style={{
                background: tab === t ? 'rgba(0,212,170,.12)' : 'var(--surface-2)',
                color: tab === t ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${tab === t ? 'rgba(0,212,170,.3)' : 'var(--border)'}`,
              }}>
              {t === 'terminal' ? '⌨ Terminal' : t === 'screen' ? '🖥 Screen' : '◔ Audit'}
            </button>
          ))}
        </div>
      </div>

      {tab === 'terminal' && (
        <div className="card animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
              <span className="mono text-sm">mandala@ghost-laptop</span>
              <StatusPill status="online" label="connected" />
            </div>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>policy: operator → device:a1b2c3d4 → input allow</span>
          </div>
          <div className="rounded-lg p-4 h-72 overflow-y-auto mono text-sm" style={{ background: '#05070a', border: '1px solid var(--border)' }}>
            <div className="mb-3" style={{ color: 'var(--text-muted)' }}>Mandala remote terminal · session via /remote WebSocket · policy-gated per command</div>
            {history.map((h, i) => (
              <div key={i} className="mb-3">
                <div><span style={{ color: 'var(--accent)' }}>mandala@ghost:~$</span> {h.cmd}</div>
                <pre className="whitespace-pre-wrap mt-1" style={{ color: '#b8c4d4' }}>{h.out}</pre>
              </div>
            ))}
            <div className="flex items-center gap-2">
              <span style={{ color: 'var(--accent)' }}>mandala@ghost:~$</span>
              <input value={cmd} onChange={e => setCmd(e.target.value)} onKeyDown={e => e.key === 'Enter' && run()}
                className="flex-1 bg-transparent outline-none" style={{ color: 'var(--text)' }}
                placeholder="type a command…" autoFocus />
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {['whoami', 'mandala vpn state', 'mandala peers', 'df -h', 'help'].map(c => (
              <button key={c} onClick={() => { setCmd(c) }} className="badge mono" style={{ background: 'var(--surface-2)', color: 'var(--text-muted)', cursor: 'pointer' }}>{c}</button>
            ))}
          </div>
        </div>
      )}

      {tab === 'screen' && (
        <div className="card animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Remote screen — ghost-laptop</h3>
            <StatusPill status="online" label="live 1920×1080" />
          </div>
          <div className="rounded-lg overflow-hidden grid-bg flex items-center justify-center" style={{ height: 400, background: '#05070a', border: '1px solid var(--border)' }}>
            <div className="text-center">
              <div className="text-6xl mb-4"><Logo size={64} /></div>
              <div className="font-mono text-sm" style={{ color: 'var(--accent)' }}>screen stream active</div>
              <div className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>X11 capture · input injection enabled · policy checked per event</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
            {[['Latency', '18 ms'], ['FPS', '30'], ['Input', 'enabled']].map(([k, v]) => (
              <div key={k} className="rounded-lg p-3" style={{ background: 'var(--surface-2)' }}>
                <div style={{ color: 'var(--text-muted)' }}>{k}</div>
                <div className="mono font-bold mt-1" style={{ color: 'var(--accent)' }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'audit' && (
        <div className="card animate-fade-in overflow-x-auto p-0">
          <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border)' }}>
            <h3 className="font-semibold">Audit event timeline</h3>
            <span className="badge mono" style={{ background: 'rgba(0,212,170,.1)', color: 'var(--accent)' }}>chain verified ✓</span>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)', background: 'var(--surface-2)' }}>
                <th className="px-5 py-3">Time</th><th className="px-5 py-3">Type</th><th className="px-5 py-3">Actor</th>
                <th className="px-5 py-3">Object</th><th className="px-5 py-3">Result</th>
              </tr>
            </thead>
            <tbody>
              {auditEvents.map((e, i) => (
                <tr key={i} className="border-t" style={{ borderColor: 'var(--border)' }}>
                  <td className="px-5 py-3 mono">{e.t}</td>
                  <td className="px-5 py-3 mono" style={{ color: 'var(--accent)' }}>{e.type}</td>
                  <td className="px-5 py-3">{e.actor}</td>
                  <td className="px-5 py-3 mono" style={{ color: 'var(--text-muted)' }}>{e.obj}</td>
                  <td className="px-5 py-3">
                    <span className="badge" style={{
                      background: e.result === 'denied' ? 'rgba(255,92,122,.12)' : 'rgba(0,212,170,.12)',
                      color: e.result === 'denied' ? 'var(--danger)' : 'var(--accent)',
                    }}>{e.result}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-5 py-3 text-xs" style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border)' }}>
            Events are hash-chained (seq / prev_hash / hash) and pinned by HMAC-signed daily anchors. Export as JSON/CSV.
          </div>
        </div>
      )}
    </div>
  )
}

function Capabilities() {
  const statusColor = (s: string) => s === 'DONE' ? { bg: 'rgba(34,197,94,.12)', c: '#4ade80' } : s === 'PARTIAL' ? { bg: 'rgba(255,180,84,.12)', c: '#ffb454' } : { bg: 'rgba(139,150,168,.12)', c: '#8b96a8' }
  return (
    <section className="max-w-6xl mx-auto px-5 pb-16">
      <div className="flex items-baseline justify-between mb-6">
        <h2 className="text-2xl font-bold">Capabilities, honestly labeled</h2>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>verified against the codebase</span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {capabilities.map(c => {
          const sc = statusColor(c.status)
          return (
            <div className="card" key={c.area}>
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{c.icon}</span>
                <span className="badge mono" style={{ background: sc.bg, color: sc.c }}>{c.status}</span>
              </div>
              <h3 className="font-semibold mb-1">{c.area}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{c.detail}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="max-w-6xl mx-auto px-5 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3"><Logo size={24} /><span style={{ color: 'var(--text-muted)' }}>Mandala — secure, self-hosted remote device management.</span></div>
        <div className="flex gap-4">
          <a href="https://github.com/jasstej/mandala" target="_blank" rel="noopener" className="hover:underline" style={{ color: 'var(--accent)' }}>GitHub</a>
          <a href="https://github.com/jasstej/mandala#readme" target="_blank" rel="noopener" className="hover:underline" style={{ color: 'var(--text-muted)' }}>Docs</a>
          <span style={{ color: 'var(--text-muted)' }}>No telemetry · No back doors</span>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [section, setSection] = useState<Section>('overview')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [section])

  return (
    <main className="min-h-screen">
      <Header active={section} setActive={setSection} />
      {section === 'overview' && <Overview setActive={setSection} />}
      {section === 'architecture' && <Architecture />}
      {section === 'connect' && <ConnectionFlow />}
      {section === 'systems' && <Systems />}
      {section === 'dashboard' && <Dashboard />}
      <Capabilities />
      <Footer />
    </main>
  )
}
