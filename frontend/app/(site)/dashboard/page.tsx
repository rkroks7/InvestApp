"use client";

import { useEffect, useState } from "react";
import { Clipboard, TrendingUp, Download } from "lucide-react";
import { PortfolioTable } from "@/components/dashboard";
import UpdatesListing, { type UpdateItem } from "@/components/dashboard/updatesListing";
import { Button, Heading } from "@/components/ui";

/* ---------- shared shell ---------- */
const cardCls = "rounded bg-white p-4 sm:p-6";

function CardHeader({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <p className="text-[15px] font-semibold text-themeTeal">{title}</p>
      {right}
    </div>
  );
}

/* ---------- Overview Card ---------- */
function OverviewCard({
  totalInvestment,
  totalCurrent,
  pnl,
  pnlPercent,
}: {
  totalInvestment: number;
  totalCurrent: number;
  pnl: number;
  pnlPercent: number;
}) {
  const isProfit = pnl >= 0;

  return (
    <div className={cardCls}>
      <CardHeader title="Portfolio Overview" right={<Clipboard className="h-5 w-5 text-themeTeal/80" />} />

      {/* Current Value */}
      <div className="text-3xl font-semibold text-themeTeal">
        ₹ {totalCurrent.toLocaleString()}
      </div>

      {/* Profit / Loss */}
      <div
        className={`mt-2 text-sm font-semibold ${
          isProfit ? "text-green-600" : "text-red-500"
        }`}
      >
        {isProfit ? "↗" : "↘"} ₹ {Math.abs(pnl).toLocaleString()} ({pnlPercent.toFixed(2)}%)
      </div>

      {/* Investment */}
      <div className="mt-3 text-sm text-themeTealLighter">
        Invested: ₹ {totalInvestment.toLocaleString()}
      </div>
    </div>
  );
}

/* ---------- Other Cards ---------- */
function RiskCard() {
  return (
    <div className={cardCls}>
      <CardHeader title="Portfolio Risk" right={<span className="h-2.5 w-2.5 rounded-full bg-amber-500" />} />
      <div className="text-3xl font-semibold text-themeTeal">Auto</div>
      <div className="mt-2 text-sm text-themeTealLighter">Based on holdings</div>
    </div>
  );
}

function RecoCard() {
  return (
    <div className={cardCls}>
      <CardHeader title="Smart Recommendations" right={<TrendingUp className="h-5 w-5 text-themeTeal/80" />} />
      <div className="text-md font-semibold text-themeTeal">Diversify portfolio</div>
      <p className="mt-2 text-xs text-themeTealLighter">Add more sectors to reduce risk</p>
    </div>
  );
}

function OpportunityCard() {
  return (
    <div className={cardCls}>
      <CardHeader title="Opportunity Alert" right={<span className="h-3 w-3 rounded-full bg-emerald-600" />} />
      <div className="text-md font-semibold text-themeTeal">Market opportunities</div>
      <p className="mt-2 text-xs text-themeTealLighter">Watch trending stocks</p>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */
export default function DashboardPage() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("portfolio");

    if (stored) {
      setRows(JSON.parse(stored));
    } else {
      fetch("http://localhost:8888/api/admin/stocks", {
        headers: {
          token: localStorage.getItem("auth_token") || "",
        },
      })
        .then((res) => res.json())
        .then((data) => {
          const stocks = data.data.stocks;

          const shuffled = [...stocks].sort(() => 0.5 - Math.random());
          const selected = shuffled.slice(0, Math.floor(Math.random() * 6) + 10);

          const generated = selected.map((stock: any, index: number) => {
            const qty = Math.floor(Math.random() * 20) + 1;
            const value = stock.price * qty;

            return {
              id: `r${index}`,
              company: stock.company_name,
              sector: "Private Market",
              shares: qty,
              price: `₹${stock.price}`,
              value: `₹${value.toLocaleString()}`,
              change:
                stock.price_change > 0
                  ? `▲ ${stock.price_change}`
                  : `▼ ${Math.abs(stock.price_change)}`,
              risk: stock.price_change > 0 ? "Low" : "High",
              action: stock.price_change > 0 ? "Buy" : "Sell",
            };
          });

          localStorage.setItem("portfolio", JSON.stringify(generated));
          setRows(generated);
        });
    }
  }, []);

  // ✅ CALCULATIONS (FIXED)
  const totalInvestment = rows.reduce((acc, item) => {
    const value = Number(item.value.replace(/[₹,]/g, ""));
    return acc + value;
  }, 0);

  const totalCurrent = rows.reduce((acc, item) => {
    const base = Number(item.value.replace(/[₹,]/g, ""));
    return acc + base;
  }, 0);

  const pnl = totalCurrent - totalInvestment;

  const pnlPercent =
    totalInvestment > 0 ? (pnl / totalInvestment) * 100 : 0;

  const updates: UpdateItem[] = [
    { id: "u1", title: "Market is trending upward", time: "2 hours ago", state: "live", href: "#" },
    { id: "u2", title: "New stocks added to portfolio", time: "6 hours ago", state: "live", href: "#" },
    { id: "u3", title: "Watchlist updated", time: "1 day ago", state: "muted", href: "#" },
  ];

  return (
    <section>
      {/* Header */}
      <div className="mb-4 flex flex-col gap-3 rounded bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
        <Heading as="h5" className="font-semibold">
          Portfolio Dashboard
        </Heading>
        <Button
          text="Download Snapshot"
          color="themeTeal"
          variant="outline"
          size="sm"
          href="/"
          icon={Download}
          iconPosition="left"
        />
      </div>

      {/* Cards */}
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          totalInvestment={totalInvestment}
          totalCurrent={totalCurrent}
          pnl={pnl}
          pnlPercent={pnlPercent}
        />
        <RiskCard />
        <RecoCard />
        <OpportunityCard />
      </div>

      {/* Holdings */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="min-w-0 rounded bg-white p-4">
          <Heading as="h5" className="text-themeTeal mb-4">
            Holdings
          </Heading>

          <div className="overflow-x-auto">
            <PortfolioTable rows={rows} />
          </div>
        </section>

        <aside className="space-y-4 lg:sticky lg:top-4">
          <UpdatesListing items={updates} heading="Recent Activities" className="p-2" />
        </aside>
      </div>
    </section>
  );
}