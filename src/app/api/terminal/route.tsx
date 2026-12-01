import { NextResponse } from 'next/server'

// Demo endpoint: describes the real Mandala remote terminal model.
// No commands are executed — the interactive terminal lives client-side.
export async function GET() {
  return NextResponse.json({
    description: 'Mandala remote terminal model (demo — no live execution)',
    transport: '/remote WebSocket (0x30-0x35 terminal messages)',
    backend: 'PTY where supported, pipe fallback, TERM=xterm-256color',
    authorization: 'policy CheckAccess at session start; per-command audit events',
    note: 'This Vercel demo simulates the terminal in the browser. A real deployment executes on the enrolled agent.',
  })
}

export async function POST() {
  return NextResponse.json(
    { error: 'Demo is read-only. No commands are executed on any host.' },
    { status: 403 }
  )
}
