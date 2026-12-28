import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import QuickCategoryShortcuts from "@/components/home/QuickCategoryShortcuts";
import FeaturedToolsSection from "@/components/home/FeaturedToolsSection";
import ExploreNovaSection from "@/components/home/ExploreNovaSection";
import AllToolsSection from "@/components/AllToolsSection";
import ToolsSection from "@/components/home/ToolsSection";
import CategoryDirectorySection from "@/components/home/CategoryDirectorySection";
import HomeGuidesSection from "@/components/home/HomeGuidesSection";
import SeoFaqSection from "@/components/home/SeoFaqSection";
import AboutSection from "@/components/home/AboutSection";
import CompanySection from "@/components/home/CompanySection";
import SiteFooter from "@/components/SiteFooter";
import AffiliateRecommendations from "@/components/affiliate/AffiliateRecommendations";

export const metadata: Metadata = {
  title: "Nova Tools - Free Online PDF, Image, Developer & Everyday Utilities",
  description:
    "Explore 251 fast, client-side online tools for PDF compression, image resizing to exact KB, Tamil font conversion, GST/CGPA calculators, and developer utilities. Private, free, and no signup.",
  alternates: {
    canonical: "https://novatool.in",
  },
  openGraph: {
    title: "Nova Tools - Free Online PDF, Image, Developer & Everyday Utilities",
    description:
      "251 fast, private browser tools for PDF editing, image compression, developer utilities, financial calculations, and Tamil text formatting.",
    url: "https://novatool.in",
    siteName: "Nova Tools",
    locale: "en_IN",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#09090b] text-zinc-100">
      {/* 1. Hero Section with Live Search & High-Search Quick-Launch Grid */}
      <HeroSection />

      {/* 2. Quick Category Shortcuts (High-Level Orientation) */}
      <QuickCategoryShortcuts />

      {/* 3. Featured Tools by Category (Curated Representative Workflows) */}
      <FeaturedToolsSection />

      {/* 4. Why Choose Nova Tools (In-Browser Architecture, Privacy & Speed) */}
      <ExploreNovaSection />

      {/* 5. Complete 251-Tool Directory (High-Demand Tools First) */}
      <AllToolsSection />

      {/* 6. Interactive Spotlight (Secondary Popular Tools Quick Launcher) */}
      <ToolsSection />

      {/* 7. Active Category Directory */}
      <CategoryDirectorySection />

      {/* 8. Technical Guides & Editorial Tutorials */}
      <HomeGuidesSection />

      {/* 9. FAQ Accordion & Google Rich Snippets Schema */}
      <SeoFaqSection />

      {/* 10. About & Founder Trust Section */}
      <AboutSection />
      <CompanySection />

      {/* 11. Approved Partner Recommendation (UPDF with Full Disclosure) */}
      <AffiliateRecommendations />

      {/* 12. Site Footer */}
      <SiteFooter />
    </div>
  );
}