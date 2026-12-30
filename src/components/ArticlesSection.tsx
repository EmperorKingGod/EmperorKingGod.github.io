import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, X } from 'lucide-react';
import type { ArticleItem, SiteConfig } from '../types/site';

interface ArticlesSectionProps {
  articles: SiteConfig['articles'];
}

export function ArticlesSection({ articles }: ArticlesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.items.map((item) => item.category)));
    return ['全部', ...unique];
  }, [articles.items]);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === '全部') return articles.items;
    return articles.items.filter((item) => item.category === selectedCategory);
  }, [articles.items, selectedCategory]);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveArticle(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeArticle]);

  return (
    <section id="articles" className="section section-divider">
      <div className="container">
        <div className="section-header">
          <span className="section-label">{articles.sectionLabel}</span>
          <h2 className="section-title">{articles.title}</h2>
          <p className="section-subtitle">{articles.subtitle}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="按文章分类筛选">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-btn${selectedCategory === category ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="articles-list">
          {filteredArticles.map((article) => (
            <button
              key={article.id}
              type="button"
              className="article-row"
              onClick={() => setActiveArticle(article)}
            >
              <div className="article-meta-col">
                <span className="article-date">{article.date}</span>
                <span className="article-cat">{article.category}</span>
              </div>

              <div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-excerpt">{article.excerpt}</p>
              </div>

              <div className="article-action-col">
                <span>{article.readTime}</span>
                <ArrowRight size={15} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeArticle && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveArticle(null);
          }}
        >
          <article className="modal-panel">
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <BookOpen size={16} color="var(--accent)" />
                <span className="section-label">
                  {activeArticle.category} · {activeArticle.date} · {activeArticle.readTime}
                </span>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveArticle(null)}
                aria-label="关闭文章阅读器"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <h2
                id="article-modal-title"
                style={{
                  margin: '0 0 22px',
                  fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                  lineHeight: 1.35,
                  letterSpacing: '-0.02em',
                }}
              >
                {activeArticle.title}
              </h2>

              <div className="article-prose">
                {activeArticle.blocks.map((block, index) => {
                  if (block.type === 'heading') {
                    return <h3 key={index}>{block.content}</h3>;
                  }
                  if (block.type === 'quote') {
                    return <blockquote key={index}>{block.content}</blockquote>;
                  }
                  if (block.type === 'code') {
                    return (
                      <pre key={index}>
                        <code>{block.content}</code>
                      </pre>
                    );
                  }
                  return <p key={index}>{block.content}</p>;
                })}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
