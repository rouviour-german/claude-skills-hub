import { TrustBadges } from './TrustBadges'
import { Terminal, Download } from 'lucide-react'

interface SkillProps {
  skill: {
    name: string
    author: string
    description: string
    version: string
    tags: string[]
    badges: string[]
  }
}

export function SkillCard({ skill }: SkillProps) {
  return (
    <div className="group relative flex flex-col justify-between p-6 rounded-2xl bg-[#111111] border border-white/5 hover:border-white/15 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 h-full overflow-hidden">
      {/* Vibe Gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-opacity opacity-0 group-hover:opacity-100" />
      
      <div className="z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <a href={`/skills/${skill.author}/${skill.name}`} className="text-xl font-bold text-white hover:text-primary transition-colors">
              {skill.name}
            </a>
            <p className="text-sm text-white/50 mt-1 font-mono">@{skill.author} • v{skill.version}</p>
          </div>
        </div>

        <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-3">
          {skill.description}
        </p>
      </div>

      <div className="z-10 mt-auto space-y-4">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 text-xs">
          {skill.tags.map(t => (
            <span key={t} className="text-white/40 bg-white/5 px-2 py-1 rounded">#{t}</span>
          ))}
        </div>
        
        {/* Badges matrix */}
        <div className="pt-4 border-t border-white/5">
          <TrustBadges badges={skill.badges} />
        </div>

        {/* Action Bar */}
        <div className="flex items-center gap-2 pt-2">
          <div className="flex-1 bg-black/50 border border-white/10 rounded-lg p-2 flex items-center justify-between text-xs font-mono text-white/60 group-hover:border-white/20 transition-colors cursor-copy hover:text-white" title="Copy install command">
            <div className="flex items-center gap-2">
              <Terminal className="w-3 h-3 text-primary" />
              <span>cskill install @{skill.author}/{skill.name}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
