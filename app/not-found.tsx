'use client';
// app/not-found.tsx
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search, Zap } from 'lucide-react';

const glitchText = '404';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#00f5ff] blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.04, 0.07, 0.04] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#bf00ff] blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 text-center px-4">
        {/* Glitch 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
          className="relative inline-block mb-6"
        >
          <span
            className="text-[12rem] md:text-[16rem] font-bold leading-none select-none"
            style={{
              fontFamily: 'var(--font-display)',
              background: 'linear-gradient(135deg, #00f5ff20, #bf00ff20)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 40px rgba(0,245,255,0.2))',
            }}
          >
            {glitchText}
          </span>

          {/* Glitch layers */}
          <motion.span
            animate={{ x: [-2, 2, -2], opacity: [0, 0.5, 0] }}
            transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 3 }}
            className="absolute inset-0 text-[12rem] md:text-[16rem] font-bold leading-none select-none text-[#00f5ff]/20"
            style={{ fontFamily: 'var(--font-display)', clipPath: 'inset(30% 0 40% 0)' }}
          >
            {glitchText}
          </motion.span>
          <motion.span
            animate={{ x: [2, -2, 2], opacity: [0, 0.3, 0] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3, delay: 0.05 }}
            className="absolute inset-0 text-[12rem] md:text-[16rem] font-bold leading-none select-none text-[#bf00ff]/20"
            style={{ fontFamily: 'var(--font-display)', clipPath: 'inset(60% 0 10% 0)' }}
          >
            {glitchText}
          </motion.span>
        </motion.div>

        {/* Terminal-style error */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-lg bg-[#0d1420] border border-[#00f5ff]/20 font-mono text-sm text-[#00f5ff]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span className="text-[#3d4f66]">$</span>
          <span>GET /page</span>
          <span className="text-[#ff6b00]">404 NOT_FOUND</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
            className="w-2 h-4 bg-[#00f5ff] inline-block ml-1"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Page not found in the matrix
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-[#7d8fa8] mb-10 max-w-md mx-auto leading-relaxed"
        >
          This page either never existed, was deleted, or got lost somewhere in the AI training data.
          Let's get you back on track.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(0,245,255,0.3)' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-gradient-to-r from-[#00f5ff] to-[#0099ff] text-black"
            >
              <Home className="w-4 h-4" />
              Go Home
            </motion.button>
          </Link>
          <Link href="/blog">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-white/[0.04] border border-white/[0.1] text-white hover:bg-white/[0.08] transition-all"
            >
              <Search className="w-4 h-4" />
              Browse Blog
            </motion.button>
          </Link>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[#3d4f66]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {[
            { label: '/home', href: '/' },
            { label: '/blog', href: '/blog' },
            { label: '/tools', href: '/tools' },
            { label: '/about', href: '/about' },
            { label: '/contact', href: '/contact' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#00f5ff] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
