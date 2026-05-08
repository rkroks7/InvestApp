"use client";

import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

type NewsItem = {
  id: string;
  initials: string;
  title: string;
  timeAgo: string;
};

function getTimeAgo(dateString: string) {
  const now = new Date();
  const past = new Date(dateString);

  const diff = Math.floor((now.getTime() - past.getTime()) / 1000);

  const minutes = Math.floor(diff / 60);
  const hours = Math.floor(diff / 3600);
  const days = Math.floor(diff / 86400);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hr ago`;
  return `${days} day ago`;
}

export default function PrivateMarketNews() {
  const [items, setItems] = useState<NewsItem[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch("http://localhost:8888/api/news/market-news");
        const data = await res.json();

        if (data.success) {
          const mapped = data.articles.map((a: any, i: number) => ({
            id: i.toString(),
            initials:
              a.source?.name
                ?.split(" ")
                .map((w: string) => w[0])
                .join("")
                .slice(0, 2)
                .toUpperCase() || "NW",
            title: a.title,
            timeAgo: getTimeAgo(a.publishedAt),
          }));

          setItems(mapped);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchNews();
  }, []);

  return (
    <section className="rounded-xl border border-themeTealLighter bg-white p-5 shadow-sm">

      {/* HEADER */}
      <div className="mb-4 flex items-center gap-2 text-themeTeal">
        <Zap className="h-4 w-4" />
        <h3 className="text-base font-semibold">Private Market News</h3>
      </div>

      {/* LIST */}
      <ul className="flex flex-col max-h-[320px] overflow-y-auto">

        {items.map((n, index) => (
          <li
            key={n.id}
            className={`flex items-start gap-3 py-3 transition duration-300 hover:bg-themeTealWhite px-2 rounded ${
              index !== items.length - 1 ? "border-b border-themeTealLighter" : ""
            }`}
          >
            {/* AVATAR */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-themeTeal text-white text-sm font-semibold">
              {n.initials}
            </div>

            {/* CONTENT */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-themeTeal leading-snug">
                {n.title}
              </p>

              <p className="mt-1 text-xs text-themeTealLighter">
                {n.timeAgo}
              </p>
            </div>
          </li>
        ))}

      </ul>

      {/* EMPTY STATE */}
      {items.length === 0 && (
        <p className="text-center text-sm text-themeTealLighter mt-4">
          No news available
        </p>
      )}

    </section>
  );
}