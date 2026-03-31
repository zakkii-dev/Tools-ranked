'use client';
// components/ui/Newsletter.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f5ff]/[0.02] to-transparent" />
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#00f5ff]/5 blur-[100px] pointer-events-none" />
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#bf00ff]/5 blur-[100px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-[#00f5ff]/20 bg-[#00f5ff]/5">
            <Mail className="w-3.5 h-3.5 text-[#00f5ff]" />
            <span className="text-xs font-medium text-[#00f5ff]" style={{ fontFamily: 'var(--font-mono)' }}>
              Weekly Digest
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Stay ahead of the{' '}
            <span className="gradient-text">AI curve</span>
          </h2>

          <p className="text-[#7d8fa8] mb-8 leading-relaxed">
            Every week: the top AI tool launches, deep-dive reviews, and strategies used by 50k+ builders.
            No noise, no spam.
          </p>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-[#00ff88]/10 border border-[#00ff88]/20 text-[#00ff88]"
              >
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">You're in! Check your inbox to confirm.</span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3d4f66]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-[#3d4f66] text-sm focus:outline-none focus:border-[#00f5ff]/40 focus:bg-[#00f5ff]/5 transition-all"
                    style={{ fontFamily: 'var(--font-body)' }}
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm bg-gradient-to-r from-[#00f5ff] to-[#bf00ff] text-black disabled:opacity-60 transition-all hover:shadow-[0_0_30px_rgba(0,245,255,0.3)]"
                >
                  {status === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>Subscribe <ArrowRight className="w-4 h-4" /></>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="mt-4 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
            Join 50,000+ builders · Unsubscribe anytime · Zero spam
          </p>
        </motion.div>
      </div>
    </section>
  );
}
