'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What are the application deadlines for the 2026/2027 academic session?",
    answer: "Admissions application for the Fall semester closes on August 30, 2026. For the Spring semester, the deadline is December 15, 2026. Late applications may be considered under special professional guidelines, subject to space availability."
  },
  {
    question: "Are there merit-based or need-based scholarships available?",
    answer: "Yes! Venite University offers numerous scholarship programs. Our Elite Merit Scholarship covers full tuition for top-performing incoming students. We also provide Work-Study programs, athletic grants, and need-based financial subsidies. Contact the financial aid office at bursar@venite.edu for application forms."
  },
  {
    question: "Can I transfer credits from another accredited university?",
    answer: "Certainly. Students transferring from accredited tertiary institutions must submit official transcripts, course descriptions, and a transfer application form. Credit transfer approvals are determined by the respective department heads on a case-by-case basis."
  },
  {
    question: "Is campus accommodation guaranteed for first-year students?",
    answer: "Yes, on-campus accommodation in our modern, secure residence halls is 100% guaranteed for all incoming first-year undergraduate students, provided they complete their hostel housing application and deposit before the July 31 deadline."
  },
  {
    question: "Are professional courses and postgraduate programs offered online?",
    answer: "We offer hybrid and fully online options for many of our professional certificates (including Data Analytics) and select postgraduate programs (such as the Master of Public Health). Our state-of-the-art virtual learning environment (VLE) ensures high engagement and rich collaboration."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq-accordion-container" className="space-y-4 max-w-3xl mx-auto">
      <div className="text-center space-y-2 mb-8">
        <h2 className="font-sans font-extrabold text-2xl md:text-3xl text-slate-950 dark:text-white">
          Frequently Asked Questions
        </h2>
        <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Find instant answers to the most common inquiries regarding admission requirements, tuition, accommodation, and campus life.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="border border-slate-200/60 dark:border-slate-800/80 rounded-2xl bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus:bg-slate-50/50 dark:focus:bg-slate-800/30 cursor-pointer"
                aria-expanded={isOpen}
              >
                <div className="flex items-center gap-3 pr-4">
                  <HelpCircle className="w-5 h-5 text-blue-600 dark:text-amber-400 shrink-0" />
                  <span className="font-sans font-bold text-sm md:text-base text-slate-900 dark:text-white">
                    {faq.question}
                  </span>
                </div>
                <div className="text-slate-400 dark:text-slate-500 shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5 text-blue-600 dark:text-amber-400" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800/60 font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
