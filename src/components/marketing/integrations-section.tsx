"use client";

import Link from "next/link";
import { ArrowRight, Plug } from "lucide-react";

const INTEGRATIONS = [
  {
    name: "Meta WhatsApp Cloud API",
    category: "Messaging",
    desc: "Official high-throughput API with green tick readiness.",
    badge: "Built-in",
  },
  {
    name: "Razorpay & UPI",
    category: "Payments",
    desc: "Automated payment links, checkout & webhook verification.",
    badge: "Built-in",
  },
  {
    name: "OpenAI & Anthropic",
    category: "AI Agents",
    desc: "Bring-your-own-key AI auto-replies & knowledge base.",
    badge: "Built-in",
  },
  {
    name: "REST API & Webhooks",
    category: "Developers",
    desc: "Connect any CRM, ERP, or custom backend in minutes.",
    badge: "Built-in",
  },
  {
    name: "Shopify & WooCommerce",
    category: "E-Commerce",
    desc: "Order alerts, COD verification & abandoned cart recovery.",
    badge: "Webhook Ready",
  },
  {
    name: "Zapier / Pabbly / Sheets",
    category: "Automation",
    desc: "Sync leads and trigger WhatsApp messages from 5,000+ apps.",
    badge: "Webhook Ready",
  },
];

export function IntegrationsSection() {
  return (
    <section className="py-16 lg:py-20 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-500 uppercase tracking-wider mb-2">
              <Plug className="h-3.5 w-3.5" />
              Seamless Integrations
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Connects with your favorite tools
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Plug WhatsApp directly into your payment gateway, e-commerce store, and automation stack.
            </p>
          </div>
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-500 hover:underline shrink-0"
          >
            View API & Webhook Docs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INTEGRATIONS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border bg-card p-5 hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {item.category}
                </span>
                <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-500">
                  {item.badge}
                </span>
              </div>
              <h3 className="font-bold text-foreground text-base">{item.name}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
