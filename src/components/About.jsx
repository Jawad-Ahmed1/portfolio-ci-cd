import React from 'react';
import { Brain, Cpu, Database, Network, Award, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About({ onOpenResume }) {
  const capabilities = [
    {
      icon: Cpu,
      title: "Generative AI & Distributed Inference",
      description: "Architecting decentralized model execution engines. Experience with GGUF prompt batching, llama.cpp, Petals pipeline parallel layers, and P2P weight streaming.",
      badge: "Core Focus"
    },
    {
      icon: Database,
      title: "RAG & Vector Knowledge Systems",
      description: "Developing production-grade Retrieval-Augmented Generation workflows using LangChain, FAISS vector indexing, dense semantic embeddings, and anti-hallucination citation checks.",
      badge: "High Precision"
    },
    {
      icon: Brain,
      title: "Deep Learning & Neural Networks",
      description: "Mathematical modeling with PyTorch and Scikit-learn. Specialized in severe class imbalance handling (Focal Loss, SMOTE) and Transformer attention mechanisms.",
      badge: "PyTorch & Math"
    },
    {
      icon: Network,
      title: "Full-Stack AI Engineering",
      description: "Translating complex backend models and distributed microservices into intuitive, reactive web interfaces with React.js, Tailwind CSS, REST APIs, and WebSockets.",
      badge: "Production Ready"
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-white/5 bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Bridging Deep Learning Theory with Distributed Systems Architecture
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
            I am a 7th semester Computer Science student at <strong className="text-slate-200">Riphah International University</strong> in Lahore, Pakistan, committed to solving real-world challenges at the intersection of Artificial Intelligence, Machine Learning, and scalable web engineering.
          </p>
        </div>

        {/* Narrative & Philosophy Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl space-y-5 text-left text-slate-300">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              <span>Background & Engineering Philosophy</span>
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-slate-400">
              My technical journey began with core algorithmic computer science, quickly focusing on 
              <span className="text-slate-200 font-medium"> Machine Learning, Deep Neural Networks, and Generative AI</span>. 
              Rather than treating AI models as black-box APIs, I focus on the internal mechanics: 
              matrix operations, attention maps, prompt slicing, distributed layer scheduling, and dense vector similarity search.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-400">
              During my React Developer internship at <strong className="text-slate-200">Anene Enterprise LLC</strong>, I mastered production frontend engineering, component lifecycle management, and REST API integration. This allows me to build the full AI product loop—from training and fine-tuning models in PyTorch to orchestrating them in FastAPI/Docker and delivering elegant user experiences in React.
            </p>

            <div className="pt-3 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Distributed Computing (GGUF & Petals)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Production LangChain RAG & FAISS</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>PyTorch Deep Learning & Focal Loss</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>React.js, Tailwind CSS & RESTful APIs</span>
              </div>
            </div>
          </div>

          {/* Education & Certs Quick Panel */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-emerald-400">ACADEMICS</span>
                  <h4 className="text-base font-bold text-white mt-1">Bachelor of Science in Computer Science (BSCS)</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Riphah International University, Lahore</p>
                </div>
                <BookOpen className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>7th Semester</span>
                <span className="text-emerald-400 font-semibold">Graduation: 2027</span>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-mono text-cyan-400">PROFESSIONAL PRACTICE</span>
                  <h4 className="text-base font-bold text-white mt-1">React Developer Intern</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Anene Enterprise LLC</p>
                </div>
                <Award className="w-5 h-5 text-cyan-400 flex-shrink-0" />
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>July 2025 – November 2025</span>
                <span className="text-cyan-400 font-semibold">4 Months</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-dark-950/80 border border-white/5 flex items-center justify-between">
              <span className="text-xs text-slate-400">Interested in reading my complete background?</span>
              <button
                onClick={onOpenResume}
                className="text-xs font-mono text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
              >
                Inspect CV →
              </button>
            </div>

          </div>

        </div>

        {/* 4 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div key={idx} className="glass-card p-6 rounded-xl flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                      {cap.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                    {cap.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
