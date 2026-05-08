"use client";

import { Button, Heading } from "@/components/ui";
import { ChevronRight } from "lucide-react";

type Article = {
  id: string;
  title: string;
  excerpt: string;
  href?: string;
};

type Props = {
  eyebrow?: string;
  title?: string;
  blurb?: string;
  ctaLabel?: string;
  ctaHref?: string;
  items?: Article[];
};

export default function InvestorKnowledge({
  eyebrow = "",
  title = "Master Private Market Investing",
  blurb = "Build a strong foundation in private market investing. Learn how to evaluate opportunities, manage risks, and make informed decisions with confidence.",
  ctaLabel = "Visit our knowledge centre",
  ctaHref = "http://localhost:3000/knowledge-center",
  items = [
    {
      id: "a1",
      title: "Private Market Investing Basics",
      excerpt:
        "Understand how private equity works, how shares are valued, and what makes private markets different from public stock exchanges.",
    },
    {
      id: "a2",
      title: "How to Evaluate Startups",
      excerpt:
        "Learn how to analyze business models, growth potential, and risks before investing in early-stage or pre-IPO companies.",
    },
    {
      id: "a3",
      title: "Managing Risk in Private Investments",
      excerpt:
        "Discover strategies to diversify your portfolio, reduce exposure, and make smarter long-term investment decisions.",
    },
    {
      id: "a4",
      title: "Understanding Liquidity & Exit Options",
      excerpt:
        "Explore how and when you can exit private investments through secondary markets, buybacks, or IPO events.",
    },
  ],
}: Props) {
  return (
    <section className="bg-themeTealWhite">
      <div className="appContainer py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-3 md:items-center">
          
          {/* Left copy */}
          <div className="md:pr-8">
            {eyebrow && (
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-themeTealLight">
                {eyebrow}
              </p>
            )}

            <Heading as="h3" className="mb-3 text-themeTeal">
              {title}
            </Heading>

            <p className="mb-5 text-themeTealLight">
              {blurb}
            </p>

            <Button
              text={ctaLabel}
              color="skyblue"
              variant="link"
              size="nospace"
              href={ctaHref}
              icon={ChevronRight}
            />
          </div>

          {/* Right cards */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {items.map((it) => (
                <article
                  key={it.id}
                  className="rounded-md bg-white p-5"
                >
                  <h4 className="mb-2 text-xl font-semibold text-themeTeal">
                    {it.title}
                  </h4>

                  <p className="text-sm text-themeTealLight">
                    {it.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}