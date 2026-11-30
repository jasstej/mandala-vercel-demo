import { NextResponse } from 'next/server'

// Demo terminal endpoint - simulates SSH command execution
export async function POST(request: Request) {
  const { command } = await request.json()

  const demoResponses: Record<string, string> = {
    'whoami': 'mandala\n',
    'ls': 'mandala/ config/ data/\n',
    'sudo': 'mandala@demo-laptop-a:~$ \n',
    'pwd': '/home/mandala\n',
    'id': 'uid=1000(mandala) gid=1000(mandala) groups=1000(mandala) context=user_u:object_r:admin_t\n',
    'uname -a': 'Linux demo-laptop-a 5.15.0-91-generic #101-Ubuntu SMP Tue Nov 14 13:30:00 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux\n',
    'df -h': 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G   12G   26G  32% /\n',
    '': 'Welcome to Mandala Fleet OS\nCommands accepted. Use Ctrl+D to exit.\n',
  }

  const response = demoResponses[command] || `Command not found: ${command}\n$ `

  return NextResponse.json({ output: response })
}

// GET for checking terminal status
export async function GET() {
  return NextResponse.json({ status: 'ready', message: 'Terminal endpoint ready' })
}
