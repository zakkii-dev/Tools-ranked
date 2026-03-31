'use client';
// app/tools/page.tsx
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Zap, Star } from 'lucide-react';
import { tools, categories } from '@/lib/data';
import { ToolCard } from '@/components/ui/ToolCard';
import { PageTransition, ScrollReveal } from '@/components/ui/PageTransition';
import { Newsletter } from '@/components/ui/Newsletter';

const pricingFilters = ['All', 'Free', 'Freemium', 'Paid', 'Open Source'];

export default function ToolsPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePricing, setActivePricing] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'reviews' | 'name'>('rating');

  const filtered = useMemo(() => {
    let list = [...tools];

    if (activeCategory !== 'All') list = list.filter((t) => t.category === activeCategory);
    if (activePricing !== 'All') list = list.filter((t) => t.pricing === activePricing);

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    list.sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      return a.name.localeCompare(b.name);
    });

    return list;
  }, [search, activeCategory, activePricing, sortBy]);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#bf00ff]/[0.04] blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 grid-bg opacity-30" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 text-xs font-medium text-[#bf00ff] uppercase tracking-widest px-3 py-1.5 rounded-full border border-[#bf00ff]/20 bg-[#bf00ff]/5" style={{ fontFamily: 'var(--font-mono)' }}>
              Tools Directory
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
              The AI Tools{' '}
              <span className="gradient-text">Power Stack</span>
            </h1>
            <p className="text-[#7d8fa8] text-lg max-w-xl mx-auto leading-relaxed mb-8">
              200+ tools, honestly reviewed. Every rating earned, no sponsored placements.
              Find exactly what you need to build faster.
            </p>

            {/* Stats chips */}
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { label: '200+ Tools', color: '#00f5ff' },
                { label: 'Updated Weekly', color: '#00ff88' },
                { label: 'Zero Sponsored', color: '#bf00ff' },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border"
                  style={{
                    color,
                    borderColor: `${color}30`,
                    background: `${color}08`,
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  {label}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {/* Search + Sort row */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#3d4f66]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tools, categories, use cases..."
                className="w-full pl-11 pr-10 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder-[#3d4f66] text-sm focus:outline-none focus:border-[#bf00ff]/40 focus:bg-[#bf00ff]/[0.02] transition-all"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-[#3d4f66] hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#7d8fa8] text-sm focus:outline-none focus:border-[#bf00ff]/40 transition-all cursor-pointer"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              <option value="rating">Sort: Top Rated</option>
              <option value="reviews">Sort: Most Reviewed</option>
              <option value="name">Sort: A–Z</option>
            </select>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.tools.slice(0, 8).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[#bf00ff]/15 text-[#bf00ff] border border-[#bf00ff]/30'
                    : 'bg-white/[0.03] text-[#7d8fa8] border border-white/[0.06] hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Pricing filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>Pricing:</span>
            {pricingFilters.map((p) => (
              <button
                key={p}
                onClick={() => setActivePricing(p)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                  activePricing === p
                    ? 'bg-[#00f5ff]/15 text-[#00f5ff] border border-[#00f5ff]/30'
                    : 'text-[#3d4f66] hover:text-[#7d8fa8] border border-transparent'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {p}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Grid */}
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
              <p className="text-white font-semibold text-lg mb-2">No tools found</p>
              <p className="text-[#7d8fa8] text-sm mb-6">Try adjusting your filters</p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('All'); setActivePricing('All'); }}
                className="px-5 py-2.5 rounded-lg text-sm text-[#bf00ff] border border-[#bf00ff]/20 hover:bg-[#bf00ff]/5 transition-all"
              >
                Reset filters
              </button>
            </motion.div>
          ) : (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center justify-between mb-6">
                <p className="text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
                  {filtered.length} tool{filtered.length !== 1 ? 's' : ''} found
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
                  <Star className="w-3 h-3 fill-[#ffd700] text-[#ffd700]" />
                  Ratings based on community reviews
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((tool, i) => (
                  <ToolCard key={tool.id} tool={tool} index={i} />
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
