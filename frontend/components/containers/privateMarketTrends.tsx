"use client";

import Image from "next/image";
import { Heading } from "@/components/ui";

type SideItem = {
  title: string;
  desc: string;
  thumbSrc: string;
  thumbAlt?: string;
};

type Props = {
  heading?: string;
  feature?: {
    overlayText: string;
    imageSrc: string;
    imageAlt?: string;
    title: string;
    desc: string;
  };
  rightItems?: SideItem[];
};

export default function PrivateMarketTrends({
  heading = "Dive deeper into private market trends",

  feature = {
    overlayText: "Tech IPO Calendar 2025",
    imageSrc: "/images/news1.webp",
    title: "Upcoming Tech IPO Landscape",
    desc:
      "Track the most anticipated tech IPOs, expected valuations, and market sentiment shaping upcoming listings in the private market ecosystem.",
  },

  rightItems = [
    {
      title: "Private Market Activity Insights",
      desc:
        "Stay updated with recent transactions, valuation shifts, and investor activity across leading private companies.",
      thumbSrc: "/images/news2.webp",
    },
    {
      title: "Investor Education & Strategies",
      desc:
        "Understand how experienced investors approach private markets, manage risk, and identify long-term opportunities.",
      thumbSrc: "/images/news3.webp",
    },
    {
      title: "Sector-Wise Deep Analysis",
      desc:
        "Explore detailed insights across sectors like fintech, SaaS, and AI to identify emerging trends and growth drivers.",
      thumbSrc: "/images/news1.webp",
    },
  ],
}: Props) {
  return (
    <section>
      <div className="appContainer py-12 md:py-16">
        
        {/* Heading */}
        <div className="mb-8 text-center">
          <Heading as="h2" className="text-themeTeal">
            {heading}
          </Heading>
        </div>

        {/* Layout */}
        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Left Feature */}
          <div>
            <div className="relative w-full overflow-hidden rounded-md">
              <div className="relative w-full h-60 sm:h-48 lg:h-60">
                <Image
                  src={feature.imageSrc}
                  alt={feature.imageAlt ?? feature.overlayText}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>

            <div className="mt-4">
              <h3 className="mb-1 text-lg font-semibold text-themeTeal">
                {feature.title}
              </h3>

              <p className="text-themeTealLight">
                {feature.desc}
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col divide-y divide-slate-200">
            {rightItems.map((it, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-4 py-4"
              >
                <div className="min-w-0">
                  <h4 className="mb-1 text-base font-semibold text-themeTeal">
                    {it.title}
                  </h4>

                  <p className="text-sm text-themeTealLight">
                    {it.desc}
                  </p>
                </div>

                <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded sm:block">
                  <Image
                    src={it.thumbSrc}
                    alt={it.thumbAlt ?? it.title}
                    fill
                    className="object-cover"
                    sizes="144px"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}