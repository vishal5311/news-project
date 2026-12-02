import Link from "next/link";
import { ArrowRight, TrendingUp, Clock3, ArrowUpRight } from "lucide-react";
import { getArticles, formatTime } from "@/lib/news";
import { NewsCard } from "@/components/news-card";
import { NewsList } from "@/components/news-list";

export const revalidate = 60;
export default async function Home() {
  const articles = await getArticles();
  const [lead, ...rest] = articles;
  const latest = rest.slice(0, 5);
  const sections = ["Bitcoin", "Ethereum", "Markets", "DeFi"];
  return <div className="wrap page-wrap">
    <div className="breaking-strip"><span className="breaking-label"><TrendingUp size={13}/> NEWS DESK</span><span>Independent coverage of the digital asset economy</span><span className="strip-date">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</span></div>
    <section className="hero-grid">
      <div className="lead-story">
        <div className="section-kicker">EDITOR&apos;S PICK <span/></div>
        {lead && <><Link href={lead.slug ? `/news/${lead.slug}` : lead.canonical_url} className="lead-image"><img src={lead.image_url || "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1400"} alt=""/></Link><div className="lead-content"><div className="eyebrow">{lead.category || "TOP STORY"} <i/> {lead.source_name}</div><h1><Link href={lead.slug ? `/news/${lead.slug}` : lead.canonical_url}>{lead.title}</Link></h1><p>{lead.summary || lead.description}</p><div className="card-meta"><span><Clock3 size={12}/> {formatTime(lead.published_at)}</span><Link href={lead.canonical_url} target="_blank">Read original report <ArrowUpRight size={13}/></Link></div></div></>}
      </div>
      <aside className="latest-panel"><div className="panel-heading"><div><span className="section-kicker">THE NEWSWIRE</span><h2>Latest updates</h2></div><span className="live-dot">UPDATING</span></div><NewsList articles={latest}/><Link href="/latest" className="text-link">View all news <ArrowRight size={14}/></Link></aside>
    </section>
    <section className="market-note-row"><div><span className="section-kicker">COVERAGE</span><strong>Across the digital asset landscape</strong></div><div className="topic-pills">{["Bitcoin","Ethereum","Markets","DeFi","Regulation","Web3"].map(t=><Link key={t} href={`/category/${t.toLowerCase()}`}>{t}</Link>)}</div></section>
    {sections.map((category) => {
      const matches = articles.filter(a => (a.category || "").toLowerCase() === category.toLowerCase()).slice(0,3);
      const fallback = articles.filter(a => a.category?.toLowerCase() !== category.toLowerCase()).slice(sections.indexOf(category), sections.indexOf(category)+3);
      const rows = matches.length ? matches : fallback;
      return <section className="category-section" key={category}><div className="section-heading"><div><span className="section-kicker">IN FOCUS</span><h2>{category}</h2></div><Link href={`/category/${category.toLowerCase()}`} className="text-link">More {category} <ArrowRight size={14}/></Link></div><div className="cards-grid">{rows.map(a=><NewsCard key={`${category}-${a.id}`} article={a}/>)}</div></section>;
    })}
    <section className="newsletter"><div><span className="section-kicker">THE CRYPTOPULSE BRIEFING</span><h2>Stay informed. See the bigger picture.</h2><p>A clear view of the stories shaping digital assets.</p></div><Link href="/latest" className="button-primary">Explore the news <ArrowRight size={15}/></Link></section>
    <div className="disclaimer">CRYPTOPULSE aggregates headlines and excerpts from third-party publishers. We are not affiliated with the publishers. Follow the original links for full reporting. Nothing on this website is investment advice.</div>
  </div>;
}