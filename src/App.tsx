import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from './data/siteConfig';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ArticlesSection } from './components/ArticlesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS = ['hero', 'about', 'projects', 'articles', 'contact'] as const;

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.title = siteConfig.meta.siteTitle;
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      setEmailCopied(false);
    }, 2400);
  }, []);

  const handleCopyText = useCallback(
    async (value: string, label: string) => {
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      if (value === siteConfig.profile.email) {
        setEmailCopied(true);
      }
      showToast(`已复制${label}：${value.length > 36 ? `${value.slice(0, 36)}…` : value}`);
    },
    [showToast]
  );

  const handleCopyEmail = useCallback(() => {
    void handleCopyText(siteConfig.profile.email, '邮箱地址');
  }, [handleCopyText]);

  return (
    <div className="page-shell">
      <div className="page-backdrop" aria-hidden="true" />

      <Navbar
        config={siteConfig}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <HeroSection
          config={siteConfig}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
        <AboutSection about={siteConfig.about} />
        <ProjectsSection projects={siteConfig.projects} />
        <ArticlesSection articles={siteConfig.articles} />
        <ContactSection
          config={siteConfig}
          onCopyText={handleCopyText}
          emailCopied={emailCopied}
        />
      </main>

      <Footer footer={siteConfig.footer} />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Check size={15} />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
