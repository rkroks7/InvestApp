"use client";

import { useEffect, useState } from "react";
import { Heading } from "@/components/ui";

/* ---------- types ---------- */
type PortfolioItem = {
  id: string;
  company: string;
  sector: string;
  shares: number;
  price: string;
  value: string;
  change: string;
};

/* ---------- helpers ---------- */
const parseValue = (val: string) =>
  Number(val.replace(/[₹,]/g, ""));

export default function Analytics() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio");
    if (stored) {
      setPortfolio(JSON.parse(stored));
    }
  }, []);

  /* ---------- calculations ---------- */
  const totalInvestment = portfolio.reduce(
    (acc, item) => acc + parseValue(item.value),
    0
  );

  /* ---------- sector distribution ---------- */
  const sectorMap: Record<string, number> = {};

  portfolio.forEach((item) => {
    const val = parseValue(item.value);
    sectorMap[item.sector] = (sectorMap[item.sector] || 0) + val;
  });

  const sectors = Object.entries(sectorMap);

  /* ---------- top gainer / loser ---------- */
  const sorted = [...portfolio].sort((a, b) =>
    a.change.includes("▲") ? -1 : 1
  );

  const topGainer = sorted.find((item) => item.change.includes("▲"));
  const topLoser = sorted.find((item) => item.change.includes("▼"));

  /* ---------- UI ---------- */
  return (
    <section className="p-6 space-y-6">

      {/* HEADER */}
      <Heading as="h3" className="text-themeTeal">
        Analytics
      </Heading>

      {/* TOTAL */}
      <div className="bg-white p-4 rounded">
        <p className="text-sm text-themeTealLighter">Total Portfolio Value</p>
        <p className="text-2xl font-semibold text-themeTeal">
          ₹ {totalInvestment.toLocaleString()}
        </p>
      </div>

      {/* SECTOR DISTRIBUTION */}
      <div className="bg-white p-4 rounded">
        <h4 className="font-semibold text-themeTeal mb-3">
          Sector Distribution
        </h4>

        {sectors.map(([sector, value]) => {
          const percent = ((value / totalInvestment) * 100).toFixed(1);

          return (
            <div key={sector} className="mb-3">
              <div className="flex justify-between text-sm text-themeTeal">
                <span>{sector}</span>
                <span>{percent}%</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded mt-1">
                <div
                  className="bg-themeTeal h-2 rounded"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* TOP PERFORMERS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="bg-white p-4 rounded">
          <h4 className="font-semibold text-themeTeal mb-2">
            Top Gainer
          </h4>
          {topGainer ? (
            <>
              <p className="font-medium text-themeTealLighter">{topGainer.company}</p>
              <p className="text-green-600">{topGainer.change}</p>
            </>
          ) : (
            <p className="text-themeTealLighter">No data</p>
          )}
        </div>

        <div className="bg-white p-4 rounded">
          <h4 className="font-semibold text-themeTeal mb-2">
            Top Loser
          </h4>
          {topLoser ? (
            <>
              <p className="font-medium text-themeTealLighter">{topLoser.company}</p>
              <p className="text-red-500">{topLoser.change}</p>
            </>
          ) : (
            <p className="text-themeTealLighter">No data</p>
          )}
        </div>

      </div>

      {/* INSIGHTS */}
      <div className="bg-white p-4 rounded">
        <h4 className="font-semibold text-themeTeal mb-2">
          Insights
        </h4>

        <ul className="text-sm text-themeTeal space-y-2">
          <li>• Your portfolio is diversified across {sectors.length} sectors</li>
          <li>• Consider reducing exposure to top-heavy sectors</li>
          <li>• Monitor high-risk stocks regularly</li>
        </ul>
      </div>

    </section>
  );
}