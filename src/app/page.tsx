import type { Metadata } from "next";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { HeroSection } from "@/components/marketing/hero-section";
import { WatiShowcaseSection } from "@/components/marketing/wati-showcase-section";
import { FeaturesSection } from "@/components/marketing/features-section";
import { UseCasesSection } from "@/components/marketing/use-cases-section";
import { WorkflowSection } from "@/components/marketing/workflow-section";
import { IntegrationsSection } from "@/components/marketing/integrations-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { ComparisonTable } from "@/components/marketing/comparison-table";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaBanner } from "@/components/marketing/cta-banner";
import { MarketingFooter } from "@/components/marketing/footer";

export const metadata: Metadata = {
  title: "DIGISOLVNET WaCRM — Official WhatsApp Business CRM & Sales Engine",
  description:
    "Scale customer conversations, multi-agent shared inbox, visual sales pipelines, no-code chatbot flows, and in-chat Razorpay UPI payments on official WhatsApp Cloud API.",
  openGraph: {
    title: "DIGISOLVNET WaCRM — Official WhatsApp Business CRM & Sales Engine",
    description:
      "Scale customer conversations, multi-agent shared inbox, visual sales pipelines, no-code chatbot flows, and in-chat Razorpay UPI payments on official WhatsApp Cloud API.",
    url: "https://crm.digisolvnet.com",
    siteName: "DIGISOLVNET WaCRM",
    type: "website",
  },
};

export default function MarketingHomePage() {
  return (
    <div
      className="light flex min-h-screen flex-col bg-white text-slate-900 antialiased selection:bg-[#00e676]/25 selection:text-emerald-900"
      style={
        {
          colorScheme: "light",
          "--background": "#ffffff",
          "--foreground": "#0f172a",
          "--card": "#ffffff",
          "--card-foreground": "#0f172a",
          "--popover": "#ffffff",
          "--popover-foreground": "#0f172a",
          "--muted": "#f0fdf4",
          "--muted-foreground": "#475569",
          "--border": "#d1fae5",
          "--primary": "#00d26a",
          "--primary-foreground": "#ffffff",
        } as React.CSSProperties
      }
    >
      <MarketingNavbar />
      <main className="flex-1">
        <HeroSection />
        <WatiShowcaseSection />
        <FeaturesSection />
        <UseCasesSection />
        <WorkflowSection />
        <IntegrationsSection />
        <PricingSection />
        <ComparisonTable />
        <FaqSection />
        <CtaBanner />
      </main>
      <MarketingFooter />
    </div>
  );
}
