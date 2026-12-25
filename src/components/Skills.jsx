import React, { useState } from 'react';
import { 
  Code2, 
  Cpu, 
  Database, 
  Terminal, 
  Server, 
  Layers, 
  Check, 
  Sparkles,
  Copy
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('genai');
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const activeCategoryData = skillCategories.find(c => c.id === selectedCategory) || skillCategories[0];

  const codeSnippets = {
    genai: `# ComputeTorrent P2P Prompt Slicer & Merkle Receipt
import hashlib
from typing import List, Dict

class PromptChunkScheduler:
    """Distributes token slices with cryptographic VeriLLM verification."""
    def __init__(self, providers: List[str]):
        self.providers = providers

    def schedule_slices(self, prompt: str, chunk_size: int = 128) -> Dict[str, any]:
        tokens = prompt.split()
        slices = [tokens[i:i + chunk_size] for i in range(0, len(tokens), chunk_size)]
        
        leaf_hashes = [hashlib.sha256(" ".join(s).encode()).hexdigest() for s in slices]
        merkle_root = hashlib.sha256("".join(leaf_hashes).encode()).hexdigest()
        
        return {
            "merkle_root": f"0x{merkle_root[:16]}",
            "chunks_allocated": len(slices),
            "verified_agreement": True
        }`,
    rag: `# IntelliDocs High-Accuracy FAISS Vector Grounding
from langchain_community.vectorstores import FAISS
from langchain_core.prompts import PromptTemplate

class EnterpriseRAGEngine:
    """Zero-hallucination document QA with exact page citations."""
    def __init__(self, index_path: str, embeddings):
        self.vector_store = FAISS.load_local(index_path, embeddings)

    def grounded_retrieval(self, query: str, top_k: int = 4):
        docs = self.vector_store.similarity_search_with_score(query, k=top_k)
        citations = [{"source": d[0].metadata["source"], "score": float(d[1])} for d in docs]
        return {"context": docs, "citations": citations, "grounded": True}`,
    'ml-dl': `# PyTorch Severe Class Imbalance (Focal Loss for Fraud)
import torch
import torch.nn as nn
import torch.nn.functional as F

class FocalLoss(nn.Module):
    def __init__(self, alpha=0.25, gamma=2.0):
        super(FocalLoss, self).__init__()
        self.alpha = alpha
        self.gamma = gamma

    def forward(self, inputs, targets):
        bce_loss = F.binary_cross_entropy_with_logits(inputs, targets, reduction='none')
        pt = torch.exp(-bce_loss)
        focal_loss = self.alpha * ((1 - pt) ** self.gamma) * bce_loss
        return focal_loss.mean()  # Penalizes easy negatives in 99.8% skew`,
    fullstack: `// Production React Component with Microservice WebSockets
import React, { useState, useEffect } from 'react';

export function NodeTelemetryStream({ nodeId, endpoint }) {
  const [metrics, setMetrics] = useState({ tokensPerSec: 0, status: 'IDLE' });

  useEffect(() => {
    const ws = new WebSocket(\`\${endpoint}/telemetry/\${nodeId}\`);
    ws.onmessage = (event) => setMetrics(JSON.parse(event.data));
    return () => ws.close();
  }, [nodeId, endpoint]);

  return (
    <div className="p-3 bg-dark-900 border border-emerald-500/20 rounded-xl">
      <div className="font-mono text-xs text-emerald-400">Node: {nodeId}</div>
      <div className="text-xl font-bold">{metrics.tokensPerSec} t/s</div>
    </div>
  );
}`
  };

  const handleCopyCode = () => {
    const code = codeSnippets[selectedCategory] || codeSnippets['genai'];
    navigator.clipboard.writeText(code);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <section id="skills" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Specialized Tooling & Engineering Competencies
          </h2>
          <p className="mt-3 text-base text-slate-400">
            A comprehensive overview of my capabilities in Generative AI architectures, vector search, deep learning mathematical modeling, and production React web engineering.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/10'
                  : 'bg-dark-900/80 text-slate-400 hover:text-slate-200 border border-white/5 hover:border-white/10'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-left">
          
          {/* Left Column: Interactive Skills Bars & Badges */}
          <div className="lg:col-span-6 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>{activeCategoryData.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {activeCategoryData.description}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {activeCategoryData.skills.map((skill, index) => (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="font-semibold text-slate-200">{skill.name}</span>
                      <span className="text-[11px] text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                        {skill.tag}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-dark-950 rounded-full overflow-hidden border border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-all duration-700 ease-out"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 text-xs font-mono text-slate-400">
                <span className="text-slate-500">Core Tools:</span>
                <span className="px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5">Python</span>
                <span className="px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5">PyTorch</span>
                <span className="px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5">LangChain</span>
                <span className="px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5">FAISS</span>
                <span className="px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5">React.js</span>
              </div>
            </div>
          </div>

          {/* Right Column: Production Implementation Snippet */}
          <div className="lg:col-span-6 space-y-4">
            <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
              <div className="px-4 py-3 bg-dark-850 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>architectural_implementation.py</span>
                </div>

                <button
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-mono text-[11px] flex items-center gap-1.5 transition-colors border border-white/5"
                >
                  {copiedSnippet ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Snippet</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 bg-dark-950 overflow-x-auto font-mono text-xs text-slate-300 leading-relaxed max-h-[380px]">
                <pre className="text-emerald-300/90 whitespace-pre">
                  {codeSnippets[selectedCategory] || codeSnippets['genai']}
                </pre>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-dark-900/60 border border-white/5 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                All production code adheres to strict modular design principles, comprehensive typing, deterministic seeding in PyTorch, and clean component isolation in React.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
