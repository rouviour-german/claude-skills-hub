import { ShieldCheck, CheckCircle2, FileSignature, AlertTriangle, Building2 } from 'lucide-react'

export type BadgeType = "official" | "verified_author" | "signed" | "scanned" | "unverified"

const BADGE_CONFIG = {
  official: {
    icon: Building2,
    label: "Official",
    colors: "bg-blue-500/10 text-blue-400 border-blue-500/20"
  },
  verified_author: {
    icon: CheckCircle2,
    label: "Verified Author",
    colors: "bg-purple-500/10 text-purple-400 border-purple-500/20"
  },
  signed: {
    icon: FileSignature,
    label: "Signed",
    colors: "bg-green-500/10 text-green-400 border-green-500/20"
  },
  scanned: {
    icon: ShieldCheck,
    label: "Scanned",
    colors: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
  },
  unverified: {
    icon: AlertTriangle,
    label: "Unverified",
    colors: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
  }
}

export function TrustBadges({ badges = [] }: { badges: string[] }) {
  const displayBadges = badges.length > 0 ? badges : ["unverified"]
  
  return (
    <div className="flex flex-wrap gap-2">
      {displayBadges.map((badgeStr) => {
        const config = BADGE_CONFIG[badgeStr as BadgeType]
        if (!config) return null
        
        const Icon = config.icon
        
        return (
          <div 
            key={badgeStr} 
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-[11px] font-medium tracking-wide uppercase ${config.colors}`}
            title={`This skill has the ${config.label} trust badge.`}
          >
            <Icon className="w-3 h-3" />
            {config.label}
          </div>
        )
      })}
    </div>
  )
}
