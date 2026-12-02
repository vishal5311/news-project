import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticles } from "@/lib/news";
import { NewsCard } from "@/components/news-card";
const allowed = ["bitcoin","ethereum","markets","defi","regulation","web3"];
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; return {title: `${slug[0]?.toUpperCase()}${slug.slice(1)} News`}; }
export default async function CategoryPage({ params }: { params: Promise<{slug:string}> }) {
  const {slug}=await params; if (!allowed.includes(slug)) notFound();
  const all=await getArticles(); const articles=all.filter(a=>(a.category||"").toLowerCase()===slug);
  return <div className="wrap inner-page"><div className="page-heading"><span className="section-kicker">COVERAGE</span><h1>{slug[0].toUpperCase()+slug.slice(1)}</h1><p>News and developments across {slug}.</p></div>{articles.length ? <div className="cards-grid">{articles.map(a=><NewsCard key={a.id} article={a}/>)}</div> : <div className="empty-state">No articles in this category yet. Check back as the newsroom updates.</div>}</div>;
}