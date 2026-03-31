'use client';
// app/page.tsx — Homepage
import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, TrendingUp, BookOpen, Zap } from 'lucide-react';
import { blogPosts, tools } from '@/lib/data';
import { BlogCard } from '@/components/ui/BlogCard';
import { ToolCard } from '@/components/ui/ToolCard';
import { Newsletter } from '@/components/ui/Newsletter';
import { PageTransition, ScrollReveal } from '@/components/ui/PageTransition';

const stats = [
  { value: '50K+', label: 'Monthly Readers', icon: '👥' },
  { value: '200+', label: 'Tools Reviewed', icon: '🔧' },
  { value: '500+', label: 'In-Depth Articles', icon: '📝' },
  { value: '4.9★', label: 'Reader Rating', icon: '⭐' },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, -120]);
  const y2 = useTransform(scrollY, [0, 600], [0, -60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const featuredPosts = blogPosts.filter((p) => p.featured);
  const trendingPosts = blogPosts.filter((p) => p.trending);
  const featuredTools = tools.filter((t) => t.featured);

  return (
    <PageTransition>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background orbs */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-[#00f5ff]/[0.04] blur-[120px] pointer-events-none"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] rounded-full bg-[#bf00ff]/[0.06] blur-[120px] pointer-events-none"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#00ff88]/[0.02] blur-[140px] pointer-events-none" />

        {/* Grid background */}
        <div className="absolute inset-0 grid-bg opacity-40" />

        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/20 to-transparent animate-scan" />
        </div>

        <motion.div
          style={{ opacity }}
          className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-28 pb-20"
        >
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-[#00f5ff]/20 bg-[#00f5ff]/5 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
            <span className="text-xs font-medium text-[#00f5ff]" style={{ fontFamily: 'var(--font-mono)' }}>
              Updated weekly · 50k+ builders trust us
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="text-white">The AI Tools</span>
            <br />
            <span className="gradient-text">Bible for</span>
            <br />
            <span className="text-white">Builders</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-[#7d8fa8] max-w-2xl mx-auto leading-relaxed mb-10"
          >
            In-depth reviews, real-world comparisons, and actionable guides for the AI tools, 
            SaaS platforms, and dev resources shaping the future. Zero fluff.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/blog">
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(0,245,255,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-[#00f5ff] to-[#0099ff] text-black transition-all"
              >
                <BookOpen className="w-4 h-4" />
                Explore Blog
              </motion.button>
            </Link>
            <Link href="/tools">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold bg-white/[0.04] border border-white/[0.1] text-white hover:bg-white/[0.08] hover:border-white/[0.2] transition-all"
              >
                Browse Tools
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
                className="relative group p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.04] transition-all"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                  {stat.value}
                </div>
                <div className="text-xs text-[#7d8fa8]">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity }}
        >
          <span className="text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <ChevronDown className="w-4 h-4 text-[#3d4f66]" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── FEATURED POSTS ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#00f5ff]" />
                <span className="text-xs font-medium text-[#00f5ff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                  Featured
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Editor's Picks
              </h2>
            </div>
            <Link
              href="/blog"
              className="hidden sm:flex items-center gap-2 text-sm text-[#7d8fa8] hover:text-white transition-colors group"
            >
              All Articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} featured={true} index={i} />
          ))}
        </div>
      </section>

      {/* ── TRENDING TOOLS ────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#bf00ff]/[0.015] to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-center justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-[#bf00ff]" />
                  <span className="text-xs font-medium text-[#bf00ff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                    Top Rated
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                  Trending AI Tools
                </h2>
              </div>
              <Link
                href="/tools"
                className="hidden sm:flex items-center gap-2 text-sm text-[#7d8fa8] hover:text-white transition-colors group"
              >
                View All
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {featuredTools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/tools">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3.5 rounded-xl text-sm font-medium bg-white/[0.04] border border-white/[0.08] text-[#7d8fa8] hover:text-white hover:bg-white/[0.07] hover:border-white/[0.15] transition-all"
              >
                Explore All 200+ Tools →
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── LATEST POSTS STRIP ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollReveal>
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-[#00ff88]" />
                <span className="text-xs font-medium text-[#00ff88] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                  Latest
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                Recent Articles
              </h2>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogPosts.slice(2, 5).map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ─────────────────────────────────────────────── */}
      <Newsletter />
    </PageTransition>
  );
}
