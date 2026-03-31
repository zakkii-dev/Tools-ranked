'use client';
// app/newsletter/page.tsx — standalone newsletter page
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle, Loader2, Sparkles } from 'lucide-react';
import { PageTransition } from '@/components/ui/PageTransition';

const perks = [
  { emoji: '🚀', text: 'Top AI tool launches every week, curated and explained' },
  { emoji: '🔬', text: 'Deep-dive reviews before the hype cycle peaks' },
  { emoji: '💡', text: 'Tactical frameworks for using AI in your workflow' },
  { emoji: '📊', text: 'Benchmark comparisons with actual data' },
  { emoji: '🔒', text: 'Zero sponsored content. Ever.' },
];

export default function NewsletterPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 1600));
    setStatus('success');
  };

  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-24 px-4">
        {/* Background */}
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#00f5ff]/[0.03] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#bf00ff]/[0.04] blur-[100px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            {/* Icon */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00f5ff]/20 to-[#bf00ff]/20 border border-[#00f5ff]/20 items-center justify-center text-2xl mb-8"
            >
              ⚡
            </motion.div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
              The AI signal,{' '}
              <span className="gradient-text">not the noise</span>
            </h1>

            <p className="text-[#7d8fa8] text-lg mb-10 leading-relaxed">
              50,000+ builders, founders, and engineers get our weekly breakdown. Join them.
            </p>

            {/* Perks */}
            <div className="text-left space-y-3 mb-10 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
              {perks.map((perk, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.07 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-lg">{perk.emoji}</span>
                  <span className="text-sm text-[#7d8fa8]">{perk.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Form */}
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/20 text-center"
                >
                  <CheckCircle className="w-8 h-8 text-[#00ff88] mx-auto mb-3" />
                  <p className="text-white font-semibold mb-1">You're on the list!</p>
                  <p className="text-sm text-[#7d8fa8]">Check your inbox to confirm your subscription.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3d4f66]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-[#3d4f66] text-sm focus:outline-none focus:border-[#00f5ff]/40 transition-all"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(0,245,255,0.3)' }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00f5ff] to-[#bf00ff] text-black disabled:opacity-60 whitespace-nowrap"
                  >
                    {status === 'loading' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <> Join Free <ArrowRight className="w-4 h-4" /> </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>

            <p className="mt-5 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
              Free forever · No spam · Unsubscribe in one click
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
