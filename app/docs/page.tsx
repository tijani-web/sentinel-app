import { FileText, Shield, Zap } from "lucide-react";
import Link from "next/link";
import React from "react";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-24 pb-32">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-zinc-500 hover:text-white mb-8 inline-block transition-colors">
          &larr; Back to Sentinel
        </Link>
        
        <h1 className="text-4xl font-bold tracking-tight mb-4 text-emerald-400">Sentinel-AI Documentation</h1>
        <p className="text-zinc-400 text-lg mb-12 border-b border-zinc-800 pb-8">
          Intelligent Routing · Semantic Caching · Per-Token Billing
        </p>

        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <Zap className="text-emerald-400" /> Architecture Flow
          </h2>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 font-mono text-xs md:text-sm text-zinc-300 overflow-x-auto">
            <pre>
{`┌─────────────────────────────────────────────────────────────┐
│                     SENTINEL-AI GATEWAY                     │
│                                                             │
│  ┌─────────┐   ┌────────────┐   ┌───────────────┐   ┌───────┐
│  │ Security│──▶│Smart Router│──▶│Semantic Cache │──▶│Billing│
│  │ Filter  │   │  Advisor   │   │  (Redis VDB)  │   │Service│
│  └────┬────┘   └─────┬──────┘   └───────┬───────┘   └───┬───┘
│       │              │                  │               │   │
│ API Key Auth   Complexity Analys.   Cache Hit?      Deduct $│
└─────────────────────────────────────────────────────────────┘`}
            </pre>
          </div>
        </section>

        <section className="mb-16 space-y-8">
          <h2 className="text-2xl font-semibold flex items-center gap-3">
            <Shield className="text-emerald-400" /> Core Features
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-zinc-800 bg-zinc-900/30 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-2 text-white">🧠 Intelligent LLM Routing</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Automatically classifies prompts as SIMPLE, REASONING, or HIGH_STAKES using regex-based heuristic analysis. Routes to Gemini (cheapest), DeepSeek, or Claude (best). Includes automatic failovers.
              </p>
            </div>
            
            <div className="border border-zinc-800 bg-zinc-900/30 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-2 text-white">💰 Per-Token Billing</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Split-token pricing with configurable SaaS markup (default 1.20x) applied on top of base costs. Features atomic balance deduction preventing race conditions.
              </p>
            </div>

            <div className="border border-zinc-800 bg-zinc-900/30 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-2 text-white">🗄️ Semantic Caching</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                95% similarity threshold using a Redis Vector Store. Near-identical prompts are served from the cache instantly at a fraction of a cent.
              </p>
            </div>

            <div className="border border-zinc-800 bg-zinc-900/30 p-6 rounded-xl">
              <h3 className="font-semibold text-lg mb-2 text-white">⚡ Dual Authentication</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                API uses stateless X-Sentinel-API-Key auth. Dashboard uses session-based OAuth2. Keys are zero-trust stored as SHA-256 hashes.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
            <FileText className="text-emerald-400" /> Making Requests
          </h2>
          <div className="space-y-4">
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
              <p className="text-sm font-medium mb-3 text-zinc-300">Synchronous Completion</p>
              <pre className="text-xs text-zinc-400 bg-black p-4 rounded-lg overflow-x-auto">
{`curl -X POST http://localhost:8080/api/v1/chat \\
  -H "Content-Type: application/json" \\
  -H "X-Sentinel-API-Key: sk-your-key-here" \\
  -d '{"prompt": "What is the capital of France?"}'`}
              </pre>
            </div>
            
            <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4">
              <p className="text-sm font-medium mb-3 text-zinc-300">Streaming (SSE)</p>
              <pre className="text-xs text-zinc-400 bg-black p-4 rounded-lg overflow-x-auto">
{`curl -X POST http://localhost:8080/api/v1/chat/stream \\
  -H "Content-Type: application/json" \\
  -H "X-Sentinel-API-Key: sk-your-key-here" \\
  -d '{"prompt": "Explain quicksort step by step."}'`}
              </pre>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
