'use client';

import * as React from 'react';
import { programmesData, Programme } from '@/data/programmes';
import ProgrammeCard from '@/components/ProgrammeCard';
import { motion, AnimatePresence } from 'motion/react';
import { Search, GraduationCap, Briefcase, Filter, Sparkles, SlidersHorizontal, Trash2 } from 'lucide-react';

export default function ProgrammesPage() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<'all' | 'undergraduate' | 'postgraduate' | 'professional'>('all');

  // Perform dynamic real-time search & filter
  const filteredProgrammes = React.useMemo(() => {
    return programmesData.filter((prog) => {
      const matchesSearch =
        prog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.faculty.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prog.careerOpportunities.some(opp => opp.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === 'all' || prog.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <div id="programmes-page-wrapper" className="pt-24 min-h-screen">
      
      {/* 1 Hero Header Section */}
      <section className="relative py-16 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="absolute top-1/2 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/50 dark:border-blue-800/50 text-blue-800 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-amber-500" />
            <span>FIND YOUR ACADEMIC CALLING</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-slate-950 dark:text-white leading-tight">
            Our Academic Programmes
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Venite University offers a highly rigorous selection of undergraduate degrees, executive postgraduates, and immersive professional development boot camps. Use the search parameters below to filter.
          </p>
        </div>
      </section>

      {/* 2 Search & Filter Controls Section */}
      <section id="filters-section" className="py-8 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800/60 sticky top-[72px] z-30 transition-colors duration-300 backdrop-blur-md bg-white/95 dark:bg-slate-900/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            
            {/* Search Bar Input */}
            <div className="lg:col-span-5 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search programmes, faculties, or career pathways..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 dark:focus:border-amber-500 bg-slate-50/50 dark:bg-slate-950 dark:text-white font-sans text-sm"
              />
            </div>

            {/* Category Tabs */}
            <div className="lg:col-span-7 flex flex-wrap items-center gap-2 lg:justify-end">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-amber-500 dark:text-slate-950'
                    : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedCategory('undergraduate')}
                className={`px-4 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'undergraduate'
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-amber-500 dark:text-slate-950'
                    : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Undergraduate
              </button>
              <button
                onClick={() => setSelectedCategory('postgraduate')}
                className={`px-4 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'postgraduate'
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-amber-500 dark:text-slate-950'
                    : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Postgraduate
              </button>
              <button
                onClick={() => setSelectedCategory('professional')}
                className={`px-4 py-2.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === 'professional'
                    ? 'bg-blue-600 text-white shadow-sm dark:bg-amber-500 dark:text-slate-950'
                    : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Professional Courses
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 3 Grid Results Section */}
      <section id="results-section" className="py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Results Metadata */}
          <div className="flex items-center justify-between mb-8">
            <p className="font-sans text-xs md:text-sm text-slate-500 dark:text-slate-400 font-semibold">
              Showing {filteredProgrammes.length} of {programmesData.length} academic courses
            </p>
            {(searchQuery || selectedCategory !== 'all') && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 font-sans font-bold text-xs text-red-500 hover:underline cursor-pointer"
              >
                <Trash2 className="w-4 h-4" /> Clear Filters
              </button>
            )}
          </div>

          <AnimatePresence mode="popLayout">
            {filteredProgrammes.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredProgrammes.map((programme) => (
                  <motion.div
                    key={programme.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProgrammeCard programme={programme} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-8 space-y-4 max-w-xl mx-auto shadow-sm"
              >
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto">
                  <SlidersHorizontal className="w-6 h-6 text-slate-400 dark:text-slate-500" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-white">
                    No Programmes Found
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    We couldn’t find any academic programs matching &ldquo;{searchQuery}&rdquo;. Try checking your spelling or selecting another category.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 dark:bg-amber-500 text-white dark:text-slate-950 font-sans font-bold text-xs shadow-sm hover:scale-[1.02] transition-transform"
                >
                  Reset Search Criteria
                </button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

    </div>
  );
}
