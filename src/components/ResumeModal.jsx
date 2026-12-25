import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  Mail, 
  Phone, 
  Linkedin, 
  Github 
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textCV = `JAWAD AHMED JAVED
Lahore, Pakistan
+92 328 4869344 — chjawadjutt468@gmail.com
LinkedIn: https://www.linkedin.com/in/jawad-ahmed-578923299/
AI/ML Engineer | Generative AI — Machine Learning — Deep Learning

PROFESSIONAL SUMMARY
Computer Science student currently in the 7th semester with a focus on Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI. Hands-on experience building AI applications using Python, PyTorch, Large Language Models, RAG, LangChain, embeddings, vector search, and AI agents. Also experienced in full-stack web development using React.js, Node.js, Express.js, and MongoDB. Seeking an AI/ML or Generative AI Engineer Internship to apply practical AI development skills and gain industry experience.

TECHNICAL PROFICIENCIES
• AI / ML: Machine Learning, Scikit-learn, Classification, Regression
• Deep Learning: PyTorch, Neural Networks, Transformers, Hugging Face
• RAG / AI: LangChain, RAG, Embeddings, FAISS, Vector Databases, Vector Search, AI Agents
• Programming: Python, JavaScript, SQL
• Web / Backend: React.js, Node.js, Express.js, Next.js, Tailwind CSS, REST APIs
• Databases: MongoDB, PostgreSQL, MySQL, SQLAlchemy
• Tools: Git, GitHub, Docker, Streamlit, VS Code

PROJECTS
• ComputeTorrent (Generative AI / Distributed LLM Inference): P2P distributed inference network running partitioned LLMs across volunteer and LAN nodes with llama.cpp, Petals, WebTorrent weight streaming, and Merkle receipts.
• IntelliDocs – Enterprise AI Knowledge Hub (Generative AI / RAG): Enterprise RAG QA engine utilizing LangChain, FAISS vector search, and strict citation grounding.
• Credit Card Fraud Detection (Machine Learning / PyTorch): Deep neural network classifier handling extreme 99.8% : 0.2% class imbalance using Focal Loss and SMOTE (0.92+ PR-AUC).

EXPERIENCE
• Anene Enterprise LLC — React Developer Intern (July 2025 – November 2025)
  - Successfully completed a four-month internship as a React Developer.
  - Worked with React.js, JavaScript, Tailwind CSS, and REST APIs.
  - Developed responsive user interfaces and reusable React components.

EDUCATION
• Bachelor of Science in Computer Science (BSCS)
  Riphah International University, Lahore (7th Semester • Expected Graduation: 2027)

CERTIFICATIONS
• Introduction to Deep Learning with PyTorch – DataCamp
• AWS Academy Cloud Foundations – AWS Academy
• React Developer Internship Certificate – Anene Enterprise LLC`;

    navigator.clipboard.writeText(textCV);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      
      {/* Container */}
      <div className="relative w-full max-w-4xl bg-dark-900 border border-white/15 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col my-auto">
        
        {/* Top Control Bar (Hidden in Print) */}
        <div className="px-6 py-3.5 bg-dark-850 border-b border-white/10 flex items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-emerald-400" />
            <span className="text-xs sm:text-sm font-bold text-white font-mono">
              Curriculum Vitae — Jawad Ahmed Javed
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-lg bg-dark-950 hover:bg-dark-800 text-slate-300 text-xs font-mono flex items-center gap-1.5 border border-white/10 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-dark-950 font-bold text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors ml-2"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Area */}
        <div className="overflow-y-auto p-6 sm:p-10 bg-slate-950 text-slate-100 font-sans text-left space-y-6 print:p-0 print:bg-white print:text-black">
          
          {/* Document Header */}
          <div className="text-center pb-6 border-b border-white/10 print:border-black/20">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide uppercase text-white print:text-black">
              JAWAD AHMED JAVED
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 print:text-gray-700 mt-1">
              Lahore, Pakistan &nbsp;|&nbsp; +92 328 4869344 &nbsp;|&nbsp; chjawadjutt468@gmail.com
            </p>
            <div className="flex items-center justify-center gap-4 mt-2 text-xs font-mono text-emerald-400 print:text-black">
              <a href="https://github.com/jawadahmedjaved" target="_blank" rel="noreferrer" className="hover:underline">
                GitHub: jawadahmedjaved
              </a>
              <span>•</span>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                LinkedIn: jawad-ahmed
              </a>
            </div>

            <div className="mt-3 pt-3 border-t border-white/5 print:border-black/10">
              <div className="text-sm font-bold uppercase tracking-wider text-slate-200 print:text-black">
                AI / ML Engineer
              </div>
              <div className="text-xs font-medium text-slate-400 print:text-gray-600 mt-0.5">
                Generative AI &nbsp;—&nbsp; Machine Learning &nbsp;—&nbsp; Deep Learning
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-400 print:text-black border-b border-emerald-500/30 print:border-black pb-1">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 print:text-gray-800 leading-relaxed text-justify">
              Computer Science student currently in the 7th semester with a focus on Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI. Hands-on experience building AI applications using Python, PyTorch, Large Language Models, RAG, LangChain, embeddings, vector search, and AI agents. Also experienced in full-stack web development using React.js, Node.js, Express.js, and MongoDB. Seeking an AI/ML or Generative AI Engineer Internship to apply practical AI development skills and gain industry experience.
            </p>
          </div>

          {/* Technical Proficiencies */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-400 print:text-black border-b border-emerald-500/30 print:border-black pb-1">
              TECHNICAL PROFICIENCIES
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-xs">
              <div>
                <strong className="text-white print:text-black">AI / ML:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">Machine Learning, Scikit-learn, Classification, Regression</span>
              </div>
              <div>
                <strong className="text-white print:text-black">Deep Learning:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">PyTorch, Neural Networks, Transformers, Hugging Face</span>
              </div>
              <div>
                <strong className="text-white print:text-black">RAG / AI:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">LangChain, RAG, Embeddings, FAISS, Vector Databases, Vector Search, AI Agents</span>
              </div>
              <div>
                <strong className="text-white print:text-black">Programming:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">Python, JavaScript, SQL</span>
              </div>
              <div>
                <strong className="text-white print:text-black">Web / Backend:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">React.js, Node.js, Express.js, Next.js, Tailwind CSS, REST APIs</span>
              </div>
              <div>
                <strong className="text-white print:text-black">Databases:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">MongoDB, PostgreSQL, MySQL, SQLAlchemy</span>
              </div>
              <div className="sm:col-span-2">
                <strong className="text-white print:text-black">Tools:</strong>{' '}
                <span className="text-slate-300 print:text-gray-800">Git, GitHub, Docker, Streamlit, VS Code</span>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-400 print:text-black border-b border-emerald-500/30 print:border-black pb-1">
              PROJECTS
            </h2>
            
            <div className="space-y-1">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold text-white print:text-black">ComputeTorrent</h3>
                <span className="text-xs font-mono italic text-emerald-400 print:text-gray-600">
                  Generative AI / Distributed LLM Inference
                </span>
              </div>
              <p className="text-xs text-slate-300 print:text-gray-800 leading-relaxed">
                Peer-to-peer distributed computing network that partitions LLM workloads (GGUF llama.cpp and Petals transformer layers) across volunteer nodes with WebTorrent weight streaming, prompt slicing, replica agreement, and VeriLLM-inspired Merkle verification receipts.
              </p>
            </div>

            <div className="space-y-1 pt-1">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold text-white print:text-black">Credit Card Fraud Detection</h3>
                <span className="text-xs font-mono italic text-emerald-400 print:text-gray-600">
                  Machine Learning / PyTorch
                </span>
              </div>
              <p className="text-xs text-slate-300 print:text-gray-800 leading-relaxed">
                Deep neural network classifier handling extreme 99.8% to 0.2% class imbalance using custom PyTorch Focal Loss, SMOTE oversampling, and precision-recall threshold optimization (0.92+ PR-AUC).
              </p>
            </div>

            <div className="space-y-1 pt-1">
              <div className="flex justify-between items-baseline">
                <h3 className="text-sm font-bold text-white print:text-black">IntelliDocs – Enterprise AI Knowledge Hub</h3>
                <span className="text-xs font-mono italic text-emerald-400 print:text-gray-600">
                  Generative AI / RAG
                </span>
              </div>
              <p className="text-xs text-slate-300 print:text-gray-800 leading-relaxed">
                Production-ready Retrieval-Augmented Generation platform utilizing LangChain, dense FAISS vector indexing, semantic boundary chunking, and strict anti-hallucination citation grounding.
              </p>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-400 print:text-black border-b border-emerald-500/30 print:border-black pb-1">
              EXPERIENCE
            </h2>
            <div>
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-sm font-bold text-white print:text-black">Anene Enterprise LLC</h3>
                  <div className="text-xs italic text-slate-300 print:text-gray-700">React Developer Intern</div>
                </div>
                <div className="text-xs font-mono text-slate-400 print:text-gray-600">
                  July 2025 – November 2025
                </div>
              </div>
              <ul className="list-disc list-outside ml-4 mt-2 space-y-1 text-xs text-slate-300 print:text-gray-800">
                <li>Successfully completed a four-month internship as a React Developer.</li>
                <li>Worked with React.js, JavaScript, Tailwind CSS, and REST APIs.</li>
                <li>Developed responsive user interfaces and reusable React components.</li>
              </ul>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-400 print:text-black border-b border-emerald-500/30 print:border-black pb-1">
              EDUCATION
            </h2>
            <div className="flex justify-between items-baseline">
              <div>
                <h3 className="text-sm font-bold text-white print:text-black">
                  Bachelor of Science in Computer Science (BSCS)
                </h3>
                <div className="text-xs text-slate-300 print:text-gray-700">
                  Riphah International University, Lahore
                </div>
              </div>
              <div className="text-right text-xs font-mono text-slate-400 print:text-gray-600">
                <div>7th Semester</div>
                <div className="font-semibold text-emerald-400 print:text-black">Expected Graduation: 2027</div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-400 print:text-black border-b border-emerald-500/30 print:border-black pb-1">
              CERTIFICATIONS
            </h2>
            <ul className="list-disc list-outside ml-4 space-y-1 text-xs text-slate-300 print:text-gray-800">
              <li>Introduction to Deep Learning with PyTorch – DataCamp</li>
              <li>AWS Academy Cloud Foundations – AWS Academy</li>
              <li>React Developer Internship Certificate – Anene Enterprise LLC</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}
