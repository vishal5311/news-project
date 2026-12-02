import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticles } from "@/lib/news";
import { NewsCard } from "@/components/news-card";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:`${slug.replace(/-/g," ")} — Source`};}
export default async function SourcePage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const all=await getArticles(); const articles=all.filter(a=>a.source_slug===slug);
 if(!articles.length) notFound();
 return <div className="wrap inner-page"><div className="page-heading"><span className="section-kicker">PUBLISHER</span><h1>{articles[0].source_name}</h1><p>Stories attributed to this publisher in the CRYPTOPULSE news feed.</p></div><div className="cards-grid">{articles.map(a=><NewsCard key={a.id} article={a}/>)}</div></div>;
}