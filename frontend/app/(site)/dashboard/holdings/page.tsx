"use client";

import { useEffect, useState } from "react";
import { Heading } from "@/components/ui";

/* ---------- types ---------- */
type Holding = {
  id: string;
  company: string;
  shares: number;
  price: string;
  value: string;
  change: string;
};

/* ---------- helper ---------- */
const parseValue = (val: string) =>
  Number(val.replace(/[₹,]/g, ""));

export default function Holdings() {
  const [holdings, setHoldings] = useState<Holding[]>([]);

  /* ---------- load data ---------- */
  useEffect(() => {
    const stored = localStorage.getItem("portfolio");
    if (stored) {
      setHoldings(JSON.parse(stored));
    }
  }, []);

  /* ---------- totals ---------- */
  const totalValue = holdings.reduce(
    (acc, item) => acc + parseValue(item.value),
    0
  );

  const totalShares = holdings.reduce(
    (acc, item) => acc + item.shares,
    0
  );

  /* ---------- UI ---------- */
  return (
    <section className="p-6 space-y-6">

      {/* HEADER */}
      <Heading as="h3" className="text-themeTeal">
        My Holdings
      </Heading>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        <div className="bg-white p-4 rounded">
          <p className="text-sm text-themeTealLighter">Total Value</p>
          <p className="text-xl font-semibold text-themeTeal">
            ₹ {totalValue.toLocaleString()}
          </p>
        </div>

        <div className="bg-white p-4 rounded">
          <p className="text-sm text-themeTealLighter">Total Shares</p>
          <p className="text-xl font-semibold text-themeTeal">
            {totalShares}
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
              <th>Avg Price</th>
              <th>Total Value</th>
              <th>Change</th>
            </tr>
          </thead>

          <tbody>
            {holdings.map((item) => {
              const isProfit = item.change.includes("▲");

              return (
                <tr key={item.id} className="border-b text-sm text-themeTeal">

                  <td className="py-2 font-medium text-themeTeal">
                    {item.company}
                  </td>

                  <td>{item.shares}</td>

                  <td>{item.price}</td>

                  <td>{item.value}</td>

                  <td
                    className={
                      isProfit ? "text-green-600" : "text-red-500"
                    }
                  >
                    {item.change}
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* EMPTY STATE */}
      {holdings.length === 0 && (
        <div className="text-center text-themeTealLighter">
          No holdings found
        </div>
      )}

    </section>
  );
}