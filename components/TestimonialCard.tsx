'use client';

import { Testimonial } from '@/data/testimonials';
import { Quote } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'motion/react';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      id={`testimonial-card-${testimonial.id}`}
      className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm relative hover:shadow-md transition-all duration-300 flex flex-col justify-between"
    >
      <Quote className="absolute top-6 right-6 w-10 h-10 text-blue-500/10 dark:text-amber-400/10 shrink-0" />
      
      <div className="space-y-4">
        <p className="font-sans text-sm md:text-base text-slate-700 dark:text-slate-300 italic leading-relaxed relative z-10">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/80">
        <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-200/50 dark:border-slate-800">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white leading-tight">
            {testimonial.name}
          </h4>
          <p className="font-sans text-[11px] text-blue-600 dark:text-amber-400 font-semibold mt-0.5">
            {testimonial.programme}
          </p>
          <p className="font-sans text-[10px] text-slate-400 font-medium">
            {testimonial.year}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
