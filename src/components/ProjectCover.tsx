import type { ProjectItem } from '../types/site';

interface ProjectCoverProps {
  project: ProjectItem;
}

const ACCENT_PALETTE: Record<ProjectItem['accentHue'], { primary: string; secondary: string; soft: string }> = {
  teal: {
    primary: '#0f766e',
    secondary: '#14b8a6',
    soft: 'rgba(20, 184, 166, 0.14)',
  },
  indigo: {
    primary: '#4338ca',
    secondary: '#6366f1',
    soft: 'rgba(99, 102, 241, 0.14)',
  },
  amber: {
    primary: '#b45309',
    secondary: '#f59e0b',
    soft: 'rgba(245, 158, 11, 0.15)',
  },
  slate: {
    primary: '#334155',
    secondary: '#64748b',
    soft: 'rgba(100, 116, 139, 0.16)',
  },
};

export function ProjectCover({ project }: ProjectCoverProps) {
  if (project.coverImage) {
    return (
      <div className="project-cover">
        <img src={project.coverImage} alt={`${project.title} 预览图`} loading="lazy" />
        <span className="project-cover-badge">{project.category}</span>
      </div>
    );
  }

  const palette = ACCENT_PALETTE[project.accentHue];

  return (
    <div className="project-cover">
      <svg
        className="project-cover-svg"
        viewBox="0 0 640 368"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`dots-${project.id}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="currentColor" opacity="0.13" />
          </pattern>
        </defs>
        <rect width="640" height="368" fill={`url(#dots-${project.id})`} />
        <circle cx="520" cy="70" r="160" fill={palette.soft} />

        {project.coverPattern === 'editorial-bars' && (
          <g>
            <rect x="64" y="68" width="320" height="232" rx="16" fill="var(--bg-surface)" stroke="var(--border-default)" />
            <rect x="92" y="102" width="118" height="12" rx="6" fill={palette.secondary} opacity="0.88" />
            <rect x="92" y="132" width="246" height="10" rx="5" fill="currentColor" opacity="0.16" />
            <rect x="92" y="156" width="212" height="10" rx="5" fill="currentColor" opacity="0.12" />
            <rect x="92" y="196" width="124" height="72" rx="10" fill={palette.soft} stroke={palette.secondary} strokeOpacity="0.35" />
            <rect x="232" y="196" width="124" height="72" rx="10" fill="var(--bg-surface-subtle)" stroke="var(--border-subtle)" />
            <rect x="412" y="112" width="164" height="188" rx="14" fill="var(--bg-surface)" stroke="var(--border-default)" />
            <circle cx="448" cy="150" r="14" fill={palette.primary} opacity="0.88" />
            <rect x="434" y="182" width="110" height="9" rx="4.5" fill="currentColor" opacity="0.18" />
            <rect x="434" y="204" width="84" height="9" rx="4.5" fill="currentColor" opacity="0.12" />
            <rect x="434" y="238" width="118" height="34" rx="8" fill={palette.soft} />
          </g>
        )}

        {project.coverPattern === 'grid-arc' && (
          <g>
            <rect x="76" y="64" width="488" height="240" rx="18" fill="var(--bg-surface)" stroke="var(--border-default)" />
            <line x1="238" y1="64" x2="238" y2="304" stroke="var(--border-subtle)" />
            <line x1="402" y1="64" x2="402" y2="304" stroke="var(--border-subtle)" />
            <line x1="76" y1="184" x2="564" y2="184" stroke="var(--border-subtle)" />
            <circle cx="157" cy="124" r="34" fill={palette.soft} stroke={palette.secondary} strokeWidth="2" />
            <rect x="266" y="96" width="108" height="56" rx="12" fill={palette.primary} opacity="0.88" />
            <circle cx="483" cy="124" r="24" fill="var(--bg-surface-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="108" y="218" width="98" height="48" rx="24" fill="var(--bg-surface-subtle)" stroke="var(--border-default)" />
            <path d="M274 264C274 230 302 206 338 206C374 206 402 230 402 264" stroke={palette.secondary} strokeWidth="3" strokeLinecap="round" />
            <rect x="434" y="218" width="98" height="48" rx="10" fill={palette.soft} />
          </g>
        )}

        {project.coverPattern === 'modular-nodes' && (
          <g>
            <path d="M180 144H306M306 144L426 110M306 144L426 226M180 236H306L306 144" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="5 5" />
            <rect x="74" y="106" width="128" height="76" rx="14" fill="var(--bg-surface)" stroke="var(--border-default)" />
            <rect x="94" y="130" width="76" height="10" rx="5" fill={palette.secondary} />
            <rect x="94" y="150" width="54" height="8" rx="4" fill="currentColor" opacity="0.18" />

            <rect x="74" y="202" width="128" height="68" rx="14" fill="var(--bg-surface)" stroke="var(--border-default)" />
            <rect x="94" y="226" width="84" height="10" rx="5" fill="currentColor" opacity="0.2" />

            <circle cx="306" cy="144" r="28" fill={palette.primary} />
            <circle cx="306" cy="144" r="42" stroke={palette.secondary} strokeOpacity="0.4" strokeWidth="1.5" />

            <rect x="418" y="74" width="150" height="74" rx="14" fill="var(--bg-surface)" stroke={palette.secondary} strokeOpacity="0.45" />
            <rect x="438" y="98" width="96" height="10" rx="5" fill={palette.secondary} opacity="0.9" />
            <rect x="438" y="118" width="68" height="8" rx="4" fill="currentColor" opacity="0.16" />

            <rect x="418" y="186" width="150" height="84" rx="14" fill="var(--bg-surface)" stroke="var(--border-default)" />
            <rect x="438" y="212" width="106" height="10" rx="5" fill="currentColor" opacity="0.2" />
            <rect x="438" y="234" width="80" height="8" rx="4" fill="currentColor" opacity="0.14" />
          </g>
        )}

        {project.coverPattern === 'concentric' && (
          <g>
            <circle cx="320" cy="184" r="126" stroke="var(--border-default)" strokeWidth="1.5" />
            <circle cx="320" cy="184" r="90" fill={palette.soft} stroke={palette.secondary} strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="320" cy="184" r="52" fill="var(--bg-surface)" stroke="var(--border-default)" strokeWidth="1.5" />
            <path d="M320 148V184L344 198" stroke={palette.primary} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="320" cy="184" r="5" fill={palette.primary} />
            <rect x="86" y="148" width="112" height="72" rx="12" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <rect x="104" y="170" width="62" height="9" rx="4.5" fill={palette.secondary} />
            <rect x="104" y="190" width="76" height="8" rx="4" fill="currentColor" opacity="0.15" />
            <rect x="442" y="148" width="112" height="72" rx="12" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <rect x="460" y="170" width="70" height="9" rx="4.5" fill="currentColor" opacity="0.2" />
            <rect x="460" y="190" width="54" height="8" rx="4" fill="currentColor" opacity="0.14" />
          </g>
        )}
      </svg>

      <span className="project-cover-badge">{project.category}</span>
    </div>
  );
}
