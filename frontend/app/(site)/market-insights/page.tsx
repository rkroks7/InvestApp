"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, CalendarDays } from "lucide-react";
import Breadcrumbs, { type Crumb } from "@/components/subcomponents/breadcrumbs";
import { Heading } from "@/components/ui";

/* =========================
   Types
   ========================= */
type InsightItem = {
  id: string;
  title: string;
  dateISO: string;
  summary?: string;
  href?: string;
  tag: string;
};

/* =========================
   Tag Logic
   ========================= */
function detectTag(title: string): string {
  const t = title.toLowerCase();

  if (t.includes("ipo")) return "IPO";
  if (t.includes("fund") || t.includes("investment")) return "Funding";
  if (t.includes("policy") || t.includes("rbi") || t.includes("rate")) return "Policy";
  if (t.includes("startup")) return "Startup";

  return "Market";
}

const TAGS = ["All", "Market", "IPO", "Funding", "Policy", "Startup"];

/* =========================
   Helpers
   ========================= */
const DATE_FMT = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(iso: string) {
  try {
    return DATE_FMT.format(new Date(`${iso}T00:00:00Z`));
  } catch {
    return iso;
  }
}

/* =========================
   UI Components
   ========================= */

function TagBadge({ tag }: { tag: string }) {
  const colorMap: Record<string, string> = {
    IPO: "bg-purple-100 text-purple-700",
    Funding: "bg-green-100 text-green-700",
    Policy: "bg-red-100 text-red-700",
    Startup: "bg-blue-100 text-blue-700",
    Market: "bg-gray-200 text-gray-700",
  };

  return (
    <span className={`text-xs px-2 py-1 rounded ${colorMap[tag]}`}>
      {tag}
    </span>
  );
}

function NewsCard({ item }: { item: InsightItem }) {
  return (
    <a href={item.href ?? "#"} target="_blank">
      <div className="bg-white p-4 rounded shadow-sm h-full hover:shadow-md transition">

        <div className="flex justify-between items-center mb-2">
          <TagBadge tag={item.tag} />
          <div className="text-xs text-themeTealLighter flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            <time suppressHydrationWarning>{formatDate(item.dateISO)}</time>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-themeTeal">
          {item.title}
        </h3>

        {item.summary && (
          <p className="text-xs text-themeTealLight mt-2 line-clamp-3">
            {item.summary}
          </p>
        )}
      </div>
    </a>
  );
}

/* =========================
   Page
   ========================= */

export default function MarketInsightsPage() {
  const [data, setData] = useState<InsightItem[]>([]);
  const [q, setQ] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  /* 🔥 FETCH NEWS */
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:8888/api/news/market-news");
        const json = await res.json();

        if (json.success) {
          const mapped = json.articles
            .slice(0, 20)
            .map((a: any, i: number) => ({
              id: i.toString(),
              title: a.title,
              dateISO: a.publishedAt?.split("T")[0] || "2025-01-01",
              href: a.url,
              summary: a.description || "",
              tag: detectTag(a.title),
            }));

          setData(mapped);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchNews();
  }, []);

  /* 🔍 FILTER */
  const filtered = useMemo(() => {
    return data.filter((item) => {
      const matchSearch = item.title
        .toLowerCase()
        .includes(q.toLowerCase());

      const matchTag =
        activeTag === "All" || item.tag === activeTag;

      return matchSearch && matchTag;
    });
  }, [data, q, activeTag]);

  const crumbs: Crumb[] = [
    { label: "Home", href: "/" },
    { label: "Market Insights" },
  ];

  return (
    <main className="min-h-screen">

      {/* Breadcrumb */}
      <div className="px-6 py-3 bg-themeTealWhite">
        <Breadcrumbs items={crumbs} />
      </div>

      <div className="appContainer py-10">

        {/* SEARCH */}
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-themeTealLight" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search news..."
            className="w-full pl-10 py-2 border rounded text-black"
          />
        </div>

        {/* TAG FILTER */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1 rounded text-sm border ${
                activeTag === tag
                  ? "bg-themeTeal text-white"
                  : "text-themeTeal border-themeTealLighter"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* GRID */}
        <Heading as="h4" className="mb-4">
          Market Insights
        </Heading>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-themeTealLight mt-6 text-center">
            No results found.
          </p>
        )}
      </div>
    </main>
  );
}