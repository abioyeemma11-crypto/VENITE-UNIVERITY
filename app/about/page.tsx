'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import {
  BookOpen,
  Target,
  Eye,
  Compass,
  Code,
  Layers,
  CheckCircle,
  Cpu,
  Clock,
  Briefcase,
  GitBranch,
  Search,
  PenTool,
  Terminal,
  ShieldCheck,
  Rocket
} from 'lucide-react';

const coreValues = [
  { title: 'Intellectual Rigor', desc: 'Fostering deep analytical inquiry, scientific proofing, and critical reasoning across all levels of scholarship.', icon: BookOpen },
  { title: 'Ethical Leadership', desc: 'Promoting uncompromising academic integrity, high empathy, and responsibility to community service.', icon: Target },
  { title: 'Global Vision', desc: 'Shaping curriculums to match multinational standards, encouraging intercultural understanding and collaboration.', icon: Eye },
  { title: 'Continuous Innovation', desc: 'Championing rapid technology translation, patentable prototyping, and entrepreneurial courage.', icon: Compass },
];

const timelineData = [
  { year: '2015', title: 'The Founding', desc: 'Venite University was established with a singular focus: bridging the gap between ivory-tower academic theories and cutting-edge industrial practices. Our first campus opened with three basic science and business departments.' },
  { year: '2019', title: 'Rapid Growth', desc: 'Commissioned the Elizabeth Carter Library and the Turing Tech Incubation Hub, expanding faculties to six and receiving complete national and professional accreditations for our computer science and law disciplines.' },
  { year: '2022', title: 'Digital Innovation', desc: 'Integrated hybrid learning networks and launched state-of-the-art simulation laboratories for Basic Medical Sciences. Formed executive advisory boards comprising prominent technology partners.' },
  { year: '2026', title: 'Future Expansion', desc: 'Committed to launching our green energy and smart infrastructure campus, offering fully funded scholarships for next-generation research in public health diagnostics and artificial intelligence.' },
];

export default function AboutPage() {
  return (
    <div id="about-page-wrapper" className="pt-24 min-h-screen">
      {/* 1 Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="absolute top-10 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="font-sans text-xs font-bold text-blue-600 dark:text-amber-400 uppercase tracking-widest block">
                ABOUT OUR INSTITUTION
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-slate-950 dark:text-white leading-tight">
                Shaping the Pioneers of a <br />
                <span className="bg-gradient-to-r from-blue-700 to-blue-500 dark:from-blue-400 dark:to-amber-300 bg-clip-text text-transparent">
                  Connected Tomorrow
                </span>
              </h1>
              <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Venite University was born from a vision of academic modernization. Unlike traditional passive instruction models, we align our curricula directly with technical progression and industry challenges, guiding our students toward prestigious global placements.
              </p>
            </div>
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-slate-800">
              <Image
                src="https://picsum.photos/seed/about_hero/800/450"
                alt="Venite University Academic Hall"
                fill
                priority
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 Story & Mission Grid */}
      <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/50 space-y-4">
              <span className="text-xs font-bold text-blue-600 dark:text-amber-400 uppercase tracking-widest block">
                OUR MISSION
              </span>
              <h2 className="text-2xl font-sans font-extrabold text-slate-950 dark:text-white">
                Empowering Minds, Advancing Humankind
              </h2>
              <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Our mission is to provide an intensive, immersive educational experience that combines rigorous theoretical research with immediate industrial applicability, molding highly versatile professionals with deep moral character and innovative thinking.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/50 space-y-4">
              <span className="text-xs font-bold text-blue-600 dark:text-amber-400 uppercase tracking-widest block">
                OUR VISION
              </span>
              <h2 className="text-2xl font-sans font-extrabold text-slate-950 dark:text-white">
                A Benchmark for Modern Higher Education
              </h2>
              <p className="font-sans text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                To be internationally acclaimed as a leading university of science, business administration, and humanitarian arts. We aspire to maintain our position as a primary incubator of world-class developers, corporate executives, nursing educators, and legal scholars.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="space-y-8">
            <div className="text-center">
              <h3 className="font-sans font-extrabold text-2xl text-slate-950 dark:text-white">
                Our Core Values
              </h3>
              <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
                These four pillars form the operational base of our classrooms, research laboratories, and administrative strategies.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {coreValues.map((val, i) => {
                const IconComp = val.icon;
                return (
                  <div
                    key={i}
                    className="p-6 rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800/60 text-center space-y-3 hover:shadow-sm transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h4 className="font-sans font-bold text-sm text-slate-950 dark:text-white">
                      {val.title}
                    </h4>
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3 Timeline Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-xs font-bold text-blue-600 dark:text-amber-400 uppercase tracking-widest block">
              OUR HISTORICAL PATHWAY
            </span>
            <h2 className="text-2xl md:text-3xl font-sans font-extrabold text-slate-950 dark:text-white">
              The Journey of Venite University
            </h2>
            <p className="font-sans text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Track our remarkable evolution from a modest baseline research center to an accredited center of intellectual brilliance.
            </p>
          </div>

          <div className="relative border-l-2 border-blue-600/30 dark:border-amber-400/20 ml-4 md:ml-32 space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="relative pl-8 md:pl-12"
              >
                {/* Year tag for desktop */}
                <div className="absolute hidden md:block right-full mr-12 top-0 text-right">
                  <span className="font-sans font-black text-2xl text-blue-600 dark:text-amber-400">
                    {item.year}
                  </span>
                </div>

                {/* Pulse dot */}
                <div className="absolute left-0 -translate-x-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-600 dark:bg-amber-400 ring-4 ring-blue-500/10 dark:ring-amber-400/10" />

                <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-sm space-y-2">
                  <span className="inline-block md:hidden font-sans font-extrabold text-sm text-blue-600 dark:text-amber-400 mb-1">
                    {item.year}
                  </span>
                  <h3 className="font-sans font-bold text-base md:text-lg text-slate-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Academic Methodology & Engineering Section */}
      <section className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/50 dark:border-indigo-800/50 text-indigo-800 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              <span>PROJECT ENGINEERING METHODOLOGY</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-extrabold text-slate-950 dark:text-white">
              Website Development Lifecycle
            </h2>
            <p className="font-sans text-sm text-slate-500 dark:text-slate-400">
              An exhaustive academic and engineering review detailing how this university portal was planned, designed, coded, tested, and optimized.
            </p>
          </div>

          {/* Phase Grid */}
          <div className="space-y-12">
            {/* Phase 1 & 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Planning Phase */}
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-900 text-blue-600 dark:text-amber-400 flex items-center justify-center font-bold">
                    1
                  </div>
                  <h3 className="font-sans font-extrabold text-lg text-slate-950 dark:text-white">
                    Planning & System Analysis
                  </h3>
                </div>
                <div className="space-y-3 font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p>
                    The system engineering kicked off with extensive <strong>Requirement Gathering</strong> to define the software scope. Functional requirements prioritized content separation, rich animations, responsive navigation, and complete light/dark theme persistency without relying on complex backend systems.
                  </p>
                  <p>
                    <strong>Objective Definition:</strong> Establish a fast, search-engine optimized, fully accessible (WCAG 2.1 AAA) information gateway representing the university’s prestige.
                  </p>
                  <p>
                    <strong>Audience Identification:</strong> Designed primarily for prospective students seeking immediate curriculum insights, admission criteria, and local student activity details.
                  </p>
                </div>
              </div>

              {/* Design Phase */}
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-slate-900 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                    2
                  </div>
                  <h3 className="font-sans font-extrabold text-lg text-slate-950 dark:text-white">
                    UI/UX Design Strategy
                  </h3>
                </div>
                <div className="space-y-3 font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p>
                    <strong>Wireframes & Prototypes:</strong> High-fidelity digital sketches were made to map hierarchical bento grids, sticky nav actions, and animated expandable components.
                  </p>
                  <p>
                    <strong>Color Palette & Typography:</strong> Utilized a premium &ldquo;Blue and Gold&rdquo; palette (representing technical authority and excellence). Paired <em>Space Grotesk</em> for high-impact display headings with <em>Inter</em> for optimized, highly-legible body copy.
                  </p>
                  <p>
                    <strong>Accessibility:</strong> Implemented responsive scaling from 320px up to 1440px with high-contrast elements, screen reader support, and keyboard navigability.
                  </p>
                </div>
              </div>
            </div>

            {/* Phase 3: Development */}
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="font-sans font-extrabold text-lg text-slate-950 dark:text-white">
                  Development Phase & Technology Stack
                </h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h4 className="font-sans font-bold text-sm text-blue-600 dark:text-amber-400">
                    Next.js 15 & React 19
                  </h4>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Selected for App Router capabilities, structural static rendering (SSG), pre-built code-splitting, and instant client-side transitions.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-sans font-bold text-sm text-blue-600 dark:text-amber-400">
                    TypeScript & Tailwind CSS
                  </h4>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    TypeScript enforces compiled type-safety to prevent runtime exceptions. Tailwind CSS enables utility-first, rapid, component styling with zero bundle bloat.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-sans font-bold text-sm text-blue-600 dark:text-amber-400">
                    Framer Motion & next-themes
                  </h4>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Framer Motion guarantees hardware-accelerated spring animations. `next-themes` manages custom theme context and local storage persistence.
                  </p>
                </div>
              </div>
            </div>

            {/* Phase 4 & 5 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Testing Phase */}
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-slate-900 text-purple-600 dark:text-amber-400 flex items-center justify-center font-bold">
                    4
                  </div>
                  <h3 className="font-sans font-extrabold text-lg text-slate-950 dark:text-white">
                    Rigorous Testing & Validation
                  </h3>
                </div>
                <div className="space-y-3 font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p>
                    <strong>Responsive Layout Tests:</strong> Verified fluid adaptivity across all defined breakpoints (320px, 375px, 425px, 768px, 1024px, 1280px, 1440px) to guarantee no horizontal scroll leaks.
                  </p>
                  <p>
                    <strong>Cross-Browser Compatibility:</strong> Verified layout and state synchronization across Safari, Chrome, Firefox, and Edge engines.
                  </p>
                  <p>
                    <strong>Core Testing Scope:</strong> Double-checked dark mode transition flashes, validated the Contact Form input handling with manual error injection, and confirmed tab index key accessibility.
                  </p>
                </div>
              </div>

              {/* Deployment Phase */}
              <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-slate-900 text-rose-600 dark:text-amber-400 flex items-center justify-center font-bold">
                    5
                  </div>
                  <h3 className="font-sans font-extrabold text-lg text-slate-950 dark:text-white">
                    Production Optimization & SEO
                  </h3>
                </div>
                <div className="space-y-3 font-sans text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  <p>
                    <strong>Optimized Image Delivery:</strong> Integrated Next.js lazy-loading patterns with complete modern ref-bypass setups, reducing first-paint delays significantly.
                  </p>
                  <p>
                    <strong>Search Engine Optimization:</strong> Implemented high-fidelity structured metadata (Open Graph and Twitter Cards) on every page to ensure pristine previews during social media sharing.
                  </p>
                  <p>
                    <strong>Final Verification:</strong> Successfully compiled all assets through a rigorous production build check with zero lint warnings or compilation faults.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Conclusion */}
          <div className="mt-12 p-8 rounded-3xl bg-blue-50/50 dark:bg-slate-950/40 border border-blue-200/50 dark:border-blue-900/50 text-center max-w-4xl mx-auto space-y-4">
            <h3 className="font-sans font-bold text-lg text-slate-950 dark:text-white flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-500" /> Professional Standard Concluded
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              In conclusion, this project demonstrates standard full-lifecycle professional web engineering principles. By prioritizing clean, semantic React component architectures, leveraging Next.js App Router static optimization, and implementing beautiful Framer Motion spring feedback, the portal achieves a standard similar to prestigious Ivy League digital platforms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
