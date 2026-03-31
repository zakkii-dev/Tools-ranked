'use client';
// components/layout/Footer.tsx
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Twitter, Github, Rss, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Content: [
    { label: 'Blog', href: '/blog' },
    { label: 'AI Tools', href: '/tools' },
    { label: 'Reviews', href: '/blog?category=AI+Reviews' },
    { label: 'Tutorials', href: '/blog?category=Tutorials' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Newsletter', href: '/newsletter' },
    { label: 'RSS Feed', href: '/rss.xml' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Affiliate Disclosure', href: '/disclosure' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: 'https://twitter.com/toolsranked', label: 'Twitter' },
  { icon: Github, href: 'https://github.com/toolsranked', label: 'GitHub' },
  { icon: Rss, href: '/rss.xml', label: 'RSS' },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/[0.06]">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#00f5ff]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#00f5ff] to-[#bf00ff] opacity-20" />
                <div className="absolute inset-0 rounded-lg border border-[#00f5ff]/30" />
                <Zap className="w-4 h-4 text-[#00f5ff] relative z-10" />
              </div>
              <span className="font-display font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="text-white">Tools</span>
                <span className="text-[#00f5ff]">Ranked</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#7d8fa8] leading-relaxed max-w-xs">
              In-depth reviews, comparisons, and guides for the AI tools and SaaS products shaping the future of work and creation.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/[0.08] bg-white/[0.03] flex items-center justify-center text-[#7d8fa8] hover:text-[#00f5ff] hover:border-[#00f5ff]/30 hover:bg-[#00f5ff]/5 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#3d4f66] mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#7d8fa8] hover:text-white transition-colors group flex items-center gap-1"
                    >
                      {link.label}
                      {link.href.startsWith('http') && (
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
            © 2025 ToolsRanked. Built with care for the builder community.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
