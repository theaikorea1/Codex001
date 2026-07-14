import Parser from "rss-parser";

export type NewsItem = {
  title: string;
  link: string;
  source: string;
  publishedAt: string | null;
};

export type NewsCategory = {
  id: string;
  label: string;
  description: string;
  items: NewsItem[];
};

type FeedDefinition = {
  id: string;
  label: string;
  description: string;
  query: string;
  hl: string;
  gl: string;
  ceid: string;
};

const FEEDS: FeedDefinition[] = [
  {
    id: "global",
    label: "글로벌 화장품 산업",
    description: "전 세계 화장품·뷰티 산업 전반의 주요 뉴스",
    query: "cosmetics industry OR beauty industry",
    hl: "en-US",
    gl: "US",
    ceid: "US:en",
  },
  {
    id: "us",
    label: "북미 시장",
    description: "미국·캐나다 화장품 및 뷰티 시장 동향",
    query: "cosmetics market OR beauty brand",
    hl: "en-US",
    gl: "US",
    ceid: "US:en",
  },
  {
    id: "europe",
    label: "유럽 시장",
    description: "유럽 화장품·뷰티 시장 및 규제 뉴스",
    query: "cosmetics market Europe OR beauty industry Europe",
    hl: "en-GB",
    gl: "GB",
    ceid: "GB:en",
  },
  {
    id: "japan",
    label: "일본 시장",
    description: "일본 화장품 시장 및 K-beauty 진출 소식",
    query: "Japan cosmetics market OR Japan beauty industry",
    hl: "en-US",
    gl: "US",
    ceid: "US:en",
  },
  {
    id: "china",
    label: "중국 시장",
    description: "중국 화장품 시장 및 뷰티 소비 트렌드",
    query: "China cosmetics market OR China beauty industry",
    hl: "en-US",
    gl: "US",
    ceid: "US:en",
  },
  {
    id: "sea",
    label: "동남아시아 시장",
    description: "동남아시아 화장품·뷰티 시장 성장 소식",
    query: "Southeast Asia cosmetics market OR Southeast Asia beauty industry",
    hl: "en-US",
    gl: "US",
    ceid: "US:en",
  },
];

const ITEMS_PER_CATEGORY = 10;

function buildFeedUrl(feed: FeedDefinition): string {
  const params = new URLSearchParams({
    q: feed.query,
    hl: feed.hl,
    gl: feed.gl,
    ceid: feed.ceid,
  });
  return `https://news.google.com/rss/search?${params.toString()}`;
}

function extractSource(title: string, fallback?: string): { title: string; source: string } {
  const separatorIndex = title.lastIndexOf(" - ");
  if (separatorIndex !== -1) {
    return {
      title: title.slice(0, separatorIndex).trim(),
      source: title.slice(separatorIndex + 3).trim(),
    };
  }
  return { title, source: fallback ?? "Unknown" };
}

const parser = new Parser();

async function fetchCategory(feed: FeedDefinition): Promise<NewsCategory> {
  const url = buildFeedUrl(feed);
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; CosmeticsNewsBot/1.0)",
      },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch feed ${feed.id}: ${res.status}`);
    }
    const xml = await res.text();
    const parsed = await parser.parseString(xml);

    const items: NewsItem[] = (parsed.items ?? [])
      .slice(0, ITEMS_PER_CATEGORY)
      .map((item) => {
        const rawTitle = item.title ?? "";
        const { title, source } = extractSource(rawTitle, item.creator);
        return {
          title,
          source,
          link: item.link ?? "#",
          publishedAt: item.pubDate ?? item.isoDate ?? null,
        };
      });

    return {
      id: feed.id,
      label: feed.label,
      description: feed.description,
      items,
    };
  } catch (error) {
    console.error(`Error loading feed ${feed.id}:`, error);
    return {
      id: feed.id,
      label: feed.label,
      description: feed.description,
      items: [],
    };
  }
}

export async function getAllNews(): Promise<NewsCategory[]> {
  return Promise.all(FEEDS.map(fetchCategory));
}
