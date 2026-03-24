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
        <Link
          href="/login"
          className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
        >
          Sign In
        </Link>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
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

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-12">
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition-all hover:bg-zinc-200"
          >
            Start Building <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://github.com/your-repo/sentinel-ai"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/30 px-6 py-3 text-sm font-medium text-zinc-300 transition-all hover:bg-zinc-800/50"
          >
            Read Documentation
          </a>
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
