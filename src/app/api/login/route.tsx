import { NextResponse } from 'next/server'

// Demo login endpoint - Mandala authentication
// Credentials for demonstration purposes
const DEMO_CREDENTIALS = {
  username: 'admin',
  password: 'demo-password', // In production, use proper auth
  sudoPassword: 'server', // As requested by user
}

export async function POST(request: Request) {
  const { username, password } = await request.json()

  if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
    // Return auth token / session
    return NextResponse.json({
      success: true,
      token: 'mandala-jwt-token-demo',
      user: { username: DEMO_CREDENTIALS.username, role: 'admin' },
      sudoPassword: DEMO_CREDENTIALS.sudoPassword,
    })
  }

  return NextResponse.json(
    { success: false, error: 'Invalid credentials' },
    { status: 401 }
  )
}

export async function GET() {
  return NextResponse.json({
    loginUrl: '/api/login',
    demoCredentials: {
      username: 'admin',
      password: 'demo-password',
      note: 'sudo password is server (as requested)',
    },
    description: 'Mandala demo authentication endpoint',
  })
}
