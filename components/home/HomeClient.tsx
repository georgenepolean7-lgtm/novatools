import HeroSection from "./HeroSection";
import ToolsSection from "./ToolsSection";
import AllToolsSection from "@/components/AllToolsSection";
import SeoFaqSection from "./SeoFaqSection";
import AboutSection from "./AboutSection";
import CompanySection from "./CompanySection";
import SiteFooter from "@/components/SiteFooter";
import AffiliateRecommendations from "@/components/affiliate/AffiliateRecommendations";

export default function HomeClient() {
  return (
    <div className="flex flex-col min-h-screen bg-[#09090b] text-zinc-100">
      {/* 1. Hero Section with Live Search & High-Search Quick-Launch Grid */}
      <HeroSection />

      {/* 2. Featured / Popular Tools Section */}
      <ToolsSection />

      {/* 3. Complete All Tools Directory with 30-Tool Pagination */}
      <AllToolsSection />

      {/* 4. SEO Content, Crawlable Category Tree & FAQ Schema */}
      <SeoFaqSection />

      {/* 5. About & Company Highlights */}
      <AboutSection />
      <CompanySection />
      <AffiliateRecommendations />

      {/* 6. Site Footer */}
      <SiteFooter />
    </div>
  );
}