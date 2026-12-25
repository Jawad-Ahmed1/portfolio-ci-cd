import React, { useState } from 'react';
import { 
  Terminal, 
  ExternalLink, 
  Github, 
  Layers, 
  ShieldCheck, 
  Cpu, 
  Database, 
  Zap, 
  ChevronRight,
  Sparkles,
  Play
} from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects({ onSelectLabTab }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedProject, setExpandedProject] = useState(null);

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Generative AI & LLMs', value: 'genai' },
    { label: 'RAG & Vector Search', value: 'rag' },
    { label: 'Machine Learning', value: 'ml' }
  ];

  const filteredProjects = projects.filter(p => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'genai') return p.category.includes('Generative AI');
    if (activeFilter === 'rag') return p.category.includes('RAG');
    if (activeFilter === 'ml') return p.category.includes('Machine Learning');
    return true;
  });

  return (
    <section id="projects-broken" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-left">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
              <span>FEATURED WORK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              AI Systems & Distributed Engineering
            </h2>
            <p className="mt-3 text-base text-slate-400">
              High-impact solutions spanning volunteer-computing LLM inference, enterprise RAG knowledge hubs, and deep fraud classification networks.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeFilter === f.value
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-dark-900/60 text-slate-400 hover:text-slate-200 border border-white/5 hover:border-white/10'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured;
            const isExpanded = expandedProject === project.id;

            return (
              <div
                key={project.id}
                className={`glass-panel rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 border ${
                  isFeatured 
                    ? 'border-emerald-500/30 shadow-lg shadow-emerald-500/5 hover:border-emerald-500/50' 
                    : 'border-white/10 hover:border-white/20'
                } text-left`}
              >
                {/* Project Header Banner */}
                <div className="p-6 border-b border-white/5 bg-gradient-to-b from-white/5 to-transparent">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                      {project.statusBadge}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {project.category.split('/')[0]}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-300/80 font-mono mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Project Body */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      Architectural Highlights:
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {project.highlights.slice(0, isExpanded ? undefined : 3).map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-emerald-400 mt-0.5">•</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    {project.highlights.length > 3 && (
                      <button
                        onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                        className="text-[11px] font-mono text-emerald-400 hover:text-emerald-300 underline underline-offset-2 mt-1"
                      >
                        {isExpanded ? "Show fewer details ▲" : `+ Show ${project.highlights.length - 3} more technical highlights ▼`}
                      </button>
                    )}
                  </div>

                  {/* Stats Ribbon */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5">
                    {project.stats.map((st, i) => (
                      <div key={i} className="p-2 rounded bg-dark-950/60 border border-white/5">
                        <div className="text-[10px] text-slate-400 truncate">{st.label}</div>
                        <div className="text-xs font-mono font-semibold text-slate-200 truncate">{st.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Footer Controls */}
                <div className="px-6 py-4 bg-dark-950/80 border-t border-white/5 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onSelectLabTab(
                      project.id === 'computetorrent' ? 'slicer' :
                      project.id === 'intellidocs' ? 'rag' : 'fraud'
                    )}
                    className="flex-1 py-2 px-3 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Live Simulator Lab</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-slate-400 hover:text-white bg-dark-900 hover:bg-dark-850 border border-white/10 rounded-lg transition-colors"
                    title="View GitHub Code"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
