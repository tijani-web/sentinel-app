"use client";

import { useState, useEffect } from "react";
import { apiFetch, API_BASE } from "@/app/lib/api";
import { CreditCard, CheckCircle2 } from "lucide-react";

export default function BillingPage() {
  const [balance, setBalance] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchBalance() {
      try {
        const res = await apiFetch("/analytics/account");
        setBalance(res.balance || 0);
      } catch (e) {
        console.error("Failed to fetch balance");
      }
    }
    fetchBalance();
  }, []);

  const handleTopUp = async (amount: number) => {
    setLoading(true);
    try {
      // In a real flow, this would return a Stripe Session URL we redirect to.
      // Since we just have the backend POST /api/v1/payments/top-up?amount=X
      // Let's do a form post or fetch.
      const res = await apiFetch(`/payments/top-up?amount=${amount}`, {
        method: "POST",
      });
      if (res.url) {
        window.location.href = res.url;
      } else {
        alert("Payment initiated successfully");
      }
    } catch (e) {
      alert("Failed to initiate payment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-white">Billing & Usage</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Manage your prepaid credit balance for API consumption.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Balance Card */}
        <div className="flex-1 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl transform translate-x-12 -translate-y-12"></div>
          
          <div className="p-4 bg-zinc-800/50 rounded-full mb-4">
            <CreditCard className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-widest mb-2">Available Balance</h2>
          <div className="text-5xl font-semibold tracking-tight text-white mb-6">
            ${balance.toFixed(2)}
          </div>
          <p className="text-sm text-zinc-500 max-w-xs">
            Charges are deducted instantly per request based on exact token usage.
          </p>
        </div>

        {/* Top Up Options */}
        <div className="flex-1 space-y-4">
          <h3 className="text-lg font-medium text-white mb-4">Add Credits</h3>
          
          <TopUpOption 
            amount={5} 
            tokens="~2.5M Tokens" 
            popular={false} 
            loading={loading} 
            onSelect={() => handleTopUp(5)} 
          />
          <TopUpOption 
            amount={20} 
            tokens="~10M Tokens" 
            popular={true} 
            loading={loading} 
            onSelect={() => handleTopUp(20)} 
          />
          <TopUpOption 
            amount={50} 
            tokens="~25M Tokens" 
            popular={false} 
            loading={loading} 
            onSelect={() => handleTopUp(50)} 
          />
        </div>
      </div>
    </div>
  );
}

function TopUpOption({ amount, tokens, popular, loading, onSelect }: any) {
  return (
    <button
      onClick={onSelect}
      disabled={loading}
      className={`relative w-full text-left p-5 rounded-xl border transition-all flex items-center justify-between ${
        popular 
          ? "border-emerald-500/50 bg-emerald-500/5 hover:bg-emerald-500/10" 
          : "border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800"
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-6 px-2 py-0.5 bg-emerald-500 text-black text-xs font-bold rounded-full">
          MOST POPULAR
        </span>
      )}
      <div>
        <div className="text-xl font-semibold text-white mb-1"><span className="text-zinc-500">$</span>{amount}</div>
        <div className="text-sm text-zinc-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          {tokens} (Mixed Models)
        </div>
      </div>
      <div className={`px-4 py-2 rounded-lg text-sm font-medium ${popular ? "bg-emerald-500 text-black" : "bg-white text-black"}`}>
        Buy
      </div>
    </button>
  );
}
