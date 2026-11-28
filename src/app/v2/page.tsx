import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Megaphone,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  BadgeCheck,
} from "lucide-react";
import { MarketingNavbar } from "@/components/marketing/navbar";
import { WatiShowcaseSection } from "@/components/marketing/wati-showcase-section";
import { IntegrationsSection } from "@/components/marketing/integrations-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { MarketingFooter } from "@/components/marketing/footer";

export const metadata: Metadata = {
  title: "DIGISOLVNET WaCRM v2 — Smart WhatsApp Marketing & Automation Platform",
  description:
    "Grow your business on WhatsApp with unlimited broadcasts, no-code chatbots, Click-to-WhatsApp Ads tracking, and multi-agent live chat.",
};

export default function LandingV2Page() {
  return (
    <div
      className="light flex min-h-screen flex-col bg-white text-slate-900 antialiased selection:bg-[#00d26a]/25 selection:text-emerald-900"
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
      {/* Top Announcement Bar */}
      <div className="bg-[#00d26a] text-white text-center py-2 px-4 text-xs font-semibold">
        🚀 Official WhatsApp Business API • Free Green Tick Assistance • Built-in Razorpay UPI{" "}
        <Link href="/widget-generator" className="underline ml-2 font-bold">
          Try Free Chat Widget →
        </Link>
      </div>

      <MarketingNavbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 lg:py-24 bg-gradient-to-b from-[#f0fdf4] via-white to-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#00d26a]/40 bg-[#f0fdf4] px-3.5 py-1.5 text-xs font-bold text-emerald-700">
                <BadgeCheck className="h-4 w-4 text-[#00d26a]" />
                Official Meta Cloud API Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                Grow Your Business on{" "}
                <span className="text-[#00d26a]">WhatsApp</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Broadcast promotional offers, automate support with AI &amp; no-code chatbots, track Click-to-WhatsApp Ads, and manage your entire team in one shared inbox.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#00d26a] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#00d26a]/25 hover:bg-emerald-600 transition-all"
                >
                  Start Free Trial <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-all"
                >
                  Explore Live Demo
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00d26a]" /> No Credit Card Required
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00d26a]" /> Zero Markup on Meta API
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#00d26a]" /> 10-Min Setup
                </span>
              </div>
            </div>

            {/* Right Interactive Preview Card */}
            <div className="rounded-3xl border border-emerald-200 bg-white p-6 shadow-2xl shadow-emerald-500/10 space-y-5">
              <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-[#00d26a]/15 flex items-center justify-center text-[#00d26a]">
                    <Megaphone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">Festive Offer Broadcast</div>
                    <div className="text-[11px] text-slate-500">Sent to 12,450 opted-in contacts</div>
                  </div>
                </div>
                <span className="rounded-full bg-[#f0fdf4] border border-[#00d26a]/30 px-3 py-1 text-xs font-bold text-emerald-700">
                  98.2% Delivered
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#f0fdf4] p-3 border border-emerald-100">
                  <div className="text-lg font-extrabold text-slate-900">11,890</div>
                  <div className="text-[11px] text-slate-600">Read</div>
                </div>
                <div className="rounded-xl bg-[#f0fdf4] p-3 border border-emerald-100">
                  <div className="text-lg font-extrabold text-[#00d26a]">3,420</div>
                  <div className="text-[11px] text-slate-600">Replied</div>
                </div>
                <div className="rounded-xl bg-[#f0fdf4] p-3 border border-emerald-100">
                  <div className="text-lg font-extrabold text-slate-900">₹4.8L</div>
                  <div className="text-[11px] text-slate-600">Orders</div>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-700 space-y-2">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#00d26a]" /> AI Agent Auto-Reply Active
                </div>
                <p>
                  &ldquo;Hi Rahul! Your 25% VIP discount code is <b>SAVE25</b>. Tap below to complete your order via Razorpay UPI.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By Strip */}
        <section className="py-8 border-y border-emerald-100 bg-[#f0fdf4]/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-5">
              Trusted by 500+ Fast-Growing Businesses Across India
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-14 text-sm font-extrabold text-slate-400">
              <span>D2C BRANDS</span>
              <span>EDTECH</span>
              <span>HEALTHCARE</span>
              <span>REAL ESTATE</span>
              <span>FINTECH</span>
            </div>
          </div>
        </section>

        {/* Interactive Product Tabs + ROI */}
        <WatiShowcaseSection />

        {/* Click-to-WhatsApp Ads & Green Tick Section */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-emerald-200 bg-[#f0fdf4] p-8 space-y-4">
              <div className="h-11 w-11 rounded-2xl bg-[#00d26a] text-white flex items-center justify-center">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Click-to-WhatsApp Ads (CTWA) Attribution
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Run Facebook &amp; Instagram ads that open directly in WhatsApp. Track every ad lead, source headline, and conversion ROI automatically inside your CRM.
              </p>
              <Link
                href="/signup"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:underline"
              >
                Start Tracking Ad Leads <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-[#f0fdf4] p-8 space-y-4">
              <div className="h-11 w-11 rounded-2xl bg-[#00d26a] text-white flex items-center justify-center">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Official Green Tick &amp; Zero-Ban Safety
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Built on Meta&apos;s official WhatsApp Cloud API with rate limiting, opt-in compliance, and step-by-step Green Tick verification guidance.
              </p>
              <Link
                href="/whatsapp-guide"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 hover:underline"
              >
                Read WhatsApp Compliance Guide <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <IntegrationsSection />
        <PricingSection />
        <FaqSection />
      </main>

      <MarketingFooter />
    </div>
  );
}
