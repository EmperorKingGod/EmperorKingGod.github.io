import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Globe,
  Mail,
  MessageSquare,
  Send,
  Twitter,
} from 'lucide-react';
import type { SiteConfig, SocialIconKey } from '../types/site';

interface ContactSectionProps {
  config: SiteConfig;
  onCopyText: (value: string, label: string) => void;
  emailCopied: boolean;
}

const SOCIAL_ICONS: Record<SocialIconKey, typeof Github> = {
  github: Github,
  mail: Mail,
  twitter: Twitter,
  book: BookOpen,
  globe: Globe,
  message: MessageSquare,
};

export function ContactSection({ config, onCopyText, emailCopied }: ContactSectionProps) {
  const { contact, profile } = config;
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const buildMessageBody = () => {
    const lines = [
      `你好 ${profile.name}，`,
      '',
      message.trim() || '想和你进一步交流合作事宜。',
      '',
      '---',
      `发件人：${senderName.trim() || '网站访客'}`,
      senderEmail.trim() ? `回复邮箱：${senderEmail.trim()}` : '',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));
    return lines.join('\n');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`来自个人主页的留言 — ${senderName.trim() || '新访客'}`);
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = () => {
    onCopyText(buildMessageBody(), '留言内容');
  };

  return (
    <section id="contact" className="section section-divider">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{contact.sectionLabel}</span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>
        </div>

        <div className="contact-grid">
          {/* 左侧：直接联系与社交平台 */}
          <div className="contact-direct-card">
            <div>
              <span className="section-label" style={{ display: 'block', marginBottom: 10 }}>
                DIRECT EMAIL
              </span>
              <div className="email-highlight">
                <span className="email-text">{profile.email}</span>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ height: 36, paddingInline: 14, fontSize: '0.82rem' }}
                  onClick={() => onCopyText(profile.email, '邮箱地址')}
                >
                  {emailCopied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{emailCopied ? '已复制' : '复制'}</span>
                </button>
              </div>
              <p style={{ margin: '10px 0 0', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {contact.responseHint}
                {profile.wechatId ? (
                  <>
                    {' '}
                    也可添加微信{' '}
                    <button
                      type="button"
                      onClick={() => onCopyText(profile.wechatId!, '微信号')}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        color: 'var(--accent)',
                        fontFamily: 'var(--font-mono)',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                      }}
                    >
                      {profile.wechatId}
                    </button>
                  </>
                ) : null}
              </p>
            </div>

            <div className="socials-grid">
              {contact.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.icon] ?? Globe;
                const isExternal = social.href.startsWith('http');
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="social-card"
                  >
                    <div className="social-card-head">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <Icon size={15} color="var(--accent)" />
                        <span>{social.name}</span>
                      </span>
                      <ArrowUpRight size={15} color="var(--text-muted)" />
                    </div>
                    <span className="social-card-handle">{social.handle}</span>
                    <span className="social-card-desc">{social.description}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* 右侧：纯前端无后端也可直接使用的快捷留言表单 */}
          <div className="contact-form-card">
            <h3>快速发一封简短消息</h3>
            <p className="contact-form-hint">
              填写后点击按钮将自动打开你的默认邮件客户端并预填内容，也可以一键复制文本。
            </p>

            <form className="form-stack" onSubmit={handleSubmit}>
              <div className="form-row">
                <label className="field-label">
                  <span>你的称呼</span>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="例如：陈明"
                    value={senderName}
                    onChange={(event) => setSenderName(event.target.value)}
                  />
                </label>

                <label className="field-label">
                  <span>联系邮箱</span>
                  <input
                    type="email"
                    className="field-input"
                    placeholder="name@example.com"
                    value={senderEmail}
                    onChange={(event) => setSenderEmail(event.target.value)}
                  />
                </label>
              </div>

              <label className="field-label">
                <span>想聊的话题</span>
                <textarea
                  className="field-textarea"
                  placeholder="简单说说你的项目想法、问题或想交流的方向……"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  required
                />
              </label>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <Send size={15} />
                  <span>打开邮件发送</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleCopyDraft}>
                  <Copy size={15} />
                  <span>复制留言文本</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
