import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getArticles, formatTime } from "@/lib/news";
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const a=(await getArticles()).find(x=>x.slug===slug);return {title:a?.title||"Article",description:a?.summary||a?.description};}
export default async function ArticlePage({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params; const a=(await getArticles()).find(x=>x.slug===slug); if(!a)notFound();
 return <article className="wrap article-page"><Link href="/latest" className="back-link">← Back to latest news</Link><div className="article-kicker">{a.category||"DIGITAL ASSETS"} <i/> {a.source_name}</div><h1>{a.title}</h1><div className="article-byline">Published {formatTime(a.published_at)} · Source: {a.source_name}</div>{a.image_url&&<img className="article-image" src={a.image_url} alt=""/>}<div className="article-body"><p className="article-deck">{a.summary||a.description}</p><p>This page presents an excerpt supplied through the publisher&apos;s feed. For the complete report, context and any updates, visit the original publisher.</p><a className="button-primary" href={a.canonical_url} target="_blank" rel="noopener noreferrer">Read the original article <ArrowUpRight size={15}/></a></div><p className="disclaimer">This summary is provided for informational purposes and is not investment advice.</p></article>;
}