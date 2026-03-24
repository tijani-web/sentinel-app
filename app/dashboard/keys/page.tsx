"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/app/lib/api";
import { Key, Plus, Copy, Check } from "lucide-react";

interface ApiKeyRecord {
  id: string;
  name: string;
  maskedKey: string;
  createdAt: string;
  lastUsedAt: string | null;
  active: boolean;
}

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await apiFetch("/analytics/account");
        setKeys(res.apiKeys || []);
      } catch (e) {
        console.error("Failed to load API keys", e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCopy = (key: string, id: string) => {
    // In a real app we'd copy the raw key immediately on generation.
    // Here we can only copy what we have (the masked version).
    navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">API Keys</h1>
          <p className="text-sm text-zinc-400 mt-1">
            Manage your API keys for authenticating gateway requests.
          </p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-white rounded-lg hover:bg-zinc-200 transition-colors"
          onClick={() => alert("Key Generation API not yet bound.")}
        >
          <Plus className="w-4 h-4" />
          Create New Key
        </button>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-sm text-zinc-500">Loading keys...</div>
        ) : keys.length === 0 ? (
          <div className="p-12 text-center text-sm text-zinc-500">No API keys found.</div>
        ) : (
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-900 border-b border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-300">Name</th>
                <th className="px-6 py-4 font-medium text-zinc-300">Secret Key</th>
                <th className="px-6 py-4 font-medium text-zinc-300">Created</th>
                <th className="px-6 py-4 font-medium text-zinc-300">Last Used</th>
                <th className="px-6 py-4 font-medium text-zinc-300 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {keys.map((key) => (
                <tr key={key.id} className="hover:bg-zinc-800/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                    <div className="p-1.5 bg-zinc-800 rounded">
                      <Key className="w-3.5 h-3.5 text-zinc-400" />
                    </div>
                    {key.name}
                  </td>
                  <td className="px-6 py-4 font-mono text-zinc-400">
                    {key.maskedKey}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {new Date(key.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">
                    {key.lastUsedAt ? new Date(key.lastUsedAt).toLocaleDateString() : "Never"}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleCopy(key.maskedKey, key.id)}
                      className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors inline-flex"
                      title="Copy Key"
                    >
                      {copiedId === key.id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
