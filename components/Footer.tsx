import Link from 'next/link';
import { GraduationCap, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="university-footer" className="bg-slate-900 text-slate-300 border-t border-slate-800">
      {/* Upper Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Intro */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20">
                <GraduationCap className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <span className="font-sans text-xl font-bold tracking-tight text-white">
                  VENITE
                </span>
                <span className="text-xs block font-sans tracking-[0.2em] text-amber-400 font-bold -mt-1">
                  UNIVERSITY
                </span>
              </div>
            </Link>
            <p className="font-sans text-sm text-slate-400 leading-relaxed">
              Pursuing excellence, building character, and empowering future leaders through modern research, outstanding scholarship, and industry-aligned instruction.
            </p>
            {/* Social media */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook Link"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-blue-700 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 hover:text-white flex items-center justify-center transition-colors duration-200"
                aria-label="Twitter Link"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans font-bold text-sm uppercase tracking-wider text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4 font-sans text-sm">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  All Programmes
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Contact & Campus Info
                </Link>
              </li>
              <li>
                <Link href="/contact?apply=true" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Admissions Application
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Programmes */}
          <div>
            <h3 className="font-sans font-bold text-sm uppercase tracking-wider text-white mb-6">
              Programmes
            </h3>
            <ul className="space-y-4 font-sans text-sm">
              <li>
                <Link href="/programmes" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Computer Science
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Software Engineering
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Nursing Science
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Business Administration
                </Link>
              </li>
              <li>
                <Link href="/programmes" className="hover:text-amber-400 transition-colors duration-200 text-slate-400">
                  Accounting & Auditing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h3 className="font-sans font-bold text-sm uppercase tracking-wider text-white mb-6">
              Contact Info
            </h3>
            <ul className="space-y-4 font-sans text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  100 University Boulevard, Academic City, VC 90210
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-slate-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0" />
                <span className="text-slate-400">admissions@venite.edu</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Lower Footer */}
      <div className="bg-slate-950 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-slate-500">
            &copy; {currentYear} Venite University. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-xs text-slate-500">
            <Link href="/about" className="hover:text-slate-400">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-slate-400">
              Terms of Use
            </Link>
            <Link href="/contact" className="hover:text-slate-400">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
