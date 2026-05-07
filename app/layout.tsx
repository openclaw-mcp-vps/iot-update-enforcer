import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IoT Update Enforcer — Force Security Updates on IoT Devices',
  description: 'Network-level tool that blocks IoT devices from internet access until they install mandatory security updates. Built for IT departments, MSPs, and security-conscious consumers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ea8603ca-c8bd-4578-bf89-b93a6d3cb621"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
