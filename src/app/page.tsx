"use client"

import Link from 'next/link'
import { useState } from 'react'

export default function Home() {
  const [showTerminal, setShowTerminal] = useState(false)
  const [command, setCommand] = useState('')
  const [output, setOutput] = useState('')

  const terminals = [
    { id: '1', hostname: 'demo-laptop-a', os: 'Ubuntu 22.04', user: 'mandala', lastSeen: '2 min ago' },
    { id: '2', hostname: 'demo-workstation-b', os: 'Debian 12', user: 'mandala', lastSeen: '5 min ago' },
  ]

  const handleSend = () => {
    if (!command.trim()) return
    const newOutput = output + `$ ${command}\n> Command executed on ${terminals[0]?.hostname}\n\n`
    setOutput(newOutput)
    setCommand('')
    setShowTerminal(false)
  }

  return (
    <main className="min-h-screen bg-mandala-dark text-white p-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mandala Remote Demo</h1>
          <p className="text-mandala-text-secondary">Fleet management & remote operations control plane</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Server Status Card */}
          <div className="bg-mandala-darker rounded-lg p-6 border border-mandala-border">
            <h2 className="text-xl font-bold mb-4">Control Server</h2>
            <div className="space-y-4">
              <div>
                <span className="text-mandala-text-secondary">Status: <span className="text-mandala-accent font-bold">Online</span></span>
              </div>
              <div>
                <span className="text-mandala-text-secondary">Mesh Nodes: <span className="text-mandala-accent font-bold">2 connected</span></span>
              </div>
              <div>
                <span className="text-mandala-text-secondary">Dashboard: <a href="/mandala" className="text-mandala-accent hover:underline">https://your-domain.com/mandala</a></span>
              </div>
            </div>
          </div>

          {/* Active Nodes */}
          <div className="bg-mandala-darker rounded-lg p-6 border border-mandala-border">
            <h2 className="text-xl font-bold mb-4">Active Nodes</h2>
            <ul className="space-y-3">
              {terminals.map((t) => (
                <li key={t.id} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-mandala-accent"></div>
                  <div>
                    <span className="font-medium">{t.hostname}</span>
                    <span className="text-mandala-text-secondary block small">OS: {t.os}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Terminal Section */}
        <div className="mt-8 bg-mandala-darker rounded-lg p-6 border border-mandala-border">
          <h2 className="text-xl font-bold mb-4">Remote Terminal</h2>
          <p className="text-mandala-text-secondary mb-4">
            SSH terminal access to fleet devices. Demo credentials: <kbd className="bg-mandala-accent text-mandala-dark text-sm rounded px-2 py-1">sudo password: server</kbd>
          </p>
          
          {showTerminal && (
            <div className="space-y-3 h-[300px] overflow-auto rounded p-4 bg-mandala-surface font-mono text-sm">
              <div className="mb-2">
                <span className="text-mandala-text-secondary">$</span>
                <span className="text-mandala-text-secondary mr-1">ls</span>
                <span className="text-mandala-accent">mandala/ config/ data/</span>
              </div>
              <div className="mb-2">
                <span className="text-mandala-text-secondary">$</span>
                <span className="text-mandala-text-secondary mr-1">sudo</span>
                <span className="text-mandala-accent">password: <kbd>server</kbd></span>
                <span className="text-mandala-text-secondary">[sudo] password for mandala: server</span>
              </div>
              <div>
                <span className="text-mandala-text-secondary">$</span>
                <span className="text-mandala-text-secondary mr-1">whoami</span>
                <span className="text-mandala-accent">mandala</span>
              </div>
            </div>
          )}

          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSend() }}
              className="flex-1 bg-mandala-surface border border-mandala-border rounded-lg px-3 py-2 focus:outline-none focus:border-mandala-accent"
              placeholder="Type a command..."
            />
            <button
              onClick={handleSend}
              className="bg-mandala-accent text-mandala-dark px-4 py-2 rounded-lg hover:bg-white text-sm"
            >
              Send
            </button>
            <button
              onClick={() => setShowTerminal(!showTerminal)}
              className="text-mandala-text-secondary hover:underline cursor-pointer small"
            >
              {showTerminal ? 'Hide Terminal' : 'Open Terminal'}
            </button>
          </div>
        </div>

        {/* Features Overview */}
        <div className="mt-8 grid grid-cols-2 gap-6">
          <div className="bg-mandala-darker rounded-lg p-6 border border-mandala-border">
            <h3 className="text-bold mb-3">Remote Screen Share</h3>
            <p className="text-mandala-text-secondary">
              View and control remote device screens in real-time via WebRTC
            </p>
          </div>
          <div className="bg-mandala-darker rounded-lg p-6 border border-mandala-border">
            <h3 className="text-bold mb-3">File Transfer</h3>
            <p className="text-mandala-text-secondary">
              Upload and download files from managed devices securely
            </p>
          </div>
          <div className="bg-mandala-darker rounded-lg p-6 border border-mandala-border">
            <h3 className="text-bold mb-3">Clipboard Sync</h3>
            <p className="text-mandala-text-secondary">
              Copy text between your device and remote fleets
            </p>
          </div>
          <div className="bg-mandala-darker rounded-lg p-6 border border-mandala-border">
            <h3 className="text-bold mb-3">Audit & Logging</h3>
            <p className="text-mandala-text-secondary">
              Complete audit trail of all remote operations and access
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
