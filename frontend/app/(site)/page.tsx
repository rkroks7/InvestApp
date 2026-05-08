import { BeyondMarket, FeaturesSection, HeroSection, InvestappPrice, InvestorKnowledge, MarketInsight, NewsletterCTA, PrivateMarketTrends, MarketPortfolio } from "@/components/containers"

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <InvestappPrice />
      <BeyondMarket />
      <MarketPortfolio />
      <MarketInsight />
      <InvestorKnowledge />
      <PrivateMarketTrends />
      <NewsletterCTA />
    </>
  );
}
