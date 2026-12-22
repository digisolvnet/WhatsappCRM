"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import {
  ShieldCheck,
  Users,
  DollarSign,
  Clock,
  AlertTriangle,
  RefreshCw,
  Key,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";

interface Subscriber {
  id: string;
  name: string;
  owner_name: string;
  owner_email: string;
  subscription_status: string;
  plan_name: string;
  monthly_price: number;
  current_period_ends_at: string;
}

interface Stats {
  totalTenants: number;
  activeTenants: number;
  pastDueTenants: number;
  expiringSoon: number;
  mrr: number;
}

export default function MasterAdminPage() {
  const { isSuperAdmin, loading: authLoading } = useAuth();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [rzpKeyId, setRzpKeyId] = useState("");
  const [rzpSecret, setRzpSecret] = useState("");
  const [rzpWebhook, setRzpWebhook] = useState("");
  const [savingRzp, setSavingRzp] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [res, sRes] = await Promise.all([
        fetch("/api/admin/subscribers"),
        fetch("/api/admin/settings"),
      ]);
      const data = await res.json();
      if (res.ok) {
        setSubscribers(data.subscribers || []);
        setStats(data.stats || null);
      } else {
        toast.error(data.error || "Failed to load subscribers");
      }
      if (sRes.ok) {
        const sData = await sRes.json();
        if (sData.settings) {
          setRzpKeyId(sData.settings.razorpay_key_id || "");
          setRzpSecret(sData.settings.razorpay_key_secret || "");
          setRzpWebhook(sData.settings.razorpay_webhook_secret || "");
        }
      }
    } catch (err: any) {
      toast.error(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isSuperAdmin) loadData();
  }, [isSuperAdmin]);

  const handleToggleStatus = async (sub: Subscriber) => {
    const nextStatus = sub.subscription_status === "active" ? "suspended" : "active";
    try {
      const res = await fetch(`/api/admin/subscribers/${sub.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscription_status: nextStatus }),
      });
      if (res.ok) {
        toast.success(`Workspace ${nextStatus === "active" ? "activated" : "suspended"}`);
        loadData();
      } else {
        toast.error("Failed to update status");
      }
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const generateKey = (prefix: "STR" | "PRO" | "BIZ") => {
    const seg = () => Math.random().toString(36).substring(2, 6).toUpperCase();
    const key = `DIGI-${prefix}-${seg()}-${seg()}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(key);
    }
    toast.success(`Generated & Copied (${prefix}): ${key}`);
  };

  if (authLoading) {
    return <div className="p-6 text-sm text-muted-foreground">Loading...</div>;
  }

  if (!isSuperAdmin) {
    return (
      <div className="p-8 text-center space-y-2">
        <ShieldCheck className="h-10 w-10 text-rose-400 mx-auto" />
        <h1 className="text-lg font-bold text-foreground">Access Denied</h1>
        <p className="text-xs text-muted-foreground">
          This Master Admin Portal is restricted to DIGISOLVNET Super Admin only.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
            DIGISOLVNET Master Admin HQ
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Manage SaaS sales, subscriptions, license keys, and workspace access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => generateKey("STR")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted"
          >
            <Key className="h-3.5 w-3.5 text-blue-400" /> Starter Key
          </button>
          <button
            type="button"
            onClick={() => generateKey("PRO")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20"
          >
            <Key className="h-3.5 w-3.5" /> Pro Key
          </button>
          <button
            type="button"
            onClick={() => generateKey("BIZ")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-500/10 px-3 py-2 text-xs font-semibold text-purple-400 hover:bg-purple-500/20"
          >
            <Key className="h-3.5 w-3.5" /> Business Key
          </button>
          <button
            type="button"
            onClick={loadData}
            className="rounded-lg border border-border bg-muted p-2 text-muted-foreground hover:text-foreground"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">Monthly Revenue (MRR)</span>
              <DollarSign className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold text-foreground">
              ₹{stats.mrr.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">Active Tenants</span>
              <Users className="h-4 w-4 text-blue-400" />
            </div>
            <div className="text-2xl font-bold text-foreground">
              {stats.activeTenants} <span className="text-xs text-muted-foreground">/ {stats.totalTenants}</span>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">Expiring Soon</span>
              <Clock className="h-4 w-4 text-amber-400" />
            </div>
            <div className="text-2xl font-bold text-amber-400">{stats.expiringSoon}</div>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">Past Due / Suspended</span>
              <AlertTriangle className="h-4 w-4 text-rose-400" />
            </div>
            <div className="text-2xl font-bold text-rose-400">{stats.pastDueTenants}</div>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">Workspace / Owner</th>
                <th className="px-4 py-3">Plan &amp; Fee</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {subscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-foreground">{sub.name}</div>
                    <div className="text-[11px] text-muted-foreground">{sub.owner_email}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-foreground">{sub.plan_name}</div>
                    <div className="text-[11px] text-muted-foreground">₹{sub.monthly_price}/mo</div>
                    <div className="mt-1 flex items-center gap-1.5">
                      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                        {`DIGI-${
                          sub.plan_name.toLowerCase().includes("biz") || sub.plan_name.toLowerCase().includes("business")
                            ? "BIZ"
                            : sub.plan_name.toLowerCase().includes("starter")
                            ? "STR"
                            : "PRO"
                        }-${sub.id.slice(0, 4).toUpperCase()}-${sub.id.slice(4, 8).toUpperCase()}`}
                      </code>
                      <button
                        type="button"
                        onClick={() => {
                          const prefix =
                            sub.plan_name.toLowerCase().includes("biz") || sub.plan_name.toLowerCase().includes("business")
                              ? "BIZ"
                              : sub.plan_name.toLowerCase().includes("starter")
                              ? "STR"
                              : "PRO";
                          const k = `DIGI-${prefix}-${sub.id.slice(0, 4).toUpperCase()}-${sub.id.slice(4, 8).toUpperCase()}`;
                          if (typeof navigator !== "undefined" && navigator.clipboard) {
                            navigator.clipboard.writeText(k);
                          }
                          toast.success(`Copied ${sub.name} key: ${k}`);
                        }}
                        className="text-[10px] text-primary hover:underline font-semibold"
                      >
                        Copy
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase">
                      {sub.subscription_status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(sub)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                        sub.subscription_status === "active"
                          ? "border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                          : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                      }`}
                    >
                      {sub.subscription_status === "active" ? (
                        <>
                          <XCircle className="h-3.5 w-3.5" /> Suspend
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Activate
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Razorpay Payment Gateway Setup */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-foreground">Razorpay Payment Gateway Configuration</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Enter your Razorpay API keys to accept live UPI, Card &amp; NetBanking payments on /pricing.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-muted-foreground mb-1 font-medium">Razorpay Key ID</label>
            <input
              type="text"
              value={rzpKeyId}
              onChange={(e) => setRzpKeyId(e.target.value)}
              placeholder="rzp_live_..."
              className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-foreground"
            />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1 font-medium">Razorpay Key Secret</label>
            <input
              type="password"
              value={rzpSecret}
              onChange={(e) => setRzpSecret(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-foreground"
            />
          </div>
          <div>
            <label className="block text-muted-foreground mb-1 font-medium">Webhook Secret</label>
            <input
              type="password"
              value={rzpWebhook}
              onChange={(e) => setRzpWebhook(e.target.value)}
              placeholder="whsec_..."
              className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-foreground"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            disabled={savingRzp}
            onClick={async () => {
              setSavingRzp(true);
              try {
                const res = await fetch("/api/admin/settings", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    razorpay_enabled: true,
                    razorpay_key_id: rzpKeyId,
                    razorpay_key_secret: rzpSecret,
                    razorpay_webhook_secret: rzpWebhook,
                  }),
                });
                if (res.ok) toast.success("Razorpay settings saved!");
                else toast.error("Failed to save Razorpay settings");
              } catch {
                toast.error("Network error");
              } finally {
                setSavingRzp(false);
              }
            }}
            className="rounded-lg bg-emerald-500 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-600 disabled:opacity-50"
          >
            {savingRzp ? "Saving..." : "Save Razorpay Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
