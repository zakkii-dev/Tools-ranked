'use client';
// app/contact/page.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, Send, CheckCircle, Loader2, Twitter, Github } from 'lucide-react';
import { PageTransition, ScrollReveal } from '@/components/ui/PageTransition';

const topics = ['Tool Submission', 'Contribution / Guest Post', 'Advertising Inquiry', 'Bug Report', 'General Question', 'Partnership'];

const contactCards = [
  {
    icon: Twitter,
    label: 'Twitter / X',
    value: '@toolsranked',
    href: 'https://twitter.com/toolsranked',
    color: '#00f5ff',
    description: 'Fastest response for quick questions',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@toolsranked.com',
    href: 'mailto:hello@toolsranked.com',
    color: '#bf00ff',
    description: 'For detailed inquiries and partnerships',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'toolsranked',
    href: 'https://github.com/toolsranked',
    color: '#00ff88',
    description: 'Open source contributions welcome',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', topic: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim() || form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 1800));
    setStatus('success');
  };

  const update = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-[#bf00ff]/[0.04] blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-25" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block mb-4 text-xs font-medium text-[#bf00ff] uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#bf00ff]/20 bg-[#bf00ff]/5" style={{ fontFamily: 'var(--font-mono)' }}>
              Contact
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5" style={{ fontFamily: 'var(--font-display)' }}>
              Let's{' '}
              <span className="gradient-text">talk</span>
            </h1>
            <p className="text-[#7d8fa8] text-lg leading-relaxed">
              Tool submission? Guest post idea? Partnership? Or just want to say hi? We read everything.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact cards */}
          <div className="lg:col-span-2 space-y-4">
            <ScrollReveal>
              <h2 className="text-sm font-semibold text-[#7d8fa8] uppercase tracking-wider mb-6" style={{ fontFamily: 'var(--font-mono)' }}>
                Reach us directly
              </h2>
            </ScrollReveal>

            {contactCards.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#0d1420]/60 border border-white/[0.06] hover:border-white/[0.12] transition-all group block"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: `${card.color}15`, border: `1px solid ${card.color}25` }}
                >
                  <card.icon className="w-4 h-4" style={{ color: card.color }} />
                </div>
                <div>
                  <p className="text-xs text-[#3d4f66] mb-0.5" style={{ fontFamily: 'var(--font-mono)' }}>{card.label}</p>
                  <p className="text-sm font-medium text-white mb-1">{card.value}</p>
                  <p className="text-xs text-[#7d8fa8]">{card.description}</p>
                </div>
              </motion.a>
            ))}

            {/* Response time note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-4 rounded-xl bg-[#00f5ff]/[0.04] border border-[#00f5ff]/10"
            >
              <p className="text-xs text-[#7d8fa8] leading-relaxed">
                <span className="text-[#00f5ff] font-medium">Avg. response time:</span>{' '}
                Under 48 hours on weekdays. We're a small team but we don't ghost.
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-[#0d1420]/60 border border-white/[0.06]"
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20 flex items-center justify-center mb-5"
                    >
                      <CheckCircle className="w-8 h-8 text-[#00ff88]" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                      Message sent!
                    </h3>
                    <p className="text-[#7d8fa8] leading-relaxed max-w-xs">
                      Thanks for reaching out. We'll get back to you within 48 hours.
                    </p>
                    <button
                      onClick={() => { setStatus('idle'); setForm({ name: '', email: '', topic: '', message: '' }); }}
                      className="mt-8 px-5 py-2.5 rounded-lg text-sm text-[#00f5ff] border border-[#00f5ff]/20 hover:bg-[#00f5ff]/5 transition-all"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-5"
                  >
                    <h2 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                      Send a message
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-medium text-[#7d8fa8] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                          Your name <span className="text-[#ff6b00]">*</span>
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => update('name', e.target.value)}
                          placeholder="Zaki Rahman"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-white placeholder-[#3d4f66] text-sm focus:outline-none transition-all ${
                            errors.name
                              ? 'border-[#ff6b00]/50 focus:border-[#ff6b00]/80'
                              : 'border-white/[0.08] focus:border-[#bf00ff]/40 focus:bg-[#bf00ff]/[0.02]'
                          }`}
                        />
                        {errors.name && <p className="mt-1.5 text-xs text-[#ff6b00]">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-medium text-[#7d8fa8] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                          Email <span className="text-[#ff6b00]">*</span>
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => update('email', e.target.value)}
                          placeholder="you@email.com"
                          className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-white placeholder-[#3d4f66] text-sm focus:outline-none transition-all ${
                            errors.email
                              ? 'border-[#ff6b00]/50 focus:border-[#ff6b00]/80'
                              : 'border-white/[0.08] focus:border-[#bf00ff]/40 focus:bg-[#bf00ff]/[0.02]'
                          }`}
                        />
                        {errors.email && <p className="mt-1.5 text-xs text-[#ff6b00]">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Topic */}
                    <div>
                      <label className="block text-xs font-medium text-[#7d8fa8] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                        Topic
                      </label>
                      <select
                        value={form.topic}
                        onChange={(e) => update('topic', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#bf00ff]/40 transition-all cursor-pointer"
                        style={{ fontFamily: 'var(--font-body)' }}
                      >
                        <option value="" className="bg-[#0d1420]">Select a topic...</option>
                        {topics.map((t) => (
                          <option key={t} value={t} className="bg-[#0d1420]">{t}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-medium text-[#7d8fa8] mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                        Message <span className="text-[#ff6b00]">*</span>
                      </label>
                      <textarea
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        placeholder="Tell us what's on your mind..."
                        rows={5}
                        className={`w-full px-4 py-3 rounded-xl bg-white/[0.04] border text-white placeholder-[#3d4f66] text-sm focus:outline-none transition-all resize-none ${
                          errors.message
                            ? 'border-[#ff6b00]/50 focus:border-[#ff6b00]/80'
                            : 'border-white/[0.08] focus:border-[#bf00ff]/40 focus:bg-[#bf00ff]/[0.02]'
                        }`}
                      />
                      <div className="flex items-center justify-between mt-1.5">
                        {errors.message ? (
                          <p className="text-xs text-[#ff6b00]">{errors.message}</p>
                        ) : (
                          <span />
                        )}
                        <span className="text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
                          {form.message.length}/500
                        </span>
                      </div>
                    </div>

                    {/* Submit */}
                    <motion.button
                      type="submit"
                      disabled={status === 'loading'}
                      whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(191,0,255,0.2)' }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#bf00ff] to-[#00f5ff] text-black disabled:opacity-60 transition-all"
                    >
                      {status === 'loading' ? (
                        <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                      ) : (
                        <><Send className="w-4 h-4" /> Send Message</>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
