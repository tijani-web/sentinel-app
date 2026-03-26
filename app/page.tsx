import Link from "next/link";
import { ArrowRight, Shield, Zap, Search } from "lucide-react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-white/30">
      {/* Subtle radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black opacity-60"></div>

      <nav className="relative z-10 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6" />
          <span className="text-xl font-semibold tracking-tight">Sentinel</span>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/docs"
            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Documentation
          </Link>
          <a
            href="https://github.com/your-repo/sentinel-ai"
            target="_blank"
            rel="noreferrer"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <Link
            href="/login"
            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors ml-2"
          >
            Sign In
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
        <div className="pb-10">
          <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm text-zinc-300 backdrop-blur-md mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
            Now intelligently routing Gemini, DeepSeek & Claude
          </div>

          <h1 className="max-w-4xl text-5xl md:text-7xl font-bold tracking-tighter leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">
            The Intelligent Gateway <br /> for LLM Infrastructure.
          </h1>

          <p className="max-w-2xl mt-8 text-lg md:text-xl text-zinc-400 leading-relaxed font-light">
            Cut your AI costs by up to 90%. One API endpoint. Three providers.
            Automatic complexity routing and semantic caching for production scale.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-12 justify-center">
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition-all hover:bg-zinc-200"
            >
              Start Building <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/docs"
              className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/30 px-6 py-3 text-sm font-medium text-zinc-300 transition-all hover:bg-zinc-800/50"
            >
              Read Documentation
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full mt-32 text-left">
          <FeatureCard
            icon={<Zap />}
            title="Smart Routing"
            desc="Automatically classifies prompts (Simple, Reasoning, High-Stakes) and dispatches to the most cost-effective model."
          />
          <FeatureCard
            icon={<Search />}
            title="Semantic Caching"
            desc="Redis Vector Store caching. 95% similarity threshold returns cached answers at a fraction of a cent."
          />
          <FeatureCard
            icon={<Shield />}
            title="Multi-Tenant Billing"
            desc="Split-token precision pricing with automatic balance deduction. Perfect for SaaS companies."
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex flex-col items-start p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-xs">
      <div className="p-3 bg-zinc-800 rounded-lg text-white mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
    </div>
  );
}
