import { Article } from "@/lib/news";
import { NewsCard } from "./news-card";
export function NewsList({ articles }: { articles: Article[] }) {
  return <div className="news-list">{articles.map((article) => <NewsCard key={article.id} article={article} compact/>)}</div>;
}