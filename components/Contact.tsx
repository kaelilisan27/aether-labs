'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: 'AI System & Architecture',
    budget: '$50k - $100k',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setError('Please complete all required fields.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    // Simulate secure network submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <section id="contact" className="py-28 max-w-7xl mx-auto px-6 md:px-12 relative">
      <div className="absolute inset-0 glow-gradient pointer-events-none" />

      <div className="max-w-3xl mx-auto glass-panel p-8 md:p-16 rounded-3xl border border-border relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-accent-blue block mb-3">
            // INITIATE ENGAGEMENT
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white mb-4">
            Let&apos;s build what comes next.
          </h2>
          <p className="text-muted font-light text-base">
            Tell us about your project, timeline, and goals. We respond within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="py-16 text-center space-y-6 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="font-display font-bold text-2xl text-white">Transmission Received</div>
            <p className="text-muted text-sm font-light max-w-md mx-auto">
              Thank you, {formState.name}. Your inquiry has been securely routed to our partner team. We will review your specs and reach out shortly.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormState({ name: '', email: '', projectType: 'AI System & Architecture', budget: '$50k - $100k', message: '' });
              }}
              className="px-6 py-3 rounded-full bg-surface border border-border text-white text-xs font-mono hover:bg-white/10 transition-all"
            >
              Send Another Inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono text-muted mb-2">YOUR NAME *</label>
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  className="w-full px-4 py-3.5 rounded-xl bg-surface border border-border text-white placeholder-muted/50 focus:border-accent-blue focus:outline-none transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-2">EMAIL ADDRESS *</label>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="ada@aetherlabs.ai"
                  className="w-full px-4 py-3.5 rounded-xl bg-surface border border-border text-white placeholder-muted/50 focus:border-accent-blue focus:outline-none transition-colors text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono text-muted mb-2">PROJECT SCOPE</label>
                <select
                  value={formState.projectType}
                  onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-surface border border-border text-white focus:border-accent-blue focus:outline-none transition-colors text-sm"
                >
                  <option>AI System & Architecture</option>
                  <option>Immersive Digital Experience</option>
                  <option>Generative Creative Computing</option>
                  <option>Spatial UI / Custom Interface</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-2">ESTIMATED BUDGET</label>
                <select
                  value={formState.budget}
                  onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-surface border border-border text-white focus:border-accent-blue focus:outline-none transition-colors text-sm"
                >
                  <option>$25k - $50k</option>
                  <option>$50k - $100k</option>
                  <option>$100k - $250k</option>
                  <option>$250k+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-muted mb-2">PROJECT BRIEF & DETAILS *</label>
              <textarea
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Describe your objectives, technical requirements, and target timeline..."
                className="w-full px-4 py-3.5 rounded-xl bg-surface border border-border text-white placeholder-muted/50 focus:border-accent-blue focus:outline-none transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-white text-background font-medium hover:bg-white/90 transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/5 text-sm tracking-wide disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Transmitting Protocol...</>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-accent-blue" />
                  <span>Submit Project Inquiry</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
