import './globals.css'

export const metadata = {
  title: 'Mandala — Self-Hosted Device Management',
  description:
    'Interactive demo of the Mandala control plane: WireGuard mesh, relay, signal, RBAC/policy, remote operations and audit — all self-hosted.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
