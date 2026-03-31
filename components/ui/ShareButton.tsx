'use client';
// components/ui/ShareButton.tsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Twitter, Link2, Check } from 'lucide-react';

interface ShareButtonProps {
  platform: 'twitter' | 'copy';
  title: string;
}

export function ShareButton({ platform, title }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (platform === 'copy') {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } else if (platform === 'twitter') {
      const text = encodeURIComponent(`${title} — via @toolsranked`);
      const url = encodeURIComponent(window.location.href);
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    }
  };

  const icon = platform === 'twitter' ? (
    <Twitter className="w-3.5 h-3.5" />
  ) : copied ? (
    <Check className="w-3.5 h-3.5 text-[#00ff88]" />
  ) : (
    <Link2 className="w-3.5 h-3.5" />
  );

  return (
    <motion.button
      onClick={handleShare}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="p-2 rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#7d8fa8] hover:text-white hover:bg-white/[0.07] transition-all"
      title={platform === 'twitter' ? 'Share on Twitter' : 'Copy link'}
    >
      {icon}
    </motion.button>
  );
}
