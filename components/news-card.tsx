import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { Article, formatTime } from "@/lib/news";

export function NewsCard({ article, compact = false }: { article: Article; compact?: boolean }) {
  const href = article.slug ? `/news/${article.slug}` : article.canonical_url;
  return <article className={`news-card ${compact ? "compact" : ""}`}>
    {article.image_url && <Link href={href} className="card-image"><img src={article.image_url} alt="" loading="lazy"/></Link>}
    <div className="card-copy"><div className="eyebrow"><span>{article.category || "Digital assets"}</span><i/> {article.source_name}</div>
      <h3><Link href={href}>{article.title}</Link></h3>
      <p>{article.summary || article.description}</p>
      <div className="card-meta"><span><Clock3 size={12}/> {formatTime(article.published_at)}</span><Link href={article.canonical_url} target="_blank" rel="noopener noreferrer">Original report <ArrowUpRight size={12}/></Link></div>
    </div>
  </article>;
}