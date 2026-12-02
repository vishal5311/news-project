export type Article = {
  id: string;
  title: string;
  description: string;
  summary: string;
  canonical_url: string;
  published_at: string;
  image_url: string | null;
  category: string;
  slug: string;
  source_name: string;
  source_slug: string;
};

type ArticleRow = {
  id: string | number;
  source_id: string | null;
  title: string | null;
  description: string | null;
  canonical_url: string;
  published_at: string | null;
};

type SourceRow = {
  id: string;
  name: string;
  slug: string | null;
};

const sampleArticles: Article[] = [
  { id:"sample-1", title:"Bitcoin's next chapter is being shaped by institutional demand and market structure", description:"A closer look at the forces influencing digital-asset markets, from institutional participation to changing liquidity conditions.", summary:"Institutional flows and market structure remain central themes for digital-asset investors.", canonical_url:"https://example.com/bitcoin-institutional-demand", published_at:new Date(Date.now()-18*60_000).toISOString(), image_url:"https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=1200&q=85", category:"Bitcoin", slug:"bitcoin-institutional-demand", source_name:"Market Desk", source_slug:"market-desk" },
  { id:"sample-2", title:"Ethereum developers weigh the trade-offs behind the network's next upgrade", description:"Protocol contributors are balancing scalability, security and user experience as the ecosystem continues to evolve.", summary:"Ethereum developers continue to balance scalability, security and user experience.", canonical_url:"https://example.com/ethereum-next-upgrade", published_at:new Date(Date.now()-54*60_000).toISOString(), image_url:"https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=1200&q=85", category:"Ethereum", slug:"ethereum-next-upgrade", source_name:"Chain Journal", source_slug:"chain-journal" },
  { id:"sample-3", title:"DeFi risk frameworks move into focus as lending markets mature", description:"Risk management, collateral quality and transparent reporting are becoming increasingly important across decentralised finance.", summary:"Risk management and transparent reporting remain key DeFi themes.", canonical_url:"https://example.com/defi-risk-frameworks", published_at:new Date(Date.now()-2*3600_000).toISOString(), image_url:"https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=85", category:"DeFi", slug:"defi-risk-frameworks", source_name:"Web3 Review", source_slug:"web3-review" },
  { id:"sample-4", title:"Regulators signal a sharper focus on custody, disclosures and market integrity", description:"Policy discussions continue to shape how digital-asset businesses approach compliance across major jurisdictions.", summary:"Custody, disclosures and market integrity remain central regulatory themes.", canonical_url:"https://example.com/digital-asset-regulation", published_at:new Date(Date.now()-4*3600_000).toISOString(), image_url:"https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=85", category:"Regulation", slug:"digital-asset-regulation", source_name:"Global Finance Wire", source_slug:"global-finance-wire" },
  { id:"sample-5", title:"Tokenisation projects test the bridge between traditional finance and on-chain markets", description:"Financial institutions are exploring how tokenised assets could change settlement, access and operational workflows.", summary:"Tokenisation projects are exploring new links between traditional and on-chain finance.", canonical_url:"https://example.com/tokenisation-markets", published_at:new Date(Date.now()-7*3600_000).toISOString(), image_url:"https://images.unsplash.com/photo-1639322537228-f710d846310a?w=1200&q=85", category:"Markets", slug:"tokenisation-markets", source_name:"Digital Asset Brief", source_slug:"digital-asset-brief" },
  { id:"sample-6", title:"Security teams highlight operational resilience as a core Web3 priority", description:"Infrastructure providers are putting renewed emphasis on monitoring, incident response and safer smart-contract operations.", summary:"Operational resilience and incident response are gaining focus across Web3 infrastructure.", canonical_url:"https://example.com/web3-operational-resilience", published_at:new Date(Date.now()-11*3600_000).toISOString(), image_url:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=85", category:"Web3", slug:"web3-operational-resilience", source_name:"Protocol Post", source_slug:"protocol-post" }
];

function slugify(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90) || "story";
}
function inferCategory(text: string) {
  const s = text.toLowerCase();
  if (/bitcoin|\bbtc\b/.test(s)) return "Bitcoin";
  if (/ethereum|\beth\b/.test(s)) return "Ethereum";
  if (/defi|decentralized finance|lending protocol/.test(s)) return "DeFi";
  if (/regulat|sec |cftc|legislation|lawmakers|policy/.test(s)) return "Regulation";
  if (/market|price|etf|trading|exchange|investor/.test(s)) return "Markets";
  if (/web3|blockchain|smart contract|protocol/.test(s)) return "Web3";
  return "News";
}

export async function getArticles(): Promise<Article[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return sampleArticles;

  try {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(url, key);

    // Select only columns in the original articles schema. Optional presentation
    // columns are derived in code so the site works before database migrations.
    const { data, error } = await supabase
      .from("articles")
      .select("id,source_id,title,description,canonical_url,author,published_at")
      .not("canonical_url", "is", null)
      .order("published_at", { ascending: false, nullsFirst: false })
      .limit(100);

    if (error) throw error;
    if (!data?.length) return sampleArticles;

    const sourceIds = [
      ...new Set(
        data
          .map((row: ArticleRow) => row.source_id)
          .filter((sourceId): sourceId is string => Boolean(sourceId))
      )
    ];
    const sourceMap = new Map<string, { name: string; slug: string }>();
    if (sourceIds.length) {
      const { data: sources, error: sourceError } = await supabase
        .from("sources").select("id,name,slug").in("id", sourceIds);
      if (!sourceError) {
        for (const source of (sources || []) as SourceRow[]) {
          sourceMap.set(source.id, { name: source.name, slug: source.slug || slugify(source.name) });
        }
      }
    }

    return data.map((row: ArticleRow) => {
      const title = row.title || "Untitled news item";
      const description = row.description || "";
      const source = row.source_id ? sourceMap.get(row.source_id) : undefined;
      const slug = slugify(title) + "-" + String(row.id).slice(0, 8);
      return {
        id: String(row.id),
        title,
        description,
        summary: description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
        canonical_url: row.canonical_url,
        published_at: row.published_at || new Date().toISOString(),
        image_url: null,
        category: inferCategory(`${title} ${description}`),
        slug,
        source_name: source?.name || "News source",
        source_slug: source?.slug || "news-source"
      };
    });
  } catch (error) {
    console.error("Supabase news query failed; using sample content.", error);
    return sampleArticles;
  }
}

export function formatTime(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(date);
}
