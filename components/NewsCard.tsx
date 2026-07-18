'use client';

import { NewsItem } from '@/data/news';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';

interface NewsCardProps {
  news: NewsItem;
}

export default function NewsCard({ news }: NewsCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      id={`news-card-${news.id}`}
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 group flex flex-col justify-between"
    >
      <div>
        {/* News Image */}
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={news.image}
            alt={news.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          {/* Category */}
          <span className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-wider font-extrabold font-sans rounded-full bg-slate-900/80 text-amber-400 backdrop-blur-sm border border-slate-700/50 shadow-sm">
            {news.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          {/* Meta Info */}
          <div className="flex items-center gap-4 text-slate-400 dark:text-slate-500 font-sans text-xs font-semibold">
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-amber-500" />
              <span>{news.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{news.readTime}</span>
            </div>
          </div>

          <h3 className="font-sans font-bold text-base md:text-lg text-slate-950 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors duration-200">
            {news.title}
          </h3>

          <p className="font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
            {news.summary}
          </p>
        </div>
      </div>

      <div className="p-6 pt-0">
        <button className="flex items-center gap-2 font-sans font-extrabold text-xs text-blue-600 dark:text-amber-400 group/btn uppercase tracking-wider mt-4">
          Read Full Story
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </motion.article>
  );
}
