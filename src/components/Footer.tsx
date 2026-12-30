import { ArrowUp } from 'lucide-react';
import type { SiteConfig } from '../types/site';

interface FooterProps {
  footer: SiteConfig['footer'];
}

export function Footer({ footer }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-meta">
          <span className="footer-copy">
            © {year} {footer.copyrightHolder}. All rights reserved.
          </span>
          <span>{footer.tagline}</span>
        </div>

        <a href="#hero" className="btn btn-ghost" aria-label="回到顶部">
          <span>回到顶部</span>
          <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}
