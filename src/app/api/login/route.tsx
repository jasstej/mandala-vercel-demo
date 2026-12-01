import { NextResponse } from 'next/server'

// Demo endpoint: describes the real Mandala authentication model.
// No credentials are accepted or returned — this is a static showcase.
export async function GET() {
  return NextResponse.json({
    description: 'Mandala authentication overview (demo — no live login)',
    mechanism: 'JWT HS256, 24h, jti denylist on sign-out; roles re-read per request',
    methods: ['local bcrypt password', 'OIDC SSO (PKCE S256)', 'scoped API keys'],
    note: 'This Vercel demo is read-only. A real deployment authenticates against the self-hosted control server.',
  })
}

export async function POST() {
  return NextResponse.json(
    { error: 'Demo is read-only. Deploy Mandala to authenticate.' },
    { status: 403 }
  )
}
