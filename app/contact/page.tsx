'use client';

import * as React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin, Twitter, Navigation, Compass, Sparkles } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import FAQ from '@/components/FAQ';
import { motion } from 'motion/react';

export default function ContactPage() {
  return (
    <div id="contact-page-wrapper" className="pt-24 min-h-screen">
      
      {/* 1 Hero Header Section */}
      <section className="relative py-16 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="absolute top-1/2 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/50 dark:border-blue-800/50 text-blue-800 dark:text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-amber-500" />
            <span>CONNECT WITH US</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-extrabold text-slate-950 dark:text-white leading-tight">
            Contact & Campus Info
          </h1>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Get in touch with our admissions board, plan a campus tour, or locate our administrative blocks. We are here to support your learning journey.
          </p>
        </div>
      </section>

      {/* 2 Main Content Layout Section */}
      <section id="contact-content-section" className="py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Contact Information & Map */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Contact Cards Grid */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-8 shadow-sm space-y-6">
                <h3 className="font-sans font-extrabold text-lg text-slate-950 dark:text-white">
                  University Contact Information
                </h3>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 text-blue-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                        Campus Location
                      </h4>
                      <p className="font-sans text-sm text-slate-700 dark:text-slate-300 font-semibold mt-0.5">
                        100 University Boulevard, Academic City, VC 90210
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 text-blue-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                        Call / General Support
                      </h4>
                      <p className="font-sans text-sm text-slate-700 dark:text-slate-300 font-semibold mt-0.5">
                        +1 (555) 123-4567
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 text-blue-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                        Email Admissions
                      </h4>
                      <p className="font-sans text-sm text-slate-700 dark:text-slate-300 font-semibold mt-0.5">
                        admissions@venite.edu
                      </p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex gap-4 items-start">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 text-blue-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-sm">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                        Administrative Hours
                      </h4>
                      <p className="font-sans text-sm text-slate-700 dark:text-slate-300 font-semibold mt-0.5">
                        Monday &ndash; Friday: 8:00 AM &ndash; 5:00 PM <br />
                        Saturday: 9:00 AM &ndash; 1:00 PM (Admissions Only)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social media connections */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-850 space-y-3">
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-400">
                    Connect On Social Channels
                  </h4>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-blue-600 hover:text-white dark:bg-slate-950 dark:hover:bg-blue-600 dark:hover:text-white flex items-center justify-center transition-colors shadow-sm"
                      aria-label="Facebook link"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-pink-600 hover:text-white dark:bg-slate-950 dark:hover:bg-pink-600 dark:hover:text-white flex items-center justify-center transition-colors shadow-sm"
                      aria-label="Instagram link"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-blue-700 hover:text-white dark:bg-slate-950 dark:hover:bg-blue-700 dark:hover:text-white flex items-center justify-center transition-colors shadow-sm"
                      aria-label="LinkedIn link"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-700 hover:text-white dark:bg-slate-950 dark:hover:bg-slate-700 dark:hover:text-white flex items-center justify-center transition-colors shadow-sm"
                      aria-label="Twitter link"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Spectacular Google Map Placeholder */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800 p-6 shadow-sm overflow-hidden space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <h3 className="font-sans font-extrabold text-sm text-slate-950 dark:text-white">
                      Interactive Campus Map
                    </h3>
                    <p className="font-sans text-[11px] text-slate-400">
                      Located in the heart of Academic City
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-blue-600 dark:text-amber-400 tracking-wider">
                    <Navigation className="w-3 h-3" /> Get Directions
                  </div>
                </div>

                {/* SVG Map representation */}
                <div className="relative h-56 rounded-2xl overflow-hidden bg-blue-50/40 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 flex items-center justify-center">
                  {/* Styled Map SVGs */}
                  <svg className="absolute inset-0 w-full h-full text-slate-200 dark:text-slate-850" xmlns="http://www.w3.org/2000/svg">
                    {/* Grid streets */}
                    <line x1="0" y1="50" x2="400" y2="50" stroke="currentColor" strokeWidth="4" />
                    <line x1="0" y1="130" x2="400" y2="130" stroke="currentColor" strokeWidth="6" />
                    <line x1="0" y1="180" x2="400" y2="180" stroke="currentColor" strokeWidth="3" />
                    <line x1="120" y1="0" x2="120" y2="300" stroke="currentColor" strokeWidth="5" />
                    <line x1="280" y1="0" x2="280" y2="300" stroke="currentColor" strokeWidth="4" />
                    
                    {/* Parks / Buildings */}
                    <rect x="20" y="70" width="80" height="40" rx="4" fill="#3b82f6" fillOpacity="0.1" />
                    <rect x="140" y="10" width="120" height="80" rx="8" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="1" strokeDasharray="2" />
                    <rect x="300" y="150" width="80" height="50" rx="4" fill="#eab308" fillOpacity="0.1" />
                  </svg>
                  
                  {/* Street Labels */}
                  <span className="absolute top-10 left-32 font-mono text-[9px] font-semibold text-slate-400 tracking-wider">
                    UNIVERSITY BLVD
                  </span>
                  <span className="absolute bottom-16 left-4 font-mono text-[9px] font-semibold text-slate-400 tracking-wider">
                    ACADEMIC AVE
                  </span>

                  {/* Interactive Pin */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
                  >
                    <div className="px-2.5 py-1.5 rounded-lg bg-blue-600 dark:bg-amber-500 text-white dark:text-slate-950 font-sans text-[10px] font-extrabold shadow-md flex items-center gap-1.5 whitespace-nowrap">
                      <Sparkles className="w-3 h-3 shrink-0 text-amber-300 dark:text-blue-700" /> Venite University
                    </div>
                    {/* Pointer */}
                    <div className="w-2.5 h-2.5 bg-blue-600 dark:bg-amber-500 rotate-45 -mt-1 shadow-md" />
                  </motion.div>
                </div>
              </div>

            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <React.Suspense fallback={<div className="animate-pulse bg-white dark:bg-slate-900 rounded-3xl h-[600px] border border-slate-200/50 dark:border-slate-800" />}>
                <ContactForm />
              </React.Suspense>
            </div>

          </div>
        </div>
      </section>

      {/* 3 FAQ Accordion Section */}
      <section id="faq-section" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQ />
        </div>
      </section>

    </div>
  );
}
