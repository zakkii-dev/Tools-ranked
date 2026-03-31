'use client';
// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Clock, Calendar, Twitter, Link2,
  BookOpen, ChevronRight, TrendingUp
} from 'lucide-react';
import { blogPosts } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { PageTransition } from '@/components/ui/PageTransition';
import { BlogCard } from '@/components/ui/BlogCard';
import { ShareButton } from '@/components/ui/ShareButton';
import { ReadingProgress } from '@/components/ui/ReadingProgress';

interface Props {
  params: { slug: string };
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3);

  // Parse simple markdown-like content to HTML-ish JSX
  const renderContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactNode[] = [];
    let key = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) { elements.push(<div key={key++} className="h-4" />); continue; }

      if (line.startsWith('## ')) {
        elements.push(
          <h2 key={key++} className="text-2xl md:text-3xl font-bold text-white mt-10 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {line.slice(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={key++} className="text-xl font-bold text-white mt-8 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            {line.slice(4)}
          </h3>
        );
      } else if (line.startsWith('> ')) {
        elements.push(
          <blockquote key={key++} className="my-6 pl-5 border-l-2 border-[#00f5ff] text-[#7d8fa8] italic text-lg leading-relaxed">
            {line.slice(2)}
          </blockquote>
        );
      } else if (line.startsWith('- ')) {
        elements.push(
          <li key={key++} className="flex items-start gap-2 text-[#7d8fa8] leading-relaxed mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] mt-2 flex-shrink-0" />
            <span dangerouslySetInnerHTML={{ __html: formatInline(line.slice(2)) }} />
          </li>
        );
      } else if (line.startsWith('```')) {
        // collect code block
        const lang = line.slice(3);
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        elements.push(
          <div key={key++} className="my-6 rounded-xl overflow-hidden border border-white/[0.08]">
            {lang && (
              <div className="px-4 py-2 bg-white/[0.04] border-b border-white/[0.06] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
                <span className="ml-2 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>{lang}</span>
              </div>
            )}
            <pre className="p-5 bg-[#050810] overflow-x-auto">
              <code className="text-sm text-[#a8c0e0] leading-relaxed" style={{ fontFamily: 'var(--font-mono)' }}>
                {codeLines.join('\n')}
              </code>
            </pre>
          </div>
        );
      } else if (line.startsWith('| ')) {
        // simple table
        const rows: string[][] = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          if (!lines[i].includes('---')) {
            rows.push(lines[i].trim().split('|').filter(Boolean).map(c => c.trim()));
          }
          i++;
        }
        i--;
        elements.push(
          <div key={key++} className="my-6 overflow-x-auto rounded-xl border border-white/[0.08]">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-white/[0.04] border-b border-white/[0.08]">
                  {rows[0]?.map((cell, ci) => (
                    <th key={ci} className="px-4 py-3 text-left font-semibold text-white" style={{ fontFamily: 'var(--font-mono)' }}>
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map((row, ri) => (
                  <tr key={ri} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-3 text-[#7d8fa8]">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      } else {
        elements.push(
          <p key={key++} className="text-[#7d8fa8] leading-[1.85] text-[1.05rem] mb-1"
            dangerouslySetInnerHTML={{ __html: formatInline(line) }}
          />
        );
      }
    }
    return elements;
  };

  const formatInline = (text: string) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code class="px-1.5 py-0.5 rounded bg-[#00f5ff]/10 text-[#00f5ff] text-sm" style="font-family:var(--font-mono)">$1</code>');
  };

  return (
    <PageTransition>
      <ReadingProgress />

      {/* Hero */}
      <section className="relative pt-24 pb-12 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#00f5ff]/[0.03] blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-sm text-[#3d4f66] mb-8"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Link href="/" className="hover:text-[#7d8fa8] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/blog" className="hover:text-[#7d8fa8] transition-colors">Blog</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#7d8fa8] truncate max-w-[200px]">{post.category}</span>
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex flex-wrap gap-2 mb-5"
          >
            <span className="tag-pill">{post.category}</span>
            {post.trending && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#ff6b00]/15 text-[#ff6b00] border border-[#ff6b00]/20" style={{ fontFamily: 'var(--font-mono)' }}>
                🔥 Trending
              </span>
            )}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {post.title}
          </motion.h1>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-lg text-[#7d8fa8] leading-relaxed mb-8"
          >
            {post.excerpt}
          </motion.p>

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/[0.06]"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00f5ff] to-[#bf00ff] flex items-center justify-center text-sm font-bold text-black">
                {post.author.avatar}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{post.author.name}</p>
                <p className="text-xs text-[#3d4f66]">{post.author.role}</p>
              </div>
              <div className="w-px h-8 bg-white/[0.08]" />
              <div className="flex items-center gap-4 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(post.publishedAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {post.readTime} min read
                </span>
              </div>
            </div>

            {/* Share buttons */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#3d4f66] mr-1" style={{ fontFamily: 'var(--font-mono)' }}>Share:</span>
              <ShareButton platform="twitter" title={post.title} />
              <ShareButton platform="copy" title={post.title} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cover image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden aspect-[16/7] border border-white/[0.06]"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030508]/40 to-transparent" />
        </motion.div>
      </div>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose-custom space-y-2"
        >
          {renderContent(post.content)}
        </motion.div>

        {/* Tags footer */}
        <div className="mt-12 pt-8 border-t border-white/[0.06]">
          <p className="text-xs text-[#3d4f66] mb-3" style={{ fontFamily: 'var(--font-mono)' }}>Tagged:</p>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?search=${tag}`}
                className="tag-pill hover:bg-[#00f5ff]/15 hover:border-[#00f5ff]/30 transition-all"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Author card */}
        <div className="mt-10 p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00f5ff] to-[#bf00ff] flex items-center justify-center text-lg font-bold text-black flex-shrink-0">
              {post.author.avatar}
            </div>
            <div>
              <p className="font-bold text-white mb-0.5" style={{ fontFamily: 'var(--font-display)' }}>{post.author.name}</p>
              <p className="text-xs text-[#00f5ff] mb-2">{post.author.role} · ToolsRanked</p>
              <p className="text-sm text-[#7d8fa8] leading-relaxed">
                AI analyst and SaaS builder. Spends too much time testing frontier models and building products with them.
                Follow along for unfiltered takes on what actually works.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="border-t border-white/[0.06] pt-16">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#00f5ff]" />
              <span className="text-xs font-medium text-[#00f5ff] uppercase tracking-widest" style={{ fontFamily: 'var(--font-mono)' }}>
                Keep Reading
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: 'var(--font-display)' }}>
              Related Articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <BlogCard key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
