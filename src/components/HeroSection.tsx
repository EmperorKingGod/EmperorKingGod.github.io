import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Code2,
  Compass,
  Copy,
  Layers,
  MapPin,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { IdentityIconKey, SiteConfig } from '../types/site';

interface HeroSectionProps {
  config: SiteConfig;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

const IDENTITY_ICONS: Record<IdentityIconKey, typeof Code2> = {
  code: Code2,
  palette: Palette,
  sparkles: Sparkles,
  layers: Layers,
  terminal: Terminal,
  compass: Compass,
};

function formatLocalTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  }
}

export function HeroSection({ config, onCopyEmail, emailCopied }: HeroSectionProps) {
  const { profile, hero } = config;
  const [localTime, setLocalTime] = useState(() => formatLocalTime(profile.timeZone));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatLocalTime(profile.timeZone));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [profile.timeZone]);

  return (
    <section id="hero" className="section hero-section">
      <div className="container hero-grid">
        {/* 左侧：个人标语、身份标签与核心行动按钮 */}
        <div className="hero-content">
          <div className="status-pill">
            {profile.available && <span className="status-dot" aria-hidden="true" />}
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="hero-headline">
            {hero.headlinePrefix}
            <br />
            <span className="hero-headline-accent">{hero.headlineAccent}</span>
            {hero.headlineSuffix}
          </h1>

          <p className="hero-bio">{hero.bio}</p>

          <div className="identity-tags" aria-label="身份标签">
            {hero.identityTags.map((tag) => {
              const Icon = IDENTITY_ICONS[tag.icon] ?? Sparkles;
              return (
                <span key={tag.label} className="identity-tag">
                  <Icon size={14} strokeWidth={2} />
                  <span>{tag.label}</span>
                </span>
              );
            })}
          </div>

          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="btn btn-primary">
              <span>{hero.primaryCta.label}</span>
              <ArrowRight size={16} />
            </a>

            <a href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </a>

            <button
              type="button"
              className="hero-quick-copy"
              onClick={onCopyEmail}
              title="点击复制邮箱地址"
            >
              {emailCopied ? <Check size={14} /> : <Copy size={14} />}
              <span>{emailCopied ? '已复制邮箱' : profile.email}</span>
            </button>
          </div>
        </div>

        {/* 右侧：极简个人微览名片卡 */}
        <aside className="hero-card" aria-label="个人名片概览">
          <div className="hero-card-top">
            <div className="avatar-frame">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt={`${profile.name} 的头像`} />
              ) : (
                <span className="avatar-monogram" aria-hidden="true">
                  {config.meta.brandMark}
                </span>
              )}
            </div>

            <div className="hero-card-identity">
              <h2>
                <span>{profile.name}</span>
                <span className="hero-card-en">{profile.englishName}</span>
              </h2>
              <p className="hero-card-role">{profile.roleTitle}</p>
            </div>
          </div>

          <div className="hero-meta-row">
            <span className="hero-meta-item">
              <MapPin size={14} />
              <span>{profile.location}</span>
            </span>
            <span className="hero-meta-item hero-clock" title="当地时间">
              <Clock size={14} />
              <span>{localTime}</span>
            </span>
          </div>

          <div className="now-box">
            <div className="now-header">
              <span className="now-label">NOW · {hero.nowFocus.title}</span>
              <span className="now-date">{hero.nowFocus.updatedAt}</span>
            </div>
            <p className="now-text">{hero.nowFocus.description}</p>
          </div>

          <div className="hero-stats">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
