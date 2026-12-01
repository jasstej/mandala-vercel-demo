"use client"

import { useState, useEffect } from 'react'

/* ------------------------------------------------------------------ */
/* Header / Navigation                                                  */
/* ------------------------------------------------------------------ */

function MainHeader({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl" style={{ background: 'rgba(10,12,18,.82)', borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => setActive('overview')} className="flex items-center gap-3 group">
          <Logo />
          <div className="text-left">
            <div className="font-bold tracking-tight leading-tight">Mandala</div>
            <div className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Control Plane</div>
          </div>
        </button>
        <nav className="hidden md:flex items-center gap-1">
          <button key="overview" onClick={() => setActive('overview')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'overview' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'overview' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Overview
          </button>
          <button key="network" onClick={() => setActive('network')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'network' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'network' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Network
          </button>
          <button key="architecture" onClick={() => setActive('architecture')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'architecture' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'architecture' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Architecture
          </button>
          <button key="systems" onClick={() => setActive('systems')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'systems' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'systems' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Systems
          </button>
          <button key="connect" onClick={() => setActive('connect')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'connect' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'connect' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Connect
          </button>
          <button key="dashboard" onClick={() => setActive('dashboard')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'dashboard' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'dashboard' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Dashboard
          </button>
          <button key="capabilities" onClick={() => setActive('capabilities')}
            className="px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{ color: active === 'capabilities' ? 'var(--accent)' : 'var(--text-muted)', background: active === 'capabilities' ? 'rgba(99,102,241,.08)' : 'transparent' }}>
            Capabilities
          </button>
        </nav>
        <a href="https://github.com/jasstej/mandala" target="_blank" rel="noopener"
          className="btn btn-ghost btn-sm hidden sm:inline-flex">GitHub ↗</a>
      </div>
    </header>
  )
}

function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Mandala logo">
      <circle cx="16" cy="16" r="13" stroke="#6366f1" strokeWidth="1.4" opacity="0.4" />
      <circle cx="16" cy="16" r="8" stroke="#6366f1" strokeWidth="1.6" opacity="0.75" />
      <circle cx="16" cy="16" r="3.2" fill="#6366f1" />
    </svg>
  )
}

function StatusPill({ status, label }: { status: 'online' | 'offline' | 'warn'; label?: string }) {
  const colors = {
    online: { bg: 'rgba(34,197,94,.12)', color: '#4ade80', dot: '#4ade80' },
    offline: { bg: 'rgba(239,68,68,.12)', color: '#f87171', dot: '#f87171' },
    warn: { bg: 'rgba(251,191,36,.12)', color: '#f59e0b', dot: '#f59e0b' },
  }
  const c = colors[status]
  return (
    <span className="badge mono" style={{ background: c.bg, color: c.color }}>
      <span className="pulse-dot" style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot }} />
      {label || status}
    </span>
  )
}

function Header({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl" style={{ background: 'rgba(10,12,18,.82)', borderBottom: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => setActive('overview')} className="flex items-center gap-3 group">
          <Logo />
          <div className="text-left">
            <div className="font-bold tracking-tight leading-tight">Mandala</div>
            <div className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Control Plane</div>
          </div>
        </button>
        <nav className="hidden md:flex items-center gap-1">
          {['overview', 'network', 'architecture', 'systems', 'connect', 'dashboard', 'capabilities'].map(id => (
            <button key={id} onClick={() => setActive(id)}
              className="px-3 py-1.5 rounded-lg text-sm transition-colors"
              style={{
                color: active === id ? 'var(--accent)' : 'var(--text-muted)',
                background: active === id ? 'rgba(99,102,241,.08)' : 'transparent',
              }}>
              {id}
            </button>
          ))}
        </nav>
        <a href="https://github.com/jasstej/mandala" target="_blank" rel="noopener"
          className="btn btn-ghost btn-sm hidden sm:inline-flex">GitHub ↗</a>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/* Page sections (faithful Mandala styling, using real design tokens)   */
/* ------------------------------------------------------------------ */

function Overview({ setActive }: { setActive: (s: string) => void }) {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Mandala Self-Hosted Demo</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        A control plane that unifies device identity, fine-grained authorization,
        an encrypted WireGuard mesh, remote operations and a tamper-evident audit trail.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        {[6, 24, 100, 0].map(v => (
          <div key={v}>
            <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>{v}</div>
            <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              {['services', 'migrations', 'self-hosted', 'third-party'][['6', '24', '100', '0'].indexOf(String(v))]}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <button onClick={() => setActive('network')} className="btn btn-primary">▶ Explore network</button>
        <button onClick={() => setActive('architecture')} className="btn btn-ghost">Architecture</button>
      </div>
    </div>
  )
}

function NetworkSection() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Network</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        Mesh topology, relays, and name resolution across the control plane
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {[
          ['4', 'mesh nodes', '#4ade80'],
          ['3', 'online agents', '#4ade80'],
          ['1', 'offline', '#f87171'],
        ].map(([v, l, c]) => (
          <div key={l} className="card text-center">
            <div className="text-4xl font-bold" style={{ color: c }}>{v}</div>
            <div className="text-xs mt-1 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: 'var(--bg-card)' }}>
        <div className="card-header">
          <h3>Mesh topology</h3>
          <span className="badge">4 nodes · 2 peer links</span>
        </div>
        <div className="card-body">
          <svg viewBox="0 0 640 380" className="topology-svg" style={{ width: '100%', height: 'auto' }}>
            <defs>
              <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M40 0H0V40" fill="none" stroke="#1a1b26" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="640" height="380" fill="url(#g)" />
            <g>
              <circle cx={320} cy={190} r={26} className="topology-hub" />
              <text x={320} y={194} textAnchor="middle" className="topology-label">control</text>
            </g>
            <g>
              <circle cx={120} cy={90} r={16} className="topology-node topology-node-online" />
              <text x={120} y={122} textAnchor="middle" className="topology-label">ghost-laptop</text>
            </g>
            <g>
              <circle cx={400} cy={250} r={16} className="topology-node topology-node-online" />
              <text x={400} y={282} textAnchor="middle" className="topology-label">lab-workstation</text>
            </g>
            <g>
              <circle cx={520} cy={190} r={16} className="topology-node topology-node-online" />
              <text x={520} y={220} textAnchor="middle" className="topology-label">dev-pi</text>
            </g>
            <line x1={150} y1={170} x2={656} y2={90} stroke="#6366f1" strokeWidth="1.5" strokeDasharray="6 6" opacity=".5" />
            <line x1={150} y1={170} x2={656} y2={250} stroke="#6366f1" strokeWidth="1.5" strokeDasharray="6 6" opacity=".5" />
          </svg>
        </div>
      </div>

      <div className="card mt-4" style={{ background: 'var(--bg-card)' }}>
        <div className="card-header">
          <h3>Relays</h3><span className="badge">3 configured</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="compact">
            <tbody>
              {[{ id: 'relay-1', region: 'us-east' }, { id: 'relay-2', region: 'eu-west' }, { id: 'relay-3', region: 'ap-south' }].map((r, i) => (
                <tr key={r.id} style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{r.id}</td>
                  <td>{r.region || '—'}</td>
                  <td><span className="badge badge-info">configured</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="subtle" style={{ margin: '10px 14px', fontSize: 11.5 }}>
            Relay health is not reported by the control plane.
          </p>
        </div>
      </div>

      <div className="card mt-4" style={{ background: 'var(--bg-card)' }}>
        <div className="card-header"><h3>DNS names</h3><span className="badge">2 configured</span></div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="compact">
            <tbody>
              {[{ name: 'mesh-ghost-laptop', addr: '100.64.0.2' }, { name: 'mesh-lab-workstation', addr: '100.64.0.3' }].map((item, i) => (
                <tr key={i} style={{ fontSize: 12 }}>
                  <td>{item.name}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, textAlign: 'right' }}>{item.addr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function ArchitectureSection() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>How the pieces fit together</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        Three planes, one deployment. The control plane makes decisions, the connectivity plane moves traffic,
        and agents do the work at the edge.
      </p>
      <div className="card mono text-xs" style={{ lineHeight: 1.9, background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
        <pre style={{ color: 'var(--text-primary)' }}>{`Web SPA ──▶ nginx ──▶ Control Server :443 (REST + agent WS + remote WS)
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

      <div className="grid grid-cols-2 gap-4 mt-6">
        {[6, 24, 100, 0].map(v => (
          <div key={v} className="card" style={{ borderTop: '2px solid var(--accent)' }}>
            <div className="p-4">
              <div className="font-bold text-2xl" style={{ color: 'var(--accent)' }}>{v}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>items</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 card" style={{ background: 'var(--bg-card)' }}>
        <h3 className="font-bold mb-4">Trust boundaries</h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg p-3" style={{ background: 'rgba(99,102,241,.08)', border: '1px solid rgba(99,102,241,.25)' }}>
            <div className="font-semibold mb-2" style={{ color: '#818cf8' }}>Trusted — Control Server</div>
            <p style={{ color: 'var(--text-muted)' }}>Root of trust. Owns HMAC key, CA keys, DB, policy decisions and peer maps.</p>
          </div>
          <div className="rounded-lg p-3" style={{ background: 'rgba(251,191,36,.08)', border: '1px solid rgba(251,191,36,.25)' }}>
            <div className="font-semibold mb-2" style={{ color: '#f59e0b' }}>Untrusted — Relay / Signal</div>
            <p style={{ color: 'var(--text-muted)' }}>Cannot read WG traffic (opaque). Learns metadata only.</p>
          </div>
          <div className="rounded-lg p-3" style={{ background: 'rgba(34,197,94,.08)', border: '1px solid rgba(34,197,94,.25)' }}>
            <div className="font-semibold mb-2" style={{ color: '#4ade80' }}>Trusted — Enrolled Agent</div>
            <p style={{ color: 'var(--text-muted)' }}>Holds machine key + cert + mesh identity. Revocation removes mesh membership.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function SystemsSection() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>System status</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        All services in a single Mandala release. Demo values shown.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {[6, 24, 100, 0].map(v => (
          <div key={v} className="card">
            <div className="p-3">
              <div className="text-2xl" style={{ color: 'var(--accent)' }}>{v}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)', background: 'var(--bg-secondary)' }}>
              <th className="px-3 py-2">Hostname</th><th className="px-3 py-2">OS</th><th className="px-3 py-2">Mesh IP</th>
              <th className="px-3 py-2">Role</th><th className="px-3 py-2">CPU</th><th className="px-3 py-2">Mem</th><th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {[{ hostname: 'ghost-laptop', os: 'Ubuntu 24.04', ip: '100.64.0.2', role: 'exit node', cpu: 12, mem: 38, status: 'online' }, { hostname: 'lab-workstation', os: 'Debian 12', ip: '100.64.0.3', role: 'agent', cpu: 8, mem: 24, status: 'online' }, { hostname: 'dev-pi', os: 'Raspberry Pi OS', ip: '100.64.0.4', role: 'agent', cpu: 5, mem: 17, status: 'online' }, { hostname: 'old-tablet', os: 'Android 14', ip: '—', role: 'agent', cpu: 0, mem: 0, status: 'offline' }].map(d => (
              <tr key={d.hostname} className="border-t" style={{ borderColor: 'var(--border)' }}>
                <td className="px-3 py-3 mono" style={{ color: 'var(--accent)' }}>{d.hostname}</td>
                <td className="px-3 py-3" style={{ color: 'var(--text-muted)' }}>{d.os}</td>
                <td className="px-3 py-3 mono">{d.ip}</td>
                <td className="px-3 py-3"><span className="badge" style={{ background: 'var(--bg-secondary)' }}>{d.role}</span></td>
                <td className="px-3 py-3 mono">{d.cpu}%</td>
                <td className="px-3 py-3 mono">{d.mem}%</td>
                <td className="px-3 py-3"><StatusPill status={d.status === 'online' ? 'online' : d.status === 'offline' ? 'offline' : 'warn'} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[4, 3, 1].map((v, i) => (
          <div key={v} className="card text-center">
            <div className="text-3xl font-bold" style={{ color: i === 0 ? 'var(--accent)' : i === 1 ? 'var(--success)' : 'var(--danger)' }}>{v}</div>
            <div className="text-xs mt-1 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{['mesh nodes', 'online agents', 'offline'][i]}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ConnectSection() {
  const flowSteps = [
    { n: 1, title: 'Enroll', icon: '🪪', text: 'Agent presents machine.key + auth. Server issues a 24h node cert and assigns a 100.64.x.x mesh address.' },
    { n: 2, title: 'Authenticate', icon: '🔐', text: 'Handshake authorized by master key, HMAC join token, one-time enrollment token or valid node cert.' },
    { n: 3, title: 'Map', icon: '🗺', text: 'Server pushes policy-filtered peer map.' },
    { n: 4, title: 'Traverse', icon: '⌁', text: 'Peers exchange ICE candidates via Signal, test direct UDP.' },
    { n: 5, title: 'Connect', icon: '🕸', text: 'Direct WireGuard tunnel if confirmed; otherwise encrypted traffic rides the opaque relay.' },
    { n: 6, title: 'Operate', icon: '⚙', text: 'Screen, input, terminal, file and tunnel requests pass the policy engine and emit audit events.' },
  ]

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
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Connection flow</h2>
      <p style={{ color: 'var(--text-muted)' }}>Six steps from first contact to a governed, encrypted session.</p>
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => setStep(s => Math.max(0, s - 1))} className="btn btn-ghost btn-sm" disabled={step === 0}>← Back</button>
        <button onClick={() => setPlaying(p => !p)} className="btn btn-primary btn-sm">
          {playing ? '❚❚ Pause' : '▶ Auto-play'}
        </button>
        <button onClick={() => { setStep(s => Math.min(5, s + 1)); setPlaying(false) }} className="btn btn-ghost btn-sm" disabled={step === 5}>Next →</button>
      </div>

      <div className="flex flex-col items-center gap-2 mb-6" style={{ overflowX: 'auto', paddingBottom: '2px' }}>
        {flowSteps.map((s, i) => (
          <button key={s.n} onClick={() => { setStep(i); setPlaying(false) }} className="flex-1 min-w-[80px] text-center">
            <div className="mx-auto w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-2 transition-all"
              style={{
                background: i < step ? 'rgba(99,102,241,.18)' : i === step ? 'var(--accent)' : 'var(--bg-secondary)',
                color: i <= step ? (i === step ? '#04120e' : 'var(--accent)') : 'var(--text-muted)',
                border: i === step ? '2px solid var(--accent)' : '1px solid var(--border)',
              }}>
              {i < step ? '✓' : s.n}
            </div>
            <div className="text-xs font-medium" style={{ color: i === step ? 'var(--text)' : 'var(--text-muted)' }}>{s.title}</div>
          </button>
        ))}
      </div>

      <div className="card animate-fade-in" key={step} style={{ background: 'var(--bg-card)' }}>
        <div className="flex items-start gap-3">
          <div className="text-4xl">{current.icon}</div>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="status-pill status-pill.online" style={{ background: 'rgba(99,102,241,.1)', color: 'var(--accent)' }}>STEP {current.n} / {flowSteps.length}</span>
              <h3 className="text-xl font-bold">{current.title}</h3>
            </div>
            <p style={{ color: 'var(--text-muted)' }}>{current.text}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 card" style={{ background: 'var(--bg-card)' }}>
        <h3 className="font-semibold">Protocol detail</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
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
            <pre className="mono text-xs p-3 rounded-lg" style={{ background: 'var(--bg-secondary)', color: 'var(--text)' }}>{`[u16 tgtLen][tgt ID]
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

function DashboardSection() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Dashboard</h2>
      <p style={{ color: 'var(--text-muted)' }}>
        Remote sessions, health monitoring and audit trail preview.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[4, 3, 1, 2].map(v => (
          <div key={v} className="card text-center">
            <div className="text-3xl font-bold" style={{ color: 'var(--accent)' }}>{v}</div>
            <div className="text-xs mt-1 uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{['sessions', 'alerts', 'devices', 'nodes'][['4', '3', '1', '2'].indexOf(String(v))]}</div>
          </div>
        ))}
      </div>

      <div className="card mt-4" style={{ background: 'var(--bg-card)' }}>
        <div className="card-header">
          <h3>Remote terminal</h3>
          <span className="status-pill status-pill.online" />
        </div>
        <div className="card-body h-64 overflow-y-auto" style={{ background: '#05070a', border: '1px solid var(--border)' }}>
          <div className="mb-3" style={{ color: 'var(--text-muted)' }}>Mandala remote terminal · policy-gated per command</div>
          <div className="flex items-center gap-2">
            <span style={{ color: 'var(--accent)' }}>mandala@ghost:~$</span>
            <input value="" onKeyDown={e => e.key === 'Enter' && alert('command ran')}
              className="flex-1 bg-transparent outline-none" style={{ color: 'var(--text)' }}
              placeholder="type a command…" />
          </div>
          <div className="mt-2 flex gap-2">
            <button className="status-pill status-pill.stopped" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', cursor: 'pointer' }}>whoami</button>
            <button className="status-pill status-pill.stopped" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', cursor: 'pointer' }}>ls</button>
            <button className="status-pill status-pill.stopped" style={{ background: 'var(--bg-secondary)', color: 'var(--text-muted)', cursor: 'pointer' }}>help</button>
          </div>
        </div>
      </div>

      <div className="card mt-4" style={{ background: 'var(--bg-card)' }}>
        <div className="card-header">
          <h3>Audit timeline</h3>
          <span className="status-pill status-pill.online" style={{ background: 'rgba(99,102,241,.1)', color: 'var(--accent)' }}>chain verified ✓</span>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)', background: 'var(--bg-secondary)' }}>
              <th>Time</th><th>Type</th><th>Actor</th><th>Object</th><th>Result</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t" style={{ borderColor: 'var(--border)' }}>
              <td className="px-3 py-3 mono">14:32:08</td>
              <td className="px-3 py-3 mono" style={{ color: 'var(--accent)' }}>session.start</td>
              <td>admin</td>
              <td className="px-3 py-3 mono" style={{ color: 'var(--text-muted)' }}>device:a1b2c3d4</td>
              <td><span className="badge" style={{ background: 'rgba(99,102,241,.12)', color: 'var(--accent)' }}>allowed</span></td>
            </tr>
            <tr className="border-t" style={{ borderColor: 'var(--border)' }}>
              <td className="px-3 py-3 mono">14:31:52</td>
              <td className="px-3 py-3 mono" style={{ color: 'var(--accent)' }}>policy.check</td>
              <td>operator</td>
              <td className="px-3 py-3 mono" style={{ color: 'var(--text-muted)' }}>tunnel:8080</td>
              <td><span className="badge" style={{ background: 'rgba(99,102,241,.12)', color: 'var(--accent)' }}>allowed</span></td>
            </tr>
            <tr className="border-t" style={{ borderColor: 'var(--border)' }}>
              <td className="px-3 py-3 mono">14:28:11</td>
              <td className="px-3 py-3 mono" style={{ color: 'var(--accent)' }}>auth.login</td>
              <td>admin</td>
              <td className="px-3 py-3 mono" style={{ color: 'var(--text-muted)' }}>10.0.0.5</td>
              <td><span className="badge" style={{ background: 'rgba(99,102,241,.12)', color: 'var(--accent)' }}>success</span></td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs" style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '8px' }}>
          Events are hash-chained (seq / prev_hash / hash) and pinned by HMAC-signed daily anchors. Export as JSON/CSV.
        </p>
      </div>
    </div>
  )
}

function CapabilitiesSection() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Capabilities, honestly labeled</h2>
      <p style={{ color: 'var(--text-muted)' }}>verified against the codebase</p>
      <div className="grid grid-cols-2 gap-4">
        {[['WireGuard mesh VPN', '🕸', 'DONE', 'Direct P2P tunnels with ICE/NAT traversal, relay fallback.'],
          ['Device identity', '🪪', 'DONE', 'Persistent machine.key, short-lived 24h node certs.'],
          ['RBAC / ABAC policy', '⛊', 'DONE', 'Default-deny engine with role, time, IP and posture conditions.'],
          ['Remote screen & input', '🖥', 'DONE', 'Screen capture and input injection across X11, Wayland, Windows, Android.'],
          ['Port-forward tunnels', '⇌', 'DONE', 'TCP forwarders through encrypted relay channels with per-node v2 keys.'],
          ['Exit nodes & routes', '🌐', 'DONE', 'nftables MASQUERADE egress and LAN subnet routing.'],
          ['Health monitoring', '♡', 'DONE', 'CPU/mem/disk/network telemetry and alert rules.'],
          ['Audit event timeline', '◔', 'PARTIAL', 'Hash-chained, HMAC-anchored event log with export and retention.'],
          ['OIDC SSO & API keys', '🔑', 'PARTIAL', 'OIDC login with PKCE and scoped API keys. TOTP not wired to login.'],
          ['Enrollment tokens', '🎫', 'PARTIAL', 'One-time, scoped, expiring, revocable tokens.'],
          ['Apps & signed updates', '📦', 'PARTIAL', 'Ed25519-signed artifacts, assignments, pin/rollback.'],
          ['Invitations / multi-tenant', '👥', 'PLANNED', 'Scoped friend enrollment and org scoping are roadmap items.']].map(([area, icon, status, detail]) => (
          <div key={area} className="card" style={{ background: 'var(--bg-card)' }}>
            <div className="flex items-start justify-between mb-2">
              <span className="text-2xl">{icon}</span>
              <span className="status-pill status-pill" style={{ background: status === 'DONE' ? 'rgba(34,197,94,.12)' : status === 'PARTIAL' ? 'rgba(251,191,36,.12)' : 'rgba(139,150,168,.12)', color: status === 'DONE' ? '#4ade80' : status === 'PARTIAL' ? '#f59e0b' : '#9aa0b5' }}>{status}</span>
            </div>
            <h3 className="font-semibold">{area}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{detail}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [section, setSection] = useState<string>('overview')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [section])

  return (
    <main className="min-h-screen">
      <Header active={section} setActive={setSection as (s: string) => void} />
      {section === 'overview' && <Overview setActive={setSection} />}
      {section === 'network' && <NetworkSection />}
      {section === 'architecture' && <ArchitectureSection />}
      {section === 'systems' && <SystemsSection />}
      {section === 'connect' && <ConnectSection />}
      {section === 'dashboard' && <DashboardSection />}
      {section === 'capabilities' && <CapabilitiesSection />}
    </main>
  )
}
