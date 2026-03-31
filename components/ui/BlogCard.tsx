'use client';
// components/ui/BlogCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { BlogPost } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
  index?: number;
}

export function BlogCard({ post, featured = false, index = 0 }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        'group relative rounded-2xl overflow-hidden transition-all duration-300',
        'bg-[#0d1420]/60 backdrop-blur-sm border border-white/[0.06]',
        'hover:border-[#00f5ff]/20 hover:shadow-[0_0_40px_rgba(0,245,255,0.06)]',
        featured ? 'lg:flex lg:gap-0' : ''
      )}
    >
      {/* Image */}
      <div className={cn(
        'relative overflow-hidden',
        featured ? 'lg:w-[45%] h-56 lg:h-auto' : 'h-48'
      )}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030508]/80 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="tag-pill">{post.category}</span>
        </div>

        {/* Trending badge */}
        {post.trending && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-[#ff6b00]/15 text-[#ff6b00] border border-[#ff6b00]/20" style={{ fontFamily: 'var(--font-mono)' }}>
              🔥 Trending
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={cn('p-6', featured ? 'lg:flex-1 lg:flex lg:flex-col lg:justify-center' : '')}>
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
              #{tag}
            </span>
          ))}
        </div>

        <h3 className={cn(
          'font-bold leading-tight mb-3 text-white group-hover:text-[#00f5ff] transition-colors',
          featured ? 'text-xl md:text-2xl' : 'text-lg'
        )} style={{ fontFamily: 'var(--font-display)' }}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>

        <p className="text-sm text-[#7d8fa8] line-clamp-2 leading-relaxed mb-4">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-3">
            {/* Author avatar */}
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00f5ff] to-[#bf00ff] flex items-center justify-center text-[10px] font-bold text-black">
              {post.author.avatar}
            </div>
            <div>
              <p className="text-xs text-white font-medium">{post.author.name}</p>
              <p className="text-xs text-[#3d4f66]">{formatDate(post.publishedAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#3d4f66]" style={{ fontFamily: 'var(--font-mono)' }}>
            <Clock className="w-3 h-3" />
            {post.readTime} min
          </div>
        </div>

        {featured && (
          <div className="mt-5 flex items-center gap-2 text-sm text-[#00f5ff] font-medium opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all duration-200">
            Read more <ArrowRight className="w-4 h-4" />
          </div>
        )}
      </div>
    </motion.article>
  );
}
