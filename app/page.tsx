'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  GraduationCap,
  Award,
  FlaskConical,
  Lightbulb,
  DollarSign,
  Globe,
  ArrowRight,
  Sparkles,
  BookOpen,
  Camera
} from 'lucide-react';
import Hero from '@/components/Hero';
import ProgrammeCard from '@/components/ProgrammeCard';
import TestimonialCard from '@/components/TestimonialCard';
import NewsCard from '@/components/NewsCard';
import { programmesData } from '@/data/programmes';
import { testimonialsData } from '@/data/testimonials';
import { newsData } from '@/data/news';

// Why Choose Venite Data
const whyChooseData = [
  {
    id: 'wc-excellence',
    title: 'Academic Excellence',
    description: 'Our curriculum is structured to match the world’s elite Ivy League institutions, encouraging deep analytical and critical reasoning.',
    icon: GraduationCap,
    color: 'from-blue-500/20 to-blue-600/5 dark:from-blue-500/10'
  },
  {
    id: 'wc-lecturers',
    title: 'Experienced Lecturers',
    description: 'Learn directly from PhD holders, veteran industry practitioners, and globally acclaimed research scientists.',
    icon: Award,
    color: 'from-amber-500/20 to-amber-600/5 dark:from-amber-500/10'
  },
  {
    id: 'wc-labs',
    title: 'Modern Laboratories',
    description: 'Our engineering, nursing simulation, and computer science laboratories are equipped with latest state-of-the-art technological systems.',
    icon: FlaskConical,
    color: 'from-emerald-500/20 to-emerald-600/5 dark:from-emerald-500/10'
  },
  {
    id: 'wc-innovation',
    title: 'Innovation Incubation',
    description: 'Our student business hub funds viable startups, supports prototype creation, and secures intellectual property patents.',
    icon: Lightbulb,
    color: 'from-purple-500/20 to-purple-600/5 dark:from-purple-500/10'
  },
  {
    id: 'wc-scholarships',
    title: 'Elite Scholarships',
    description: 'We believe genius should not be limited by finance. We award over 150 full and partial merit-based academic scholarships annually.',
    icon: DollarSign,
    color: 'from-rose-500/20 to-rose-600/5 dark:from-rose-500/10'
  },
  {
    id: 'wc-recognition',
    title: 'Global Recognition',
    description: 'Our degrees open doors globally. Our graduates enjoy swift corporate recruitment, with a 95% employment rate.',
    icon: Globe,
    color: 'from-indigo-500/20 to-indigo-600/5 dark:from-indigo-500/10'
  },
];

// Campus Life Gallery Data
const galleryData = [
  { id: 'gal-sports', title: 'Falcons Arena Sports Complex', desc: 'World-class athletic stadium & Olympic size pools.', image: 'https://picsum.photos/seed/sports_complex/800/600' },
  { id: 'gal-library', title: 'Elizabeth Carter Library', desc: 'Over 250,000 physical volumes and 24/7 digital academic databases.', image: 'https://picsum.photos/seed/university_library/800/600' },
  { id: 'gal-hostels', title: 'Regency Campus Residences', desc: 'Fully air-conditioned single and double rooms with fast internet.', image: 'https://picsum.photos/seed/student_dorm/800/600' },
  { id: 'gal-hub', title: 'Turing Technology Incubation Hub', desc: 'Equipped with visual labs, 3D printers and high performance computing.', image: 'https://picsum.photos/seed/incubator/800/600' },
  { id: 'gal-activities', title: 'Annual Student Arts Gala', desc: 'A vibrant display of diverse culinary, theatrical and musical culture.', image: 'https://picsum.photos/seed/student_activities/800/600' },
];

export default function HomePage() {
  // Filter for the 6 featured programs requested in prompt
  const featuredProgrammes = React.useMemo(() => {
    const targets = [
      'B.Sc. Computer Science',
      'B.Sc. Software Engineering',
      'B.Sc. Business Administration',
      'B.Sc. Accounting',
      'Bachelor of Nursing Science (B.N.Sc.)',
      'B.Sc. Mass Communication',
    ];
    return programmesData.filter(p => targets.includes(p.title));
  }, []);

  return (
    <div id="home-page-wrapper">
      {/* 1 Hero Section */}
      <Hero />

      {/* 2 Why Choose Venite Section */}
      <section id="why-choose-us" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/50 dark:border-blue-800/50 text-blue-800 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>THE VENITE ADVANTAGE</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-slate-950 dark:text-white">
              Why Choose Venite University?
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              We provide an integrated, supportive ecosystem that blends intense technical competence with rigorous academic exploration, setting our graduates apart in the global space.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseData.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/60 bg-gradient-to-br ${item.color} hover:shadow-md transition-all duration-300 group`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-950 shadow-sm flex items-center justify-center text-blue-600 dark:text-amber-400 group-hover:scale-110 transition-transform duration-200 shrink-0 mb-6">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-sans font-bold text-lg text-slate-950 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 3 Featured Programmes Section */}
      <section id="featured-programmes" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/50 dark:border-amber-800/50 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                <span>POPULAR CAREER PATHWAYS</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-slate-950 dark:text-white">
                Featured Academic Programmes
              </h2>
              <p className="font-sans text-sm text-slate-600 dark:text-slate-400">
                Discover our highly sought-after undergraduate degrees, built in partnership with leading global corporations to match immediate employment demands.
              </p>
            </div>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-2 font-sans font-bold text-sm text-blue-600 dark:text-amber-400 hover:underline group shrink-0"
            >
              See All Programmes <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProgrammes.map((programme) => (
              <ProgrammeCard key={programme.id} programme={programme} />
            ))}
          </div>

        </div>
      </section>

      {/* 4 Campus Life (Gallery) Section */}
      <section id="campus-life" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/50 dark:border-blue-800/50 text-blue-800 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>EXPERIENCE THE VIBE</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-slate-950 dark:text-white">
              Vibrant Campus Life
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              At Venite, education happens both inside and outside the lecture halls. Our gorgeous physical facilities foster teamwork, continuous technical creation, and lifelong friendships.
            </p>
          </div>

          {/* Bento-Grid Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px] sm:auto-rows-[300px]">
            {/* Main Item (Sports) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-8 md:row-span-2 relative rounded-3xl overflow-hidden shadow-sm group cursor-pointer"
            >
              <Image
                src={galleryData[0].image}
                alt={galleryData[0].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="px-2.5 py-1 text-[9px] uppercase tracking-wider font-extrabold bg-amber-500 text-slate-950 rounded-full">
                  Falcons Varsity
                </span>
                <h3 className="font-sans font-extrabold text-xl md:text-2xl pt-1">
                  {galleryData[0].title}
                </h3>
                <p className="font-sans text-xs text-slate-200 leading-relaxed max-w-lg">
                  {galleryData[0].desc}
                </p>
              </div>
            </motion.div>

            {/* Library (Standard item) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-4 relative rounded-3xl overflow-hidden shadow-sm group cursor-pointer"
            >
              <Image
                src={galleryData[1].image}
                alt={galleryData[1].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-sans font-bold text-sm md:text-base">
                  {galleryData[1].title}
                </h3>
                <p className="font-sans text-[10px] text-slate-200 line-clamp-1">
                  {galleryData[1].desc}
                </p>
              </div>
            </motion.div>

            {/* Hostel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-4 relative rounded-3xl overflow-hidden shadow-sm group cursor-pointer"
            >
              <Image
                src={galleryData[2].image}
                alt={galleryData[2].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-sans font-bold text-sm md:text-base">
                  {galleryData[2].title}
                </h3>
                <p className="font-sans text-[10px] text-slate-200 line-clamp-1">
                  {galleryData[2].desc}
                </p>
              </div>
            </motion.div>

            {/* Innovation hub */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-6 relative rounded-3xl overflow-hidden shadow-sm group cursor-pointer"
            >
              <Image
                src={galleryData[3].image}
                alt={galleryData[3].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-sans font-bold text-sm md:text-base">
                  {galleryData[3].title}
                </h3>
                <p className="font-sans text-[10px] text-slate-200 line-clamp-1">
                  {galleryData[3].desc}
                </p>
              </div>
            </motion.div>

            {/* Student Activities */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:col-span-6 relative rounded-3xl overflow-hidden shadow-sm group cursor-pointer"
            >
              <Image
                src={galleryData[4].image}
                alt={galleryData[4].title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-sans font-bold text-sm md:text-base">
                  {galleryData[4].title}
                </h3>
                <p className="font-sans text-[10px] text-slate-200 line-clamp-1">
                  {galleryData[4].desc}
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 5 Testimonials Section */}
      <section id="student-testimonials" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
            <span className="font-sans font-extrabold text-xs text-blue-600 dark:text-amber-400 uppercase tracking-widest block">
              STUDENT CORNER
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-slate-950 dark:text-white">
              What Our Scholars Say
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Discover how our academic environment and research labs have shaped our students’ career pathways.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonialsData.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

        </div>
      </section>

      {/* 6 Latest News Section */}
      <section id="latest-news" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16">
            <div className="space-y-3 max-w-2xl">
              <span className="font-sans font-extrabold text-xs text-blue-600 dark:text-amber-400 uppercase tracking-widest block">
                PRESS ROOM
              </span>
              <h2 className="text-3xl md:text-4xl font-sans font-extrabold tracking-tight text-slate-950 dark:text-white">
                Latest University News
              </h2>
              <p className="font-sans text-sm text-slate-600 dark:text-slate-400">
                Stay updated with our breakthroughs in artificial intelligence labs, scholarship announcements, and sports triumphs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsData.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
