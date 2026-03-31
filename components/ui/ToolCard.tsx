'use client';
// components/ui/ToolCard.tsx
import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { Tool } from '@/lib/data';
import { cn } from '@/lib/utils';

interface ToolCardProps {
  tool: Tool;
  index?: number;
}

const pricingColors: Record<string, string> = {
  Free: 'text-[#00ff88] bg-[#00ff88]/10 border-[#00ff88]/20',
  Freemium: 'text-[#00f5ff] bg-[#00f5ff]/10 border-[#00f5ff]/20',
  Paid: 'text-[#ff6b00] bg-[#ff6b00]/10 border-[#ff6b00]/20',
  'Open Source': 'text-[#bf00ff] bg-[#bf00ff]/10 border-[#bf00ff]/20',
};

export function ToolCard({ tool, index = 0 }: ToolCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group relative rounded-2xl overflow-hidden bg-[#0d1420]/60 backdrop-blur-sm border border-white/[0.06] hover:border-[#00f5ff]/20 transition-all duration-300 cursor-pointer"
      style={{
        boxShadow: 'none',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 40px ${tool.accentColor}15, 0 0 0 1px ${tool.accentColor}20`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
      }}
    >
      {/* Accent top line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, transparent, ${tool.accentColor}, transparent)` }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border border-white/[0.06] bg-white/[0.03]"
              style={{ boxShadow: `0 0 20px ${tool.accentColor}20` }}
            >
              {tool.logo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                  {tool.name}
                </h3>
                {tool.new && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#00f5ff]/15 text-[#00f5ff] border border-[#00f5ff]/20" style={{ fontFamily: 'var(--font-mono)' }}>
                    NEW
                  </span>
                )}
              </div>
              <p className="text-xs text-[#7d8fa8] mt-0.5">{tool.category}</p>
            </div>
          </div>

          {/* Pricing badge */}
          <span className={cn(
            'text-xs font-medium px-2.5 py-1 rounded-full border',
            pricingColors[tool.pricing]
          )} style={{ fontFamily: 'var(--font-mono)' }}>
            {tool.pricing}
          </span>
        </div>

        {/* Tagline */}
        <p className="text-sm font-medium text-white/80 mb-2">{tool.tagline}</p>

        {/* Description */}
        <p className="text-sm text-[#7d8fa8] line-clamp-3 leading-relaxed mb-4">
          {tool.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {tool.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded-md text-[#3d4f66] bg-white/[0.03] border border-white/[0.05]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
          {/* Rating */}
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-[#ffd700] text-[#ffd700]" />
            <span className="text-sm font-semibold text-white">{tool.rating}</span>
            <span className="text-xs text-[#3d4f66]">
              ({(tool.reviews / 1000).toFixed(1)}k)
            </span>
          </div>

          {/* CTA */}
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
            style={{
              background: `${tool.accentColor}15`,
              color: tool.accentColor,
              border: `1px solid ${tool.accentColor}30`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = `${tool.accentColor}25`;
              (e.currentTarget as HTMLAnchorElement).style.borderColor = `${tool.accentColor}60`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = `${tool.accentColor}15`;
              (e.currentTarget as HTMLAnchorElement).style.borderColor = `${tool.accentColor}30`;
            }}
            onClick={(e) => e.stopPropagation()}
          >
            Visit <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
