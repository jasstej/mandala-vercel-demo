import './globals.css'

export const metadata = {
  title: 'Mandala - Remote Device Management',
  description: 'Self-hosted remote device management control plane with mesh VPN, terminals, and fleet operations',
}

export default function RootLayout({ children }: { children?: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-mandala-dark text-white min-h-screen">
        <main className="min-h-screen p-6 max-w-7xl mx-auto">
          {children}
        </main>
      </body>
    </html>
  )
}
