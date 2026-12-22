"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import {
  Users,
  RefreshCw,
  Search,
  ShieldCheck,
  Circle,
  UserPlus,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

interface StaffMember {
  user_id: string;
  full_name: string | null;
  email: string | null;
  role: string;
  account_role?: string;
  presence_status?: "online" | "away" | "offline";
  last_seen_at?: string | null;
}

export default function StaffMonitorPage() {
  const { account, isSuperAdmin, loading: authLoading } = useAuth();
  const [members, setMembers] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const loadStaff = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/account/members");
      const data = await res.json();
      if (res.ok) {
        setMembers(data.members || []);
      } else {
        toast.error(data.error || "Failed to load staff members");
      }
    } catch (err: any) {
      toast.error(err.message || "Network error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
  }, []);

  const filtered = members.filter((m) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      (m.full_name || "").toLowerCase().includes(q) ||
      (m.email || "").toLowerCase().includes(q);
    const role = (m.account_role || m.role || "agent").toLowerCase();
    const matchesRole = roleFilter === "all" || role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const onlineCount = members.filter((m) => m.presence_status === "online").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
            Team &amp; Staff Live Monitor
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Monitor your workspace staff, roles, and live online activity for {account?.name || "your business"}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isSuperAdmin && (
            <>
              <button
                type="button"
                onClick={() => {
                  const seg = () => Math.random().toString(36).substring(2, 6).toUpperCase();
                  const key = `DIGI-${seg()}-${seg()}-${seg()}`;
                  if (typeof navigator !== "undefined" && navigator.clipboard) {
                    navigator.clipboard.writeText(key);
                  }
                  toast.success(`License Key Generated & Copied: ${key}`);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-colors"
              >
                Generate License Key
              </button>
              <a
                href="https://wacrm-six-sigma.vercel.app/admin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-xs font-semibold text-primary hover:bg-primary/20 transition-colors"
              >
                Master Admin HQ <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </>
          )}
          <Link
            href="/settings?tab=members"
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-600 transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            Invite Staff
          </Link>
          <button
            type="button"
            onClick={loadStaff}
            className="rounded-lg border border-border bg-muted p-2 text-muted-foreground hover:text-foreground transition-colors"
            title="Refresh Staff Status"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between text-muted-foreground mb-1">
            <span className="text-xs font-medium">Total Staff</span>
            <Users className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-bold text-foreground">{members.length}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Active workspace members</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center justify-between text-muted-foreground mb-1">
            <span className="text-xs font-medium">Online Now</span>
            <Circle className="h-3.5 w-3.5 fill-emerald-400 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">{onlineCount}</div>
          <p className="text-[11px] text-muted-foreground mt-1">Handling customer chats</p>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-muted-foreground mb-1">
            <span className="text-xs font-medium">Workspace</span>
            <ShieldCheck className="h-4 w-4 text-blue-400" />
          </div>
          <div className="text-lg font-bold text-foreground truncate">
            {account?.name || "Business Workspace"}
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Team collaboration</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search staff by name or email..."
            className="w-full rounded-lg border border-border bg-card pl-9 pr-4 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {["all", "owner", "admin", "agent", "viewer"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                roleFilter === r
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground uppercase text-[10px] tracking-wider">
              <tr>
                <th className="px-4 py-3">Staff Member</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Live Status</th>
                <th className="px-4 py-3">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading || authLoading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                    Loading staff members...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                    No staff members found.
                  </td>
                </tr>
              ) : (
                filtered.map((m) => {
                  const status = m.presence_status || "offline";
                  const role = m.account_role || m.role || "agent";
                  return (
                    <tr key={m.user_id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3.5 font-semibold text-foreground">
                        {m.full_name || "Team Member"}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5" />
                          {m.email || "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground">
                          {role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                            status === "online"
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                              : status === "away"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                              : "bg-muted text-muted-foreground border border-border"
                          }`}
                        >
                          <Circle
                            className={`h-2 w-2 fill-current ${
                              status === "online"
                                ? "text-emerald-400"
                                : status === "away"
                                ? "text-amber-400"
                                : "text-muted-foreground"
                            }`}
                          />
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {m.last_seen_at
                            ? new Date(m.last_seen_at).toLocaleString()
                            : "Recently"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
