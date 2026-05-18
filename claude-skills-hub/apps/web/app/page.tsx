import { SkillCard } from '../components/SkillCard'

const FEATURED_SKILLS = [
  {
    name: "invoice-parser",
    author: "anthropic",
    description: "Extract structured data intelligently from non-standard invoice PDFs and images.",
    version: "1.2.3",
    tags: ["finance", "document-ai", "pdf"],
    badges: ["official", "signed", "scanned"]
  },
  {
    name: "frontend-design",
    author: "community",
    description: "Generates beautiful React components matching an attached brand design system.",
    version: "2.0.1",
    tags: ["react", "ui", "tailwind"],
    badges: ["verified_author", "scanned"]
  },
  {
    name: "github-pr-reviewer",
    author: "ismail",
    description: "Connects securely to GitHub and reviews pending PRs focusing on security gotchas.",
    version: "0.9.8",
    tags: ["github", "security", "code-review"],
    badges: ["signed"]
  }
]

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 pt-20 pb-24">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
        <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#ff9e7d]">
          The Registry for Claude Skills
        </h1>
        <p className="text-xl text-white/60 leading-relaxed">
          Discover, verify, and install capability packs for Claude natively in your terminal with one command.
        </p>
        
        {/* Terminal Mock */}
        <div className="mt-8 bg-[#111111] p-4 rounded-xl border border-white/10 text-left font-mono text-sm shadow-2xl flex flex-col gap-2 max-w-xl mx-auto overflow-hidden relative group">
          <div className="flex gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <div className="text-white/80"><span className="text-blue-400">~$</span> cskill search "invoice"</div>
          <div className="text-white/60">Found 1 result...</div>
          <div className="text-white/80"><span className="text-blue-400">~$</span> cskill install @anthropic/invoice-parser</div>
          <div className="text-green-400">✔ Hash verified (sha256:7bc...)</div>
          <div className="text-green-400">✔ Installed successfully</div>
          <div className="text-white/80 mt-2"><span className="text-blue-400">~$</span> cskill link --to claude-code</div>
          <div className="text-white/60">Linked to Claude Code ecosystem seamlessly.</div>
        </div>
      </div>

      {/* Grid */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Trending Skills</h2>
          <a href="/search" className="text-sm text-primary hover:underline">View all →</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_SKILLS.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </main>
  )
}
