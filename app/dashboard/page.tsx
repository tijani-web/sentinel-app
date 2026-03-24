"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/app/lib/api";
import { Activity, CreditCard, Layers, Zap } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface AccountSummary {
  tenantName: string;
  balance: number;
  status: string;
  tier: string;
}

interface UsageSummary {
  totalRequests: number;
  totalSpendUsd: number;
  cacheHitRate: string;
  modelBreakdown: Array<{
    model: string;
    requestCount: number;
    chargedUsd: number;
  }>;
  estimatedSavingsUsd: number;
}

export default function DashboardOverview() {
  const [account, setAccount] = useState<AccountSummary | null>(null);
  const [usage, setUsage] = useState<UsageSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [accRes, usgRes] = await Promise.all([
          apiFetch("/analytics/account"),
          apiFetch("/analytics/usage?days=30"),
        ]);
        setAccount(accRes);
        setUsage(usgRes);
      } catch (e) {
        console.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12 text-zinc-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          Overview
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Welcome back, {account?.tenantName}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={<CreditCard />}
          label="Available Balance"
          value={`$${account?.balance?.toFixed(2) || "0.00"}`}
        />
        <StatCard
          icon={<Activity />}
          label="30-Day Requests"
          value={usage?.totalRequests.toLocaleString() || "0"}
        />
        <StatCard
          icon={<Zap />}
          label="Cache Hit Rate"
          value={usage?.cacheHitRate || "0.0%"}
        />
        <StatCard
          icon={<Layers />}
          label="Money Saved"
          value={`$${usage?.estimatedSavingsUsd?.toFixed(2) || "0.00"}`}
          highlight
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col">
          <h2 className="text-sm font-medium text-zinc-300 mb-6">Model Usage & Cost Breakdown</h2>
          <div className="flex-1 min-h-[300px] w-full">
            {usage?.modelBreakdown && usage.modelBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usage.modelBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis dataKey="model" stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#a1a1aa" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                  <Tooltip
                    cursor={{ fill: "#27272a" }}
                    contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "8px" }}
                    itemStyle={{ color: "#fff" }}
                  />
                  <Bar dataKey="chargedUsd" fill="#ffffff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-zinc-500">
                No usage data available for this period.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
          <h2 className="text-sm font-medium text-zinc-300 mb-6">System Status</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
              <span className="text-sm text-zinc-400">Account Tier</span>
              <span className="text-sm font-medium text-white">{account?.tier}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-zinc-800/50">
              <span className="text-sm text-zinc-400">Status</span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                {account?.status}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-zinc-400">Gateway Region</span>
              <span className="text-sm font-medium text-white">us-central1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, highlight }: any) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="text-zinc-500 w-4 h-4">{icon}</div>
        <span className="text-sm font-medium text-zinc-400">{label}</span>
      </div>
      <div className={`text-3xl font-semibold tracking-tight ${highlight ? "text-emerald-400" : "text-white"}`}>
        {value}
      </div>
    </div>
  );
}
