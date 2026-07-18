'use client';

import * as React from 'react';
import { Programme } from '@/data/programmes';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, ChevronDown, ChevronUp, GraduationCap, Briefcase } from 'lucide-react';
import Image from 'next/image';

interface ProgrammeCardProps {
  programme: Programme;
}

export default function ProgrammeCard({ programme }: ProgrammeCardProps) {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <motion.div
      layout
      id={`programme-card-${programme.id}`}
      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      {/* Programme Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden">
        <Image
          src={programme.image}
          alt={programme.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Category Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-wider font-extrabold font-sans rounded-full bg-blue-600 text-white shadow-sm">
          {programme.category}
        </span>

        {/* Faculty Name */}
        <p className="absolute bottom-4 left-4 right-4 font-sans text-xs font-semibold text-amber-400 drop-shadow-md">
          {programme.faculty}
        </p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-sans font-bold text-lg text-slate-950 dark:text-white leading-snug">
            {programme.title}
          </h3>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
            <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-amber-400" />
            <span className="font-sans text-xs font-bold">{programme.duration}</span>
          </div>
        </div>

        <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {programme.description}
        </p>

        {/* Expandable Panel */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden border-t border-slate-100 dark:border-slate-800/80 pt-4 mt-4 space-y-4"
            >
              {/* Requirements */}
              <div className="space-y-2">
                <h4 className="flex items-center gap-2 font-sans font-extrabold text-xs text-blue-700 dark:text-amber-400 uppercase tracking-wide">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  Admission Requirements
                </h4>
                <ul className="list-disc list-inside space-y-1 pl-1">
                  {programme.admissionRequirements.map((req, index) => (
                    <li
                      key={index}
                      className="font-sans text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                    >
                      {req}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Careers */}
              <div className="space-y-2">
                <h4 className="flex items-center gap-2 font-sans font-extrabold text-xs text-indigo-700 dark:text-blue-400 uppercase tracking-wide">
                  <Briefcase className="w-4 h-4 shrink-0" />
                  Career Opportunities
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {programme.careerOpportunities.map((opportunity, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 font-sans text-xs font-semibold border border-blue-100/30"
                    >
                      {opportunity}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/80 font-sans font-bold text-xs text-slate-700 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
          >
            {isExpanded ? (
              <>
                Show Less <ChevronUp className="w-4 h-4 text-blue-600 dark:text-amber-400" />
              </>
            ) : (
              <>
                Read Requirements & Careers <ChevronDown className="w-4 h-4 text-blue-600 dark:text-amber-400" />
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
