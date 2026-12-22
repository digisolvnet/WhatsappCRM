"use client";

import { useAuth } from "@/hooks/use-auth";
import { Key, Copy, Check, Monitor, Globe, LifeBuoy, ShieldCheck } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

export default function MyLicensePage() {
  const { account, accountId, profile } = useAuth();
  const [copied, setCopied] = useState(false);

  const accAny = account as any;
  const serialNumber = accountId ? `SN-${accountId.slice(0, 8).toUpperCase()}` : "SN-PENDING";
  const licenseKey =
    accAny?.license_key ||
    (accountId ? `DIGI-PRO-${accountId.slice(0, 4).toUpperCase()}-${accountId.slice(4, 8).toUpperCase()}` : "DIGI-PRO-XXXX-XXXX");
  const expiry = accAny?.current_period_ends_at
    ? new Date(accAny.current_period_ends_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Active";

  const copyKey = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(licenseKey);
      setCopied(true);
      toast.success("License Key copied!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="h-6 w-6 text-emerald-400" />
          My Subscription &amp; License Portal
        </h1>
        <p className="text-xs text-muted-foreground mt-1">
          View your product key, serial number, validity, and launch Web or Desktop CRM.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-muted-foreground block">Workspace / Owner</span>
            <span className="font-semibold text-foreground text-sm">
              {account?.name || profile?.full_name || "DIGISOLVNET Workspace"}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground block">Serial Number</span>
            <span className="font-mono font-semibold text-foreground text-sm">{serialNumber}</span>
          </div>
          <div>
            <span className="text-muted-foreground block">Plan &amp; Status</span>
            <span className="font-semibold text-emerald-400 uppercase">
              {accAny?.plan_name || "Monthly Pro"} • {accAny?.subscription_status || "Active"}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground block">Valid Until</span>
            <span className="font-semibold text-foreground">{expiry}</span>
          </div>
        </div>

        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-2">
          <label className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
            <Key className="h-3.5 w-3.5" /> Your Product License Key (1-Device Locked)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={licenseKey}
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm text-foreground"
            />
            <button
              type="button"
              onClick={copyKey}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Key"}
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 pt-2">
          <Link
            href="/inbox"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Globe className="h-4 w-4" /> Open Web CRM
          </Link>
          <Link
            href="/support-policy"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-muted px-4 py-2.5 text-xs font-semibold text-foreground hover:bg-muted/80"
          >
            <LifeBuoy className="h-4 w-4" /> Help &amp; Support
          </Link>
          <div className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
            <Monitor className="h-4 w-4 text-emerald-400" /> Desktop .exe Ready
          </div>
        </div>
      </div>
    </div>
  );
}
