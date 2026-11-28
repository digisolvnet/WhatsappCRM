"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Inbox,
  Megaphone,
  Bot,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Users,
  TrendingUp,
  Zap,
  ShieldCheck,
} from "lucide-react";

const TABS = [
  {
    id: "inbox",
    label: "Shared Team Inbox",
    icon: Inbox,
    title: "Collaborate across your entire team on one WhatsApp number",
    description:
      "Assign conversations to agents, add internal notes, tag leads, and reply 3x faster with AI-assisted drafts and quick replies.",
    bullets: [
      "Multi-agent login on a single official WhatsApp number",
      "Auto-routing & round-robin lead assignment",
      "24-hour session timer & approved template fallback",
    ],
    preview: {
      header: "Inbox • Live Customer Chat",
      badge: "Assigned to Priya",
      messages: [
        { from: "customer", text: "Hi, I want to know pricing for the Pro plan." },
        { from: "agent", text: "Hello! Our Pro plan is ₹2,499/mo with unlimited team agents & AI replies. Would you like a payment link?" },
        { from: "customer", text: "Yes, please share!" },
      ],
    },
  },
  {
    id: "broadcast",
    label: "Broadcasts",
    icon: Megaphone,
    title: "Send high-converting WhatsApp campaigns at scale",
    description:
      "Reach thousands of opted-in customers with personalized Meta-approved templates, rich media headers, and real-time delivery tracking.",
    bullets: [
      "98% open rate compared to 20% on email",
      "Filter audience by tags, custom fields, or CSV upload",
      "Track Sent, Delivered, Read & Replied funnel live",
    ],
    preview: {
      header: "Diwali Flash Sale Campaign",
      badge: "98.4% Delivered",
      messages: [
        { from: "agent", text: "🎉 Hi {{name}}, Flat 30% OFF on all annual plans! Offer ends tonight. Tap below to claim." },
      ],
    },
  },
  {
    id: "chatbots",
    label: "No-Code Chatbots",
    icon: Bot,
    title: "Automate sales & support 24/7 with visual flows",
    description:
      "Build drag-and-drop WhatsApp journeys in minutes. Qualify leads, send interactive buttons, update CRM deals, and trigger webhooks.",
    bullets: [
      "Keyword, first-message & webhook triggers",
      "Interactive reply buttons & list menus",
      "Automatic deal creation in Sales Pipelines",
    ],
    preview: {
      header: "Lead Qualification Flow",
      badge: "Active • 1,420 runs",
      messages: [
        { from: "agent", text: "Welcome to DIGISOLVNET! How can we help you today?\n[1] Book a Demo  [2] View Pricing  [3] Talk to Support" },
      ],
    },
  },
  {
    id: "ai",
    label: "AI Support Agent",
    icon: Sparkles,
    title: "Train AI on your business docs to reply instantly",
    description:
      "Upload your FAQs, PDFs, or product catalog. Our AI answers customer queries accurately in seconds and hands off to humans when needed.",
    bullets: [
      "Instant answers from your custom Knowledge Base",
      "One-click human takeover inside the Inbox",
      "Supports OpenAI & Anthropic with full usage tracking",
    ],
    preview: {
      header: "AI Assistant • Auto-Reply",
      badge: "Confidence 96%",
      messages: [
        { from: "customer", text: "Do you support Razorpay UPI payments?" },
        { from: "agent", text: "✨ Yes! DIGISOLVNET WaCRM has built-in Razorpay UPI, cards, and automated payment link verification." },
      ],
    },
  },
];

export function WatiShowcaseSection() {
  const [activeTab, setActiveTab] = useState("inbox");
  const current = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section className="py-16 lg:py-24 border-t border-border/60 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ROI Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { label: "WhatsApp Open Rate", value: "98%", icon: MessageSquare },
            { label: "Higher Lead Conversion", value: "3x", icon: TrendingUp },
            { label: "Faster First Response", value: "60%", icon: Zap },
            { label: "Official Meta Cloud API", value: "100%", icon: ShieldCheck },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm"
              >
                <Icon className="h-5 w-5 text-emerald-500 mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-extrabold text-foreground">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500 mb-3">
            <Users className="h-3.5 w-3.5" />
            All-In-One WhatsApp Engagement Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Everything you need to market, sell & support on WhatsApp
          </h2>
        </div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-emerald-500/40"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        <div className="grid lg:grid-cols-2 gap-8 items-center rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-xl">
          <div className="space-y-5">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground leading-snug">
              {current.title}
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {current.description}
            </p>
            <ul className="space-y-3 pt-2">
              {current.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
              >
                Start Free Trial <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                Explore Feature
              </Link>
            </div>
          </div>

          {/* Live UI Preview Mockup */}
          <div className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="text-xs font-bold text-foreground">
                {current.preview.header}
              </span>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-500">
                {current.preview.badge}
              </span>
            </div>
            <div className="space-y-3">
              {current.preview.messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.from === "agent" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      m.from === "agent"
                        ? "bg-emerald-500 text-white rounded-br-sm"
                        : "bg-card border border-border text-foreground rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
