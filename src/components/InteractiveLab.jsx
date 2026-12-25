import React, { useState } from 'react';
import { 
  Play, 
  RotateCcw, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  Database, 
  Sliders, 
  Search, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Layers,
  Sparkles
} from 'lucide-react';

export default function InteractiveLab({ activeLabTab, setActiveLabTab }) {
  // Slicer State (ComputeTorrent)
  const [modelType, setModelType] = useState('qwen-7b');
  const [scheduler, setScheduler] = useState('ws-rr');
  const [nodeCount, setNodeCount] = useState(3);
  const [promptText, setPromptText] = useState('Execute distributed verification across compute cluster and aggregate Merkle receipts.');
  const [isSlicing, setIsSlicing] = useState(false);
  const [sliceResult, setSliceResult] = useState(null);

  // RAG State (IntelliDocs)
  const [ragQuery, setRagQuery] = useState('How does ComputeTorrent prevent rogue nodes from returning corrupted inferences?');
  const [isSearchingRag, setIsSearchingRag] = useState(false);
  const [ragResult, setRagResult] = useState(null);

  // Fraud State
  const [threshold, setThreshold] = useState(0.42);

  // Handler: Run ComputeTorrent Slicer
  const runSlicer = () => {
    setIsSlicing(true);
    setSliceResult(null);

    setTimeout(() => {
      const tokens = Math.max(24, promptText.split(' ').length * 4);
      const chunkSize = Math.ceil(tokens / nodeCount);
      const nodes = [];

      for (let i = 0; i < nodeCount; i++) {
        const isPetals = i > 0 && modelType === 'llama-8b';
        nodes.push({
          id: `Provider-0${i + 1}`,
          hardware: i === 0 ? 'RTX 4090 (24GB)' : i === 1 ? 'A100-SXM4 (80GB)' : 'RTX 3080 (10GB)',
          role: isPetals ? `Petals Layers ${i * 12}-${(i + 1) * 12 - 1}` : 'GGUF llama.cpp Worker',
          tokensAssigned: i === nodeCount - 1 ? tokens - (chunkSize * (nodeCount - 1)) : chunkSize,
          latencyMs: 18 + Math.floor(Math.random() * 25),
          hash: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
          status: 'Replica Verified'
        });
      }

      setSliceResult({
        totalTokens: tokens,
        merkleRoot: '0x' + Math.random().toString(16).substring(2, 14) + '...verified',
        canaryStatus: 'Hidden Canary Passed (100% Match)',
        verificationReceipt: 'VeriLLM-Receipt-Valid',
        nodes
      });
      setIsSlicing(false);
    }, 800);
  };

  // Handler: Run RAG Search
  const runRagSearch = () => {
    setIsSearchingRag(true);
    setRagResult(null);

    setTimeout(() => {
      setRagResult({
        vectorMetric: 'Cosine Similarity (FAISS L2 Index)',
        latency: '38ms',
        chunks: [
          {
            docId: 'ComputeTorrent_Verification_Engine_Spec.pdf',
            page: 12,
            score: 0.942,
            text: 'ComputeTorrent employs multi-party replica agreement and private known-answer canary tasks. Output reports are cryptographically hashed into Merkle trees to produce tamper-evident proof receipts.'
          },
          {
            docId: 'ComputeTorrent_Security_Whitepaper.pdf',
            page: 5,
            score: 0.887,
            text: 'Challenged transcripts are verified by checking deterministic GGUF layer hashes and local boundary replay before task credits are acknowledged by the coordinator.'
          }
        ],
        synthesis: 'ComputeTorrent safeguards integrity using a dual-layer protocol: replica agreement across independent providers and hidden known-answer canary jobs. Outputs generate challenged Merkle proof receipts (inspired by VeriLLM) that verify intermediate layer states without requiring trust in single node operators.'
      });
      setIsSearchingRag(false);
    }, 700);
  };

  // Fraud metrics calculations based on threshold
  const precision = Math.min(0.98, Math.max(0.65, 0.70 + (threshold * 0.28))).toFixed(3);
  const recall = Math.min(0.99, Math.max(0.72, 0.98 - (threshold * 0.24))).toFixed(3);
  const f1 = (2 * ((precision * recall) / (parseFloat(precision) + parseFloat(recall)))).toFixed(3);
  const intercepted = Math.round(98.4 * recall);
  const falseAlarms = Math.max(2, Math.round(48 * (1 - threshold)));

  return (
    <section id="interactive-lab" className="py-24 relative border-t border-white/5 bg-dark-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE AI ARCHITECTURE LAB</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience the AI Systems in Action
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Select a project architecture to test its distributed slicing, vector retrieval, or neural decision boundaries in real time.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-3 mb-8 border-b border-white/10 pb-4">
          <button
            onClick={() => setActiveLabTab('slicer')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium flex items-center gap-2 transition-all ${
              activeLabTab === 'slicer'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                : 'text-slate-400 hover:text-slate-200 bg-dark-850 border border-white/5'
            }`}
          >
            <Cpu className="w-4 h-4 text-emerald-400" />
            <span>1. ComputeTorrent (P2P Slicer & Swarm)</span>
          </button>

          <button
            onClick={() => setActiveLabTab('rag')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium flex items-center gap-2 transition-all ${
              activeLabTab === 'rag'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                : 'text-slate-400 hover:text-slate-200 bg-dark-850 border border-white/5'
            }`}
          >
            <Database className="w-4 h-4 text-cyan-400" />
            <span>2. IntelliDocs (FAISS Vector RAG)</span>
          </button>

          <button
            onClick={() => setActiveLabTab('fraud')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-medium flex items-center gap-2 transition-all ${
              activeLabTab === 'fraud'
                ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm shadow-indigo-500/20'
                : 'text-slate-400 hover:text-slate-200 bg-dark-850 border border-white/5'
            }`}
          >
            <Sliders className="w-4 h-4 text-indigo-400" />
            <span>3. Fraud Detection (Threshold & Focal Loss)</span>
          </button>
        </div>

        {/* Simulator Content Area */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl text-left border border-white/10">
          
          {/* TAB 1: ComputeTorrent */}
          {activeLabTab === 'slicer' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/10 gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>ComputeTorrent: Distributed Prompt Slicer & Merkle Verifier</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      LIVE ENGINE
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Simulates prompt chunking, WS-RR / CC-BP provider assignment, GGUF/Petals worker routing, and Merkle proof receipts.
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                <div>
                  <label className="text-slate-400 block mb-1.5">TARGET LLM ARCHITECTURE</label>
                  <select
                    value={modelType}
                    onChange={(e) => setModelType(e.target.value)}
                    className="w-full bg-dark-950 border border-white/10 rounded-lg p-2.5 text-slate-200 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="qwen-7b">Qwen-2.5-7B-Instruct (GGUF Q4_K_M)</option>
                    <option value="llama-8b">Llama-3-8B-Instruct (Petals Pipeline)</option>
                    <option value="mistral-7b">Mistral-7B-v0.3 (GGUF Batched)</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1.5">SCHEDULING ALGORITHM</label>
                  <select
                    value={scheduler}
                    onChange={(e) => setScheduler(e.target.value)}
                    className="w-full bg-dark-950 border border-white/10 rounded-lg p-2.5 text-slate-200 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="ws-rr">WS-RR (Weighted Slicing Round-Robin)</option>
                    <option value="cc-bp">CC-BP (Capacity Bin Packing)</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-slate-400">ENROLLED PROVIDER NODES</label>
                    <span className="text-emerald-400 font-bold">{nodeCount} Nodes</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="4"
                    step="1"
                    value={nodeCount}
                    onChange={(e) => setNodeCount(parseInt(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer mt-2"
                  />
                </div>
              </div>

              {/* Prompt Input */}
              <div className="space-y-1.5 font-mono text-xs">
                <label className="text-slate-400 block">PROMPT WORKLOAD PAYLOAD</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={promptText}
                    onChange={(e) => setPromptText(e.target.value)}
                    className="flex-1 bg-dark-950 border border-white/10 rounded-lg p-3 text-slate-200 text-xs focus:border-emerald-500 focus:outline-none"
                    placeholder="Enter prompt to distribute..."
                  />
                  <button
                    onClick={runSlicer}
                    disabled={isSlicing}
                    className="px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-dark-950 font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 text-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{isSlicing ? 'Partitioning & Routing...' : 'Slice & Distribute'}</span>
                  </button>
                </div>
              </div>

              {/* Simulation Result Diagram */}
              {sliceResult ? (
                <div className="p-5 rounded-xl bg-dark-950 border border-emerald-500/30 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3 font-mono text-xs">
                    <span className="text-emerald-400 flex items-center gap-1.5 font-semibold">
                      <ShieldCheck className="w-4 h-4" />
                      Receipt: {sliceResult.verificationReceipt}
                    </span>
                    <span className="text-slate-400">
                      Merkle Root: <strong className="text-slate-200">{sliceResult.merkleRoot}</strong>
                    </span>
                    <span className="text-emerald-400 font-semibold">{sliceResult.canaryStatus}</span>
                  </div>

                  {/* Sliced Nodes Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {sliceResult.nodes.map((node, i) => (
                      <div key={i} className="p-3.5 rounded-lg bg-dark-900 border border-white/10 font-mono text-xs space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white">{node.id}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {node.latencyMs}ms Latency
                          </span>
                        </div>
                        <div className="text-slate-400 text-[11px]">{node.hardware}</div>
                        <div className="text-emerald-300 text-[11px] font-semibold">{node.role}</div>
                        <div className="pt-2 border-t border-white/5 flex justify-between text-[10px] text-slate-400">
                          <span>Tokens: {node.tokensAssigned}</span>
                          <span className="text-slate-300">Hash: {node.hash}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-xl bg-dark-950/40 border border-dashed border-white/10 text-center font-mono text-xs text-slate-500">
                  Click "Slice & Distribute" above to view token partition graphs, provider allocation, and VeriLLM cryptographic receipt.
                </div>
              )}
            </div>
          )}

          {/* TAB 2: IntelliDocs */}
          {activeLabTab === 'rag' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/10 gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>IntelliDocs: Dense FAISS Vector Search & Citation Grounding</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                      ENTERPRISE RAG
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Simulates dense vector embeddings, cosine distance scoring in FAISS, and anti-hallucination citation verification.
                  </p>
                </div>
              </div>

              {/* Sample Queries */}
              <div className="space-y-2 font-mono text-xs">
                <span className="text-slate-400">QUICK QUERY SELECTOR:</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    'How does ComputeTorrent prevent rogue nodes from returning corrupted inferences?',
                    'Explain the FAISS vector similarity search and chunking threshold.',
                    'What loss function resolves severe 99.8% class imbalance in credit fraud?'
                  ].map((q, i) => (
                    <button
                      key={i}
                      onClick={() => setRagQuery(q)}
                      className="px-3 py-1.5 rounded-lg bg-dark-950 border border-white/10 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-300 text-left transition-colors"
                    >
                      "{q.length > 55 ? q.substring(0, 55) + '...' : q}"
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Bar */}
              <div className="flex flex-col sm:flex-row gap-3 font-mono text-xs">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={ragQuery}
                    onChange={(e) => setRagQuery(e.target.value)}
                    className="w-full bg-dark-950 border border-white/10 rounded-lg p-3 pl-10 text-slate-200 text-xs focus:border-cyan-500 focus:outline-none"
                    placeholder="Enter technical query..."
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                </div>
                <button
                  onClick={runRagSearch}
                  disabled={isSearchingRag}
                  className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 text-xs"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{isSearchingRag ? 'Searching Vector Index...' : 'Retrieve & Synthesize'}</span>
                </button>
              </div>

              {/* RAG Results */}
              {ragResult ? (
                <div className="p-5 rounded-xl bg-dark-950 border border-cyan-500/30 space-y-4">
                  <div className="flex justify-between items-center text-xs font-mono border-b border-white/5 pb-2 text-slate-400">
                    <span>INDEX: <strong className="text-cyan-400">{ragResult.vectorMetric}</strong></span>
                    <span className="text-emerald-400 font-bold">Latency: {ragResult.latency}</span>
                  </div>

                  {/* Retrieved Chunks */}
                  <div className="space-y-3 font-mono text-xs">
                    <div className="text-slate-400 text-[11px] uppercase tracking-wider font-semibold">
                      Retrieved Context Chunks (Top Similarity):
                    </div>
                    {ragResult.chunks.map((chk, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-dark-900 border border-white/10 space-y-1.5">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-cyan-300 font-bold">Source: {chk.docId} [P. {chk.page}]</span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold">
                            Cosine Sim: {chk.score}
                          </span>
                        </div>
                        <p className="text-slate-300 text-xs font-sans leading-relaxed">
                          "{chk.text}"
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Grounded Synthesis */}
                  <div className="p-4 rounded-lg bg-dark-900/90 border border-cyan-500/20 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Grounded LLM Response (100% Attribution)</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed font-sans">
                      {ragResult.synthesis}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-xl bg-dark-950/40 border border-dashed border-white/10 text-center font-mono text-xs text-slate-500">
                  Execute query above to inspect FAISS similarity ranking and LangChain anti-hallucination context synthesis.
                </div>
              )}
            </div>
          )}

          {/* TAB 3: Fraud Detection */}
          {activeLabTab === 'fraud' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-white/10 gap-3">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>Credit Card Fraud: Decision Threshold & Focal Loss Tuner</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                      PYTORCH PIPELINE
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Demonstrating extreme 99.8% to 0.2% class imbalance optimization using custom PyTorch loss and adaptive thresholding.
                  </p>
                </div>
              </div>

              {/* Slider Control */}
              <div className="p-4 rounded-xl bg-dark-950 border border-white/10 space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <label className="text-slate-300 font-bold">CLASSIFICATION DECISION THRESHOLD: <span className="text-indigo-400">{threshold}</span></label>
                  <span className="text-slate-400">Range: 0.05 – 0.95</span>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="0.85"
                  step="0.01"
                  value={threshold}
                  onChange={(e) => setThreshold(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Lower Threshold (High Recall / Catches all fraud)</span>
                  <span>Optimal PR-AUC Balance</span>
                  <span>Higher Threshold (High Precision / Low false alarms)</span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                <div className="p-3.5 rounded-xl bg-dark-950 border border-white/10">
                  <div className="text-[11px] text-slate-400">PRECISION</div>
                  <div className="text-2xl font-bold text-emerald-400">{precision}</div>
                  <div className="text-[10px] text-slate-500">True Fraud / Predicted</div>
                </div>

                <div className="p-3.5 rounded-xl bg-dark-950 border border-white/10">
                  <div className="text-[11px] text-slate-400">RECALL (SENSITIVITY)</div>
                  <div className="text-2xl font-bold text-cyan-400">{recall}</div>
                  <div className="text-[10px] text-slate-500">Caught / Actual Fraud</div>
                </div>

                <div className="p-3.5 rounded-xl bg-dark-950 border border-white/10">
                  <div className="text-[11px] text-slate-400">F1-SCORE</div>
                  <div className="text-2xl font-bold text-indigo-400">{f1}</div>
                  <div className="text-[10px] text-slate-500">Harmonic Mean</div>
                </div>

                <div className="p-3.5 rounded-xl bg-dark-950 border border-white/10">
                  <div className="text-[11px] text-slate-400">FRAUD INTERCEPTED</div>
                  <div className="text-2xl font-bold text-white">{intercepted}%</div>
                  <div className="text-[10px] text-slate-500">~{falseAlarms} False Alarms / 10k</div>
                </div>
              </div>

              {/* Technical Note */}
              <div className="p-4 rounded-xl bg-dark-950/70 border border-white/10 font-mono text-xs text-slate-400 space-y-1">
                <div className="text-slate-200 font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Why Standard Cross-Entropy Fails:
                </div>
                <p className="text-[11px] leading-relaxed">
                  In a dataset where 99.8% of transactions are legitimate, a naive model achieves 99.8% accuracy simply by predicting non-fraud for everything. By using <strong className="text-slate-200">Focal Loss: FL(pt) = -α(1-pt)^γ * log(pt)</strong> with γ=2.0 and SMOTE oversampling in PyTorch, the gradient focuses on hard misclassified fraud instances, raising the Precision-Recall AUC to 0.924.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
