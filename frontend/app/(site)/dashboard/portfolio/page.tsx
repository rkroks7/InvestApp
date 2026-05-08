"use client";

import { useEffect, useState } from "react";
import { Heading } from "@/components/ui";

/* ---------- types ---------- */
type PortfolioItem = {
  id: string;
  company: string;
  shares: number;
  price: string;
  value: string;
  change: string;
};

/* ---------- helpers ---------- */
const parseValue = (val: string) =>
  Number(val.replace(/[₹,]/g, ""));

export default function Portfolio() {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);

  /* ---------- load data ---------- */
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

  const totalCurrent = portfolio.reduce(
    (acc, item) => acc + parseValue(item.value),
    0
  );

  const pnl = totalCurrent - totalInvestment;

  const pnlPercent =
    totalInvestment > 0 ? (pnl / totalInvestment) * 100 : 0;

  const isProfit = pnl >= 0;

  /* ---------- UI ---------- */
  return (
    <section className="p-6 space-y-6">

      {/* HEADER */}
      <Heading as="h3" className="text-themeTeal">
        My Portfolio
      </Heading>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-4 rounded">
          <p className="text-sm text-themeTealLighter">Total Investment</p>
          <p className="text-xl font-semibold text-themeTeal">
            ₹ {totalInvestment.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-4 rounded">
          <p className="text-sm text-themeTealLighter">Current Value</p>
          <p className="text-xl font-semibold text-themeTeal">
            ₹ {totalCurrent.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-4 rounded">
          <p className="text-sm text-themeTealLighter">P&L</p>
          <p
            className={`text-xl font-semibold ${
              isProfit ? "text-green-600" : "text-red-500"
            }`}
          >
            {isProfit ? "+" : "-"}₹ {Math.abs(pnl).toLocaleString()} (
            {pnlPercent.toFixed(2)}%)
          </p>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded p-4 overflow-x-auto">
        <table className="w-full text-left">

          <thead>
            <tr className="text-sm text-themeTealLighter border-b">
              <th className="py-2">Company</th>
              <th>Shares</th>
              <th>Price</th>
              <th>Value</th>
              <th>Change</th>
            </tr>
          </thead>

          <tbody>
            {portfolio.map((item) => (
              <tr key={item.id} className="border-b text-sm text-themeTeal">

                <td className="py-2 font-medium">
                  {item.company}
                </td>

                <td>{item.shares}</td>

                <td>{item.price}</td>

                <td>{item.value}</td>

                <td
                  className={
                    item.change.includes("▲")
                      ? "text-green-600"
                      : "text-red-500"
                  }
                >
                  {item.change}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>

      {/* EMPTY STATE */}
      {portfolio.length === 0 && (
        <div className="text-center text-themeTealLighter">
          No portfolio data found
        </div>
      )}
    </section>
  );
}