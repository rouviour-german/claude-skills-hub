import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Claude Skills Hub | The Official Registry',
  description: 'Discover, share, and install skills for Claude natively via the cskill CLI.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-background text-foreground antialiased selection:bg-primary/30`}>
        {/* Navigation Bar */}
        <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-black select-none">C</div>
              <span className="font-semibold tracking-tight text-white/90">Skills Hub</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <a href="/search" className="hover:text-white transition">Explore</a>
              <a href="/docs" className="hover:text-white transition">Documentation</a>
              <a href="https://github.com" className="hover:text-white transition">GitHub</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
