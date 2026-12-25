import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Cpu, 
  ArrowRight, 
  Download, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  ExternalLink,
  ShieldCheck,
  Activity,
  Zap,
  Play
} from 'lucide-react';
import { personalInfo, metrics } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [activeTab, setActiveTab] = useState('cluster');
  const [isSimulating, setIsSimulating] = useState(false);
  const [tokensGenerated, setTokensGenerated] = useState(142);
  const [activeStreamText, setActiveStreamText] = useState('Distributed GGUF prompt batch verified across 3 nodes. Merkle root: 0x8f2a...c31e.');

  useEffect(() => {
    let interval;
    if (isSimulating) {
      interval = setInterval(() => {
        setTokensGenerated((prev) => prev + Math.floor(Math.random() * 4) + 1);
      }, 180);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const handleSimulate = () => {
    setIsSimulating(true);
    setActiveStreamText('Streaming tokens via WebTorrent layer pipeline...');
    setTimeout(() => {
      setIsSimulating(false);
      setActiveStreamText('Inference batch successfully verified. All replica hashes matched.');
    }, 4500);
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/10 via-cyan-500/10 to-indigo-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/5 blur-[90px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Core Info */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium tracking-wide">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for AI/ML & Generative AI Roles</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  {personalInfo.name}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 flex flex-wrap items-center gap-2">
                <span>AI/ML Engineer</span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400">Generative AI</span>
                <span className="text-slate-600">•</span>
                <span className="text-cyan-400">Deep Learning & RAG</span>
              </h2>
            </div>

            {/* Brief Narrative */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              Computer Science student (7th Semester) at <strong className="text-slate-200">Riphah International University</strong> specializing in 
              distributed LLM inference systems, production RAG pipelines, and deep neural classifiers. Experienced with 
              <strong className="text-slate-200"> Python, PyTorch, LangChain, FAISS</strong>, and enterprise web engineering with <strong className="text-slate-200">React.js</strong>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-dark-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all text-sm tracking-wide group"
              >
                <span>Explore AI Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-medium text-slate-200 bg-dark-900 hover:bg-dark-800 border border-white/10 hover:border-emerald-500/40 transition-all text-sm shadow-sm"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Resume (CV)</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl font-medium text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent hover:border-white/10 transition-all text-sm"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Quick Contact & Links */}
            <div className="pt-4 border-t border-white/5 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-emerald-400" />
                <span>LinkedIn Profile</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>

              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personalInfo.email}</span>
              </a>

              <a 
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-1.5 hover:text-slate-200 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <span>{personalInfo.phone}</span>
              </a>

              <div className="flex items-center gap-1.5 text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>Lahore, Pakistan</span>
              </div>
            </div>

            {/* Metrics Ribbon */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {metrics.map((m, i) => (
                <div key={i} className="p-3 rounded-xl bg-dark-900/60 border border-white/5 hover:border-emerald-500/20 transition-all">
                  <div className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">{m.value}</div>
                  <div className="text-xs font-medium text-slate-300">{m.label}</div>
                  <div className="text-[10px] text-slate-500 truncate">{m.sub}</div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Live Neural & Inference Simulation Terminal */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-emerald-500/30 via-slate-700/30 to-cyan-500/20 shadow-2xl shadow-black/80">
              <div className="bg-dark-900 rounded-xl overflow-hidden border border-white/10 font-mono text-xs">
                
                {/* Terminal Header */}
                <div className="px-4 py-3 bg-dark-850 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                    <span className="ml-2 text-slate-400 text-xs font-semibold flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                      cluster-node-daemon // v2.4
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-[11px] text-emerald-400 font-medium">ONLINE</span>
                  </div>
                </div>

                {/* Sub-tabs */}
                <div className="px-4 py-2 bg-dark-950/60 border-b border-white/5 flex gap-2">
                  <button
                    onClick={() => setActiveTab('cluster')}
                    className={`px-3 py-1 rounded text-[11px] transition-all flex items-center gap-1.5 ${
                      activeTab === 'cluster'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Cpu className="w-3 h-3" />
                    ComputeTorrent Swarm
                  </button>
                  <button
                    onClick={() => setActiveTab('rag')}
                    className={`px-3 py-1 rounded text-[11px] transition-all flex items-center gap-1.5 ${
                      activeTab === 'rag'
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Zap className="w-3 h-3" />
                    IntelliDocs FAISS
                  </button>
                </div>

                {/* Terminal Body */}
                <div className="p-4 space-y-3 min-h-[310px] flex flex-col justify-between">
                  
                  {activeTab === 'cluster' ? (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-slate-400 border-b border-white/5 pb-2">
                        <span>PROJECT: <strong className="text-slate-200">ComputeTorrent MVP</strong></span>
                        <span className="text-emerald-400">3 Providers Enrolled</span>
                      </div>

                      {/* Provider Nodes */}
                      <div className="space-y-2">
                        <div className="p-2 rounded bg-dark-950 border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                            <span className="text-slate-200">Node-01 (RTX 4090)</span>
                          </div>
                          <span className="text-emerald-400 text-[11px]">GGUF llama.cpp • 84 t/s</span>
                        </div>

                        <div className="p-2 rounded bg-dark-950 border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                            <span className="text-slate-200">Node-02 (A100-SXM4)</span>
                          </div>
                          <span className="text-cyan-400 text-[11px]">Petals Layers 00-15</span>
                        </div>

                        <div className="p-2 rounded bg-dark-950 border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                            <span className="text-slate-200">Node-03 (RTX 3080)</span>
                          </div>
                          <span className="text-indigo-400 text-[11px]">Petals Layers 16-31</span>
                        </div>
                      </div>

                      {/* Telemetry Output */}
                      <div className="p-2.5 rounded bg-dark-950/80 border border-emerald-500/20 text-slate-300 text-[11px] space-y-1">
                        <div className="flex items-center justify-between text-slate-400">
                          <span className="flex items-center gap-1 text-emerald-400">
                            <ShieldCheck className="w-3 h-3" /> VeriLLM Receipt Verified
                          </span>
                          <span>SHA-256 Valid</span>
                        </div>
                        <p className="text-slate-400 truncate">&gt; {activeStreamText}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-slate-400 border-b border-white/5 pb-2">
                        <span>PIPELINE: <strong className="text-slate-200">IntelliDocs RAG Hub</strong></span>
                        <span className="text-cyan-400">FAISS Index Ready</span>
                      </div>

                      <div className="space-y-2">
                        <div className="p-2 rounded bg-dark-950 border border-white/5">
                          <div className="text-[10px] text-slate-400">DENSE VECTOR SEARCH QUERY</div>
                          <div className="text-slate-200 text-[11px]">"Distributed transformer layer synchronization"</div>
                        </div>

                        <div className="p-2 rounded bg-dark-950 border border-cyan-500/30">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-cyan-300">Retrieved Chunk #412</span>
                            <span className="text-emerald-400">Cosine Sim: 0.942</span>
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">Source: computetorrent_spec_v2.pdf [P. 14]</div>
                        </div>
                      </div>

                      <div className="p-2.5 rounded bg-dark-950/80 border border-cyan-500/20 text-slate-300 text-[11px] space-y-1">
                        <span className="text-cyan-400 flex items-center gap-1">
                          <Zap className="w-3 h-3" /> LangChain Zero-Hallucination Guardrail
                        </span>
                        <p className="text-slate-400 text-[10px]">Citation verified. Token confidence: 99.4%</p>
                      </div>
                    </div>
                  )}

                  {/* Terminal Controls */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                      <Activity className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Tokens: <strong className="text-emerald-300">{tokensGenerated}</strong></span>
                    </div>

                    <button
                      onClick={handleSimulate}
                      disabled={isSimulating}
                      className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold flex items-center gap-1.5 transition-all disabled:opacity-50"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      {isSimulating ? 'Streaming...' : 'Run Live Inference'}
                    </button>
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
