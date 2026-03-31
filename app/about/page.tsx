'use client';
// app/about/page.tsx
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Target, Shield, Users, TrendingUp, Heart } from 'lucide-react';
import { PageTransition, ScrollReveal } from '@/components/ui/PageTransition';
import { Newsletter } from '@/components/ui/Newsletter';

const values = [
  {
    icon: Shield,
    title: 'Zero Pay-to-Play',
    description: 'No tool ever paid for a review or placement. Rankings are earned through merit, real testing, and community feedback. Full stop.',
    color: '#00f5ff',
  },
  {
    icon: Target,
    title: 'Brutally Honest',
    description: 'We\'ll tell you when a hyped tool is overrated. Negative reviews exist here. Nuance is not optional.',
    color: '#bf00ff',
  },
  {
    icon: Users,
    title: 'Builder-First',
    description: 'We write for founders, engineers, and creators — not investors, not VCs. The perspective is always "will this help you ship?"',
    color: '#00ff88',
  },
  {
    icon: TrendingUp,
    title: 'Always Current',
    description: 'AI moves at a speed no human can casually track. We update our reviews weekly as models evolve, tools pivot, and pricing changes.',
    color: '#ff6b00',
  },
];

const timeline = [
  { year: '2022', event: 'Started as a personal Notion doc of AI tool notes. Shared on Twitter, 10k people read it overnight.' },
  { year: '2023', event: 'Launched the newsletter. 0 to 20k subscribers in 6 months, pure word-of-mouth. Zero paid acquisition.' },
  { year: '2024', event: 'Built the website. Started systematic reviews with structured methodology. Reached 50k monthly readers.' },
  { year: '2025', event: 'Launched the full tools directory. Now the most-linked AI tools resource among indie hackers on HN and Reddit.' },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#00ff88]/[0.04] blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#00f5ff]/[0.03] blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-20" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block mb-6 text-xs font-medium text-[#00ff88] uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#00ff88]/20 bg-[#00ff88]/5" style={{ fontFamily: 'var(--font-mono)' }}>
              Our Story
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8" style={{ fontFamily: 'var(--font-display)' }}>
              Built by a builder,{' '}
              <span className="gradient-text">for builders</span>
            </h1>

            <p className="text-xl text-[#7d8fa8] leading-relaxed max-w-2xl">
              ToolsRanked started because every AI tool review site was either paid-placement garbage or a listicle written by someone who'd never touched the product. We decided to fix that.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The origin story */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <ScrollReveal>
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-[#0d1420] to-[#070b10] border border-white/[0.06] relative overflow-hidden">
            {/* Decorative corner glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f5ff]/[0.04] blur-[80px] rounded-full pointer-events-none" />

            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00f5ff]/20 to-[#bf00ff]/20 border border-white/[0.08] flex items-center justify-center text-2xl mb-8">
                ⚡
              </div>

              <blockquote className="text-2xl md:text-3xl font-medium text-white leading-relaxed mb-8" style={{ fontFamily: 'var(--font-display)' }}>
                "I was spending 3 hours a week just figuring out which AI tools were actually worth trying. 
                I built a spreadsheet. Then a blog. Then this."
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00f5ff] to-[#bf00ff] flex items-center justify-center text-sm font-bold text-black">
                  ZR
                </div>
                <div>
                  <p className="font-semibold text-white">Zaki Rahman</p>
                  <p className="text-sm text-[#7d8fa8]">Founder, ToolsRanked</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* What we believe */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <ScrollReveal>
          <div className="mb-14 text-center">
            <span className="text-xs font-medium text-[#bf00ff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3" style={{ fontFamily: 'var(--font-display)' }}>
              The principles behind every review
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-7 rounded-2xl bg-[#0d1420]/60 border border-white/[0.06] hover:border-white/[0.12] transition-all"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-all group-hover:scale-110"
                style={{ background: `${v.color}15`, border: `1px solid ${v.color}25` }}
              >
                <v.icon className="w-5 h-5" style={{ color: v.color }} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: 'var(--font-display)' }}>
                {v.title}
              </h3>
              <p className="text-sm text-[#7d8fa8] leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-white mb-14 text-center" style={{ fontFamily: 'var(--font-display)' }}>
            The journey so far
          </h2>
        </ScrollReveal>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[18px] top-2 bottom-2 w-px bg-gradient-to-b from-[#00f5ff]/40 via-[#bf00ff]/40 to-transparent" />

          <div className="space-y-10">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-6 pl-12 relative"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1 w-9 h-9 rounded-full bg-[#0d1420] border border-[#00f5ff]/30 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#00f5ff]" />
                </div>

                <div>
                  <span className="text-xs font-bold text-[#00f5ff] mb-2 block" style={{ fontFamily: 'var(--font-mono)' }}>
                    {item.year}
                  </span>
                  <p className="text-[#7d8fa8] leading-relaxed">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-24 text-center">
        <ScrollReveal>
          <div className="p-10 rounded-3xl bg-gradient-to-br from-[#0d1420] to-[#070b10] border border-white/[0.06]">
            <Heart className="w-8 h-8 text-[#ff6b00] mx-auto mb-5" />
            <h2 className="text-3xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              Want to contribute?
            </h2>
            <p className="text-[#7d8fa8] mb-8 leading-relaxed">
              We're always looking for builders who use these tools daily and want to share real, unfiltered takes.
              No fluff, no affiliate grabs — just honest signal.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(0,245,255,0.2)' }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#00f5ff] to-[#bf00ff] text-black"
              >
                Get in Touch <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <Newsletter />
    </PageTransition>
  );
}
