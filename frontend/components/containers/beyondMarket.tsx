"use client";

import { Heading } from "@/components/ui";
import { Clock } from "lucide-react";
import { HighDemandStocks, LowDemandStocks, NotableActivity, PrivateMarketNews } from "../subcomponents";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  company_name: string;
  logo: string;
  price: number;
  price_change: number;
};

type Stock = {
  id: string;
  name: string;
  logo: string;
  changeINR: string;
  changePct: string;
  price: string;
  valuation: string;
  rawChange: number;
};

export function BeyondMarket() {

  const [highDemand, setHighDemand] = useState<Stock[]>([]);
  const [lowDemand, setLowDemand] = useState<Stock[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");

    fetch("http://localhost:8888/api/admin/stocks", {
      headers: {
        token: token || "",
      },
    })
      .then(res => res.json())
      .then((data) => {
        const allStocks: Stock[] = (data.data?.stocks || data.data || []).map((p: Product) => ({
          id: String(p.id),
          name: p.company_name,
          logo: p.logo,
          changeINR: String(p.price_change),
          changePct: ((p.price_change / p.price) * 100).toFixed(2),
          price: `₹${p.price}`,
          valuation: "—",
          rawChange: p.price_change,
        }));

        const high = allStocks
          .filter(s => s.rawChange > 0)
          .sort((a, b) => b.rawChange - a.rawChange)
          .slice(0, 10);

        const low = allStocks
          .filter(s => s.rawChange < 0)
          .sort((a, b) => a.rawChange - b.rawChange)
          .slice(0, 10);

        setHighDemand(high);
        setLowDemand(low);
      })
      .catch(err => console.error(err));

  }, []); // ✅ THIS WAS MISSING

  return (
    <section>
      <div className="appContainer py-16 md:py-20 flex flex-col gap-6 text-center">

        {/* Header */}
        <div className="max-w-3xl mx-auto">
          <Heading as="h2" className="mb-3">
            Discover the Market Beyond the Market
          </Heading>
          <p className="text-themeTealLight">
            Explore a dynamic range of top-performing unlisted stocks—from
            high-growth startups to established private giants. These are the
            companies shaping the future—now just a click away.
          </p>
        </div>

        {/* Status bar */}
        <div className="flex flex-col md:flex-row items-center justify-between text-base text-themeTealLight gap-4">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-themeTeal">
              What’s Going on Today
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 text-green-800 px-2 py-0.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-green-800" />
              Live
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-red-100 text-red-800 px-2 py-0.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-red-800" />
              Offline
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-themeTealLighter">
            <Clock className="w-4 h-4" />
            <span>Last updated: 2 minutes ago</span>
          </div>
        </div>

        {/* 🔥 REAL DATA */}
        <HighDemandStocks items={highDemand} autoplayMs={8000} />
        <LowDemandStocks items={lowDemand} autoplayMs={8000} />

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <PrivateMarketNews />
          </div>
          <div>
            <NotableActivity />
          </div>
        </div>

      </div>
    </section>
  );
}