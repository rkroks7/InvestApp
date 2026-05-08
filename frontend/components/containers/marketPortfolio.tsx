"use client";

import { useEffect, useState } from "react";
import { Heading } from "../ui";
import PlatformFeatures, { type Feature } from "../subcomponents/platformFeatures";
import { Clipboard, TrendingUp } from "lucide-react";
import { PortfolioTable } from "../dashboard";

/* ---------- shared shell ---------- */
const cardCls = "rounded bg-white p-5 sm:p-6";

function CardHeader({
  title,
  right,
}: {
  title: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <p className="text-[15px] font-semibold text-themeTeal">{title}</p>
      {right}
    </div>
  );
}

/* ---------- Risk Ring ---------- */
function RiskRing({ pct }: { pct: number }) {
  const size = 72;
  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);

  return (
    <div className="relative h-[72px] w-[72px]">
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#EFF6FB" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#F2B705"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          fill="none"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-base font-semibold text-[#F2B705]">{pct}%</span>
      </div>
    </div>
  );
}

/* ---------- Cards ---------- */
function OverviewCard() {
  return (
    <div className={cardCls}>
      <CardHeader title="Portfolio Overview" right={<Clipboard className="h-5 w-5 text-themeTeal/80" />} />
      <div className="text-3xl font-semibold text-themeTeal">₹28.5L</div>
      <div className="mt-3 text-sm font-semibold text-emerald-600">↗ +₹4.3L (17.5%)</div>
      <div className="mt-2 text-sm text-themeTealLighter">Last updated: Aug 10, 02:30 pm</div>
    </div>
  );
}

function RiskCard() {
  const pct = 68;
  return (
    <div className={cardCls}>
      <CardHeader title="Portfolio Risk" right={<span className="h-2.5 w-2.5 rounded-full bg-amber-500" />} />
      <div className="flex items-center justify-between">
        <div>
          <div className="text-3xl font-semibold text-themeTeal">6.8</div>
          <div className="mt-1 text-sm text-slate-500">Risk Score</div>
          <div className="mt-3 text-sm font-semibold text-amber-500">Moderate Risk</div>
        </div>
        <RiskRing pct={pct} />
      </div>
    </div>
  );
}

function RecoCard() {
  return (
    <div className={cardCls}>
      <CardHeader title="Smart Recommendations" right={<TrendingUp className="h-5 w-5 text-themeTeal/80" />} />
      <div className="text-md font-semibold text-themeTeal">Diversify into SaaS</div>
      <p className="mt-2 text-xs text-themeTealLighter">
        Add B2B SaaS companies to reduce sector concentration risk
      </p>
      <div className="mt-3 text-sm font-semibold text-themeSkyBlue">Potential ROI: +12%</div>
    </div>
  );
}

function OpportunityCard() {
  return (
    <div className={cardCls}>
      <CardHeader title="Opportunity Alert" right={<span className="h-3 w-3 rounded-full bg-emerald-600" />} />
      <div className="text-md font-semibold text-themeTeal">Liquidity Window</div>
      <p className="mt-2 text-xs text-themeTealLighter">
        Secondary market opportunity available
      </p>
      <div className="mt-3 text-sm font-semibold text-emerald-700">Est. Premium: 15–20%</div>
    </div>
  );
}

/* ---------- MAIN ---------- */
export default function MarketPortfolio() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const token = localStorage.getItem("auth_token");

        const res = await fetch("http://localhost:8888/api/admin/stocks", {
          headers: { token: token || "" },
        });

        const data = await res.json();

        if (data.success) {
          // 🔀 shuffle
          const shuffled = [...data.data.stocks].sort(() => 0.5 - Math.random());

          // ✂️ take 12
          const selected = shuffled.slice(0, 12);

          // 📊 sort by gainers
          const sorted = selected.sort(
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (a: any, b: any) => b.price_change - a.price_change
          );
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mapped = sorted.map((stock: any, index: number) => {
            const shares = Math.floor(Math.random() * 200) + 10;
            const value = shares * stock.price;

            return {
              id: stock.id || index.toString(),
              company: stock.company_name,
              sector: "Private",
              shares,
              price: `₹${stock.price}`,
              value: `₹${value.toLocaleString()}`,
              change:
                stock.price_change > 0
                  ? `▲ ${stock.price_change}%`
                  : `▼ ${Math.abs(stock.price_change)}%`,
              risk: stock.price_change > 0 ? "Low" : "High",
              action: stock.price_change > 0 ? "Buy" : "Sell",
            };
          });

          setRows(mapped);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchCompanies();
  }, []);

  const features: Feature[] = [
    {
      id: "f1",
      title: "Deeper Insights",
      description:
        "Track private company stock value based on real market activity.",
    },
    {
      id: "f2",
      title: "Market Notifications",
      description:
        "Get alerts for price movements in selected companies.",
    },
    {
      id: "f3",
      title: "Automated Reporting",
      description:
        "Monthly digest with price trends and activity.",
    },
  ];

  return (
    <section className="bg-themeTeal">
      <div className="appContainer py-12">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <Heading as="h2" className="mb-3 text-themeTealWhite">
            Monitor your Private Market Portfolio
          </Heading>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
          <PlatformFeatures items={features} />

          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <OverviewCard />
              <RiskCard />
              <RecoCard />
              <OpportunityCard />
            </div>

            <div className="rounded-md bg-themeTealWhite p-4">
              <PortfolioTable rows={rows} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}