/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Bolt, 
  Sparkles, 
  AlertTriangle, 
  Lightbulb, 
  Rocket, 
  HelpCircle, 
  Settings,
  X,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { JOB_ROLES } from './constants';
import { analyzeResume, AnalysisResult } from './utils/analyzer';
import ScoreDisplay from './components/ScoreDisplay';

export default function App() {
  const [resumeText, setResumeText] = useState('');
  const [selectedRole, setSelectedRole] = useState(JOB_ROLES[0]);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!resumeText.trim()) return;
    
    setIsAnalyzing(true);
    // Simulate a brief delay for "AI" effect
    setTimeout(() => {
      const analysis = analyzeResume(resumeText);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 800);
  };

  const clearAnalysis = () => {
    setResult(null);
    setResumeText('');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md fixed top-0 w-full z-50 border-b border-border-subtle shadow-sm">
        <div className="flex justify-between items-center h-16 max-w-7xl mx-auto px-6 w-full">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2 rounded-lg text-white flex items-center justify-center">
              <FileText size={20} />
            </div>
            <span className="text-lg font-bold tracking-tight text-text-main">AI Resume Analyzer</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="text-primary border-b-2 border-primary pb-1">Dashboard</a>
            <a href="#" className="text-text-muted hover:text-text-main transition-colors">History</a>
            <a href="#" className="text-text-muted hover:text-text-main transition-colors">Resources</a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 text-text-muted hover:bg-slate-50 rounded-full transition-colors">
              <HelpCircle size={20} />
            </button>
            <button className="p-2 text-text-muted hover:bg-slate-50 rounded-full transition-colors">
              <Settings size={20} />
            </button>
            <div className="h-8 w-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Profile"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mt-24 mb-16 flex-1 w-full max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Input Section */}
          <motion.section 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6"
          >
            <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-text-main">Analyze Your Resume</h2>
                {result && (
                  <button 
                    onClick={clearAnalysis}
                    className="text-text-muted hover:text-red-500 transition-colors flex items-center gap-1 text-sm font-medium"
                  >
                    <X size={16} /> Clear
                  </button>
                )}
              </div>

              <div className="space-y-6">
                {/* Upload Area */}
                <div>
                  <label className="text-sm font-bold text-text-muted mb-3 block">Upload Resume</label>
                  <div className="border-2 border-dashed border-border-subtle rounded-xl p-8 flex flex-col items-center justify-center bg-surface-bg hover:bg-slate-100 transition-all cursor-pointer group">
                    <Upload className="text-primary mb-2 group-hover:scale-110 transition-transform" size={40} />
                    <p className="font-semibold text-text-main">Drag and drop or click to upload</p>
                    <p className="text-sm text-text-muted mt-1">PDF or DOCX (Max 5MB)</p>
                  </div>
                </div>

                {/* Job Role Selection */}
                <div>
                  <label className="text-sm font-bold text-text-muted mb-3 block">Select Job Role</label>
                  <select 
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full bg-white border border-border-subtle rounded-lg p-3 text-text-main focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none appearance-none"
                  >
                    {JOB_ROLES.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>

                {/* Resume Text Content */}
                <div>
                  <label className="text-sm font-bold text-text-muted mb-3 block">Resume Content</label>
                  <textarea 
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    className="w-full h-48 bg-white border border-border-subtle rounded-xl p-4 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none resize-none"
                    placeholder="Paste your resume text here... or upload a file above."
                  />
                </div>

                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !resumeText.trim()}
                  className="w-full bg-primary text-white font-bold py-4 rounded-xl shadow-lg hover:bg-primary-dark active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Bolt size={20} />
                    </motion.div>
                  ) : (
                    <>
                      Analyze Resume <Bolt size={20} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.section>

          {/* Results Section */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-6 min-h-[500px]"
          >
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  {/* Score Card */}
                  <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-text-muted uppercase tracking-wider mb-1">Resume Score</p>
                      <h3 className="text-2xl font-bold text-text-main mb-2">
                        {result.score >= 80 ? 'Excellent Work!' : result.score >= 60 ? 'Great Progress!' : 'Needs Improvement'}
                      </h3>
                      <p className="text-sm text-text-muted leading-relaxed">
                        Your resume is stronger than {result.score - 5}% of applicants for the {selectedRole} role.
                      </p>
                    </div>
                    <ScoreDisplay score={result.score} />
                  </div>

                  {/* Skills Card */}
                  <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="text-primary" size={20} />
                      <h3 className="font-bold text-text-main">Skills Identified</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.identifiedSkills.length > 0 ? (
                        result.identifiedSkills.map(skill => (
                          <span 
                            key={skill}
                            className="bg-slate-100 text-text-main px-3 py-1.5 rounded-full text-xs font-semibold border border-slate-200"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <p className="text-sm text-text-muted italic">No specific skills detected in the text.</p>
                      )}
                    </div>
                  </div>

                  {/* Two Column Section: Missing & Suggestions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-sm">
                      <div className="flex items-center gap-2 mb-4">
                        <AlertTriangle className="text-amber-500" size={20} />
                        <h3 className="font-bold text-text-main">Missing Sections</h3>
                      </div>
                      <ul className="space-y-3">
                        {result.missingSections.length > 0 ? (
                          result.missingSections.map(section => (
                            <li key={section} className="flex items-center gap-2 text-sm text-text-main">
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                              {section}
                            </li>
                          ))
                        ) : (
                          <li className="flex items-center gap-2 text-sm text-green-600 font-medium">
                            <CheckCircle2 size={16} /> All sections present
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="bg-white rounded-2xl border border-border-subtle p-6 shadow-sm">
                      <div className="flex items-center gap-2 mb-4">
                        <Lightbulb className="text-emerald-500" size={20} />
                        <h3 className="font-bold text-text-main">Suggestions</h3>
                      </div>
                      <ul className="space-y-3">
                        {result.suggestions.map((suggestion, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-text-main">
                            <span className="text-text-muted">•</span>
                            {suggestion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Banner */}
                  <div className="bg-primary text-white rounded-2xl p-6 relative overflow-hidden group">
                    <div className="relative z-10">
                      <h4 className="text-lg font-bold mb-2">Expert Feedback Available</h4>
                      <p className="text-sm text-blue-100 mb-4 max-w-[85%]">
                        Get a detailed review from our career experts to optimize your resume for applicant tracking systems.
                      </p>
                      <button className="bg-white text-primary px-5 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 transition-colors shadow-sm">
                        Learn More
                      </button>
                    </div>
                    <Rocket 
                      className="absolute -right-4 -bottom-4 text-white/10 w-32 h-32 rotate-12 group-hover:rotate-0 transition-transform duration-500" 
                    />
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl border border-border-subtle p-12 shadow-sm flex flex-col items-center justify-center text-center h-full"
                >
                  <div className="bg-slate-50 p-6 rounded-full mb-4">
                    <Sparkles className="text-slate-300" size={48} />
                  </div>
                  <h3 className="text-xl font-bold text-text-main mb-2">Ready for Analysis</h3>
                  <p className="text-text-muted text-sm max-w-[280px]">
                    Paste your resume text or upload a file on the left to see your score and improvements.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border-subtle mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-text-main">AI Resume Analyzer</span>
            <span className="text-slate-300 hidden md:block">|</span>
            <p className="text-xs text-text-muted">© 2024 AI Resume Analyzer. Precision-engineered for career growth.</p>
          </div>
          <div className="flex gap-6 text-xs font-semibold text-text-muted">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">API Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
