import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { experience, education } from '../data/portfolioData';

export default function Experience({ onOpenResume }) {
  return (
    <section id="experience" className="py-24 relative border-t border-white/5 bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER TIMELINE & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Experience, Education & Certifications
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Proven industry software engineering practice paired with rigorous computer science academics and verified machine learning credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left items-start">
          
          {/* Left Column: Work Experience */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
              <Briefcase className="w-5 h-5 text-emerald-400" />
              <span>Industry Experience</span>
            </h3>

            {experience.map((exp, idx) => (
              <div key={idx} className="glass-panel p-6 sm:p-8 rounded-2xl border-l-4 border-l-emerald-500 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                    <div className="text-emerald-400 font-mono text-sm font-semibold mt-0.5">
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      {exp.period}
                    </span>
                    <span className="text-emerald-400/80">{exp.type}</span>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="space-y-2">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    Key Deliverables & Responsibilities:
                  </div>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills used */}
                <div className="pt-3 border-t border-white/5 flex flex-wrap gap-1.5">
                  {exp.skills.map((s) => (
                    <span key={s} className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-dark-950 text-slate-300 border border-white/5">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Quick Resume Link Box */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h5 className="text-sm font-bold text-white">Looking for the formal document?</h5>
                <p className="text-xs text-slate-400">Download or inspect the official PDF version of my CV.</p>
              </div>
              <button
                onClick={onOpenResume}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-dark-950 text-xs font-bold font-mono transition-colors flex items-center gap-1.5 flex-shrink-0"
              >
                <span>View Full CV</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Education Box */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <span>Education</span>
              </h3>

              <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      Undergraduate Degree
                    </span>
                    <h4 className="text-base font-bold text-white mt-2">
                      {education.degree}
                    </h4>
                    <p className="text-xs text-slate-300 mt-1">
                      {education.institution}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-cyan-300 font-semibold">{education.status}</span>
                  <span>Expected: {education.expectedGraduation}</span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed pt-1">
                  {education.details}
                </p>
              </div>
            </div>

            {/* Certifications Box */}
            <div className="space-y-4 pt-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-emerald-400" />
                <span>Verified Certifications</span>
              </h3>

              <div className="space-y-3">
                {education.certifications.map((cert, idx) => (
                  <div key={idx} className="glass-card p-4 rounded-xl space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
                        {cert.title}
                      </h5>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex-shrink-0">
                        {cert.date}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                      <span>{cert.issuer}</span>
                      <span className="text-slate-500 text-[11px]">{cert.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
