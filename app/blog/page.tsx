'use client';
// app/blog/page.tsx
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { blogPosts, categories } from '@/lib/data';
import { BlogCard } from '@/components/ui/BlogCard';
import { PageTransition } from '@/components/ui/PageTransition';
import { Newsletter } from '@/components/ui/Newsletter';
import type { Metadata } from 'next';

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchCat = activeCategory === 'All' || post.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00f5ff]/[0.04] blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 text-xs font-medium text-[#00f5ff] uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#00f5ff]/20 bg-[#00f5ff]/5" style={{ fontFamily: 'var(--font-mono)' }}>
              The Blog
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
              Insights for the{' '}
              <span className="gradient-text">AI-Native</span>{' '}
              Builder
            </h1>
            <p className="text-[#7d8fa8] text-lg max-w-xl mx-auto leading-relaxed">
              Deep dives, honest reviews, and tactical guides. No filler, no sponsored garbage.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search + Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4"
        >
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3d4f66]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, topics, tools..."
              className="w-full pl-11 pr-10 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-[#3d4f66] text-sm focus:outline-none focus:border-[#00f5ff]/40 focus:bg-[#00f5ff]/[0.03] transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#3d4f66] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal className="w-4 h-4 text-[#3d4f66] flex-shrink-0" />
            {categories.blog.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[#00f5ff]/15 text-[#00f5ff] border border-[#00f5ff]/30'
                    : 'bg-white/[0.03] text-[#7d8fa8] border border-white/[0.06] hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-24"
            >
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-white font-semibold text-lg mb-2">No results found</p>
              <p className="text-[#7d8fa8] text-sm">Try a different search term or category</p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('All'); }}
                className="mt-6 px-5 py-2.5 rounded-lg text-sm text-[#00f5ff] border border-[#00f5ff]/20 hover:bg-[#00f5ff]/5 transition-all"
              >
                Clear filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-xs text-[#3d4f66] mb-6" style={{ fontFamily: 'var(--font-mono)' }}>
                {filtered.length} article{filtered.length !== 1 ? 's' : ''} found
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((post, i) => (
                  <BlogCard key={post.slug} post={post} index={i} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <Newsletter />
    </PageTransition>
  );
}
