'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Compass, GraduationCap, Users, Award, BookOpen } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { id: 'stat-students', label: 'Students enrolled', value: '20,000+', icon: Users, color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400' },
  { id: 'stat-lecturers', label: 'Expert lecturers', value: '150+', icon: Award, color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400' },
  { id: 'stat-programmes', label: 'Academic programs', value: '50+', icon: BookOpen, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400' },
  { id: 'stat-employment', label: 'Employment rate', value: '95%', icon: GraduationCap, color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30 dark:text-purple-400' },
];

export default function Hero() {
  return (
    <section id="hero-section" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-blue-50 via-slate-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-300/20 dark:bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-200 bg-blue-50/50 dark:border-blue-800/40 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 text-xs font-sans font-semibold tracking-wide"
            >
              <GraduationCap className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              <span>ACCREDITED TOP-TIER UNIVERSITY</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight"
            >
              Welcome to <br />
              <span className="bg-gradient-to-r from-blue-700 to-indigo-600 dark:from-blue-400 dark:to-amber-300 bg-clip-text text-transparent">
                Venite University
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Empowering innovators, thinkers, and builders through hands-on education, world-class research labs, and structured professional mentoring. Start your pathway to global recognition today.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="/contact?apply=true"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700 dark:from-amber-500 dark:to-amber-600 text-white dark:text-slate-950 font-sans font-bold shadow-lg shadow-blue-500/20 dark:shadow-amber-500/10 hover:shadow-xl hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
              >
                Apply Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/programmes"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/80 font-sans font-bold shadow-sm hover:scale-[1.02] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Compass className="w-5 h-5 text-blue-600 dark:text-amber-400" /> Explore Programmes
              </Link>
            </motion.div>
          </div>

          {/* Interactive Hero Image */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full aspect-square max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-slate-500/10 dark:shadow-black/50 border border-slate-200/50 dark:border-slate-800"
            >
              <Image
                src="https://picsum.photos/seed/venite_campus/1000/1000"
                alt="Venite University Campus"
                fill
                priority
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

              {/* Float badge 1 */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 dark:bg-slate-900/95 backdrop-blur-md border border-slate-100 dark:border-slate-800 shadow-xl">
                <p className="font-sans text-xs font-bold text-blue-600 dark:text-amber-400 uppercase tracking-wide">
                  Enrolling for 2026/2027 Session
                </p>
                <h4 className="font-sans font-bold text-sm text-slate-800 dark:text-white mt-1">
                  Admissions are currently open for all faculties
                </h4>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => {
              const IconComp = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="p-6 rounded-2xl border border-slate-200/40 bg-white dark:bg-slate-900 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left hover:shadow-md transition-all duration-200"
                >
                  <div className={`p-3 rounded-xl shrink-0 ${stat.color}`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-900 dark:text-white">
                      {stat.value}
                    </h3>
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
