import type { Metadata } from "next";
import { getArticles } from "@/lib/news";
import { NewsCard } from "@/components/news-card";
export const metadata: Metadata = { title: "Search" };
export default async function SearchPage({ searchParams }: { searchParams: Promise<{q?:string}> }) {
 const {q=""}=await searchParams; const all=await getArticles(); const results=q ? all.filter(a=>`${a.title} ${a.description} ${a.source_name} ${a.category||""}`.toLowerCase().includes(q.toLowerCase())) : [];
 return <div className="wrap inner-page"><div className="page-heading"><span className="section-kicker">DISCOVER</span><h1>Search the newsroom</h1><form className="search-form"><input name="q" defaultValue={q} placeholder="Search Bitcoin, Ethereum, regulation…"/><button>Search</button></form><p>{q ? `${results.length} result(s) for “${q}”` : "Search headlines, topics and publishers."}</p></div>{results.length ? <div className="cards-grid">{results.map(a=><NewsCard key={a.id} article={a}/>)}</div> : q ? <div className="empty-state">No matching stories found.</div> : null}</div>;
}