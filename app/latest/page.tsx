import type { Metadata } from "next";
import { getArticles } from "@/lib/news";
import { NewsCard } from "@/components/news-card";
export const metadata: Metadata = { title: "Latest News" };
export const revalidate = 60;
export default async function LatestPage() {
  const articles = await getArticles();
  return <div className="wrap inner-page"><div className="page-heading"><span className="section-kicker">THE NEWSWIRE</span><h1>Latest news</h1><p>Recent coverage from across the digital asset ecosystem.</p></div><div className="cards-grid">{articles.map(a=><NewsCard key={a.id} article={a}/>)}</div></div>;
}