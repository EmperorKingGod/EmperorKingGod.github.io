export type ThemeMode = 'light' | 'dark';

export type IdentityIconKey = 'code' | 'palette' | 'sparkles' | 'layers' | 'terminal' | 'compass';

export type SocialIconKey = 'github' | 'mail' | 'twitter' | 'book' | 'globe' | 'message';

export type CoverPattern = 'grid-arc' | 'concentric' | 'editorial-bars' | 'modular-nodes';

export interface IdentityTag {
  label: string;
  icon: IdentityIconKey;
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  type: 'work' | 'education';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  tags: string[];
  /** 可选：填写真实截图路径（如 '/images/project-1.png'），留空则展示极简几何封面 */
  coverImage?: string;
  coverPattern: CoverPattern;
  accentHue: 'teal' | 'indigo' | 'amber' | 'slate';
  featured?: boolean;
  metrics: ProjectMetric[];
  challenge: string;
  solution: string;
  impact: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface ArticleBlock {
  type: 'paragraph' | 'heading' | 'quote' | 'code';
  content: string;
  language?: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  blocks: ArticleBlock[];
}

export interface SocialLink {
  name: string;
  handle: string;
  href: string;
  icon: SocialIconKey;
  description: string;
}

export interface SiteConfig {
  meta: {
    siteTitle: string;
    brandMark: string;
    brandName: string;
    description: string;
  };
  profile: {
    name: string;
    englishName: string;
    roleTitle: string;
    location: string;
    timeZone: string;
    availability: string;
    available: boolean;
    /** 可选：头像图片 URL，例如 '/avatar.jpg'；留空则使用极简 monogram 徽章 */
    avatarUrl?: string;
    email: string;
    wechatId?: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    bio: string;
    identityTags: IdentityTag[];
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta: {
      label: string;
      href: string;
    };
    nowFocus: {
      title: string;
      description: string;
      updatedAt: string;
    };
    stats: HeroStat[];
  };
  about: {
    sectionLabel: string;
    title: string;
    lead: string;
    paragraphs: string[];
    principles: PrincipleItem[];
    timeline: TimelineItem[];
    skills: SkillGroup[];
  };
  projects: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  articles: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    items: ArticleItem[];
  };
  contact: {
    sectionLabel: string;
    title: string;
    subtitle: string;
    responseHint: string;
    socials: SocialLink[];
  };
  footer: {
    copyrightHolder: string;
    tagline: string;
  };
}
