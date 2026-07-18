'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const searchParams = useSearchParams();
  const isApplyIntent = searchParams ? searchParams.get('apply') === 'true' : false;

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    subject: isApplyIntent ? 'Admissions Application' : '',
    message: isApplyIntent ? 'I would like to apply for the upcoming 2026/2027 academic session. Please send me detailed application guidelines.' : '',
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  // Update subject/message if searchParams changes
  React.useEffect(() => {
    if (isApplyIntent) {
      const timer = setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          subject: 'Admissions Application',
          message: 'I would like to apply for the upcoming 2026/2027 academic session. Please send me detailed application guidelines.',
        }));
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [isApplyIntent]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message content is required';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div id="contact-form-container" className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/50 dark:border-slate-800/80 p-6 sm:p-10 shadow-sm">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-12 space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h3 className="font-sans font-bold text-2xl text-slate-900 dark:text-white">
                Message Sent Successfully!
              </h3>
              <p className="font-sans text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                Thank you for contacting Venite University. Our admissions/support desk has received your inquiry and will respond to you within 24 working hours.
              </p>
            </div>
            <button
              onClick={() => setIsSuccess(false)}
              className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 font-sans font-bold text-xs text-slate-700 dark:text-slate-200 transition-colors duration-200"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-sans font-extrabold text-2xl text-slate-950 dark:text-white">
                Send Us a Message
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Have questions about programs, admissions, or campus life? Fill the form below.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="name-input" className="block font-sans text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="name-input"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50 dark:bg-slate-950 dark:text-white ${
                      errors.name
                        ? 'border-red-500 dark:border-red-500/50 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-600 dark:focus:border-amber-500'
                    }`}
                    placeholder="e.g. John Doe"
                  />
                  {errors.name && (
                    <div className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="email-input" className="block font-sans text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email-input"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50 dark:bg-slate-950 dark:text-white ${
                      errors.email
                        ? 'border-red-500 dark:border-red-500/50 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-600 dark:focus:border-amber-500'
                    }`}
                    placeholder="e.g. johndoe@example.com"
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="space-y-1.5">
                <label htmlFor="phone-input" className="block font-sans text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Phone Number
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    id="phone-input"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50 dark:bg-slate-950 dark:text-white ${
                      errors.phone
                        ? 'border-red-500 dark:border-red-500/50 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-600 dark:focus:border-amber-500'
                    }`}
                    placeholder="e.g. +1 (555) 000-0000"
                  />
                  {errors.phone && (
                    <div className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject-select" className="block font-sans text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Subject / Topic
                </label>
                <div className="relative">
                  <select
                    id="subject-select"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50 dark:bg-slate-950 dark:text-white ${
                      errors.subject
                        ? 'border-red-500 dark:border-red-500/50 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-blue-600 dark:focus:border-amber-500'
                    }`}
                  >
                    <option value="">-- Select a subject --</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Admissions Application">Admissions & Applications</option>
                    <option value="Scholarships & Aid">Scholarships & Financial Aid</option>
                    <option value="Academic Programs">Academic Programs Inquiry</option>
                    <option value="Campus Tours">Request a Campus Tour</option>
                    <option value="Other">Other Issues</option>
                  </select>
                  {errors.subject && (
                    <div className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.subject}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label htmlFor="message-textarea" className="block font-sans text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                Your Message
              </label>
              <div className="relative">
                <textarea
                  id="message-textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`w-full px-4 py-3 rounded-xl border font-sans text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50 dark:bg-slate-950 dark:text-white resize-none ${
                    errors.message
                      ? 'border-red-500 dark:border-red-500/50 focus:border-red-500'
                      : 'border-slate-200 dark:border-slate-800 focus:border-blue-600 dark:focus:border-amber-500'
                  }`}
                  placeholder="Type your message details here..."
                />
                {errors.message && (
                  <div className="flex items-center gap-1 text-red-500 text-[11px] font-semibold mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-amber-500 dark:to-amber-600 dark:text-slate-950 text-white font-sans font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Sending Inquiry...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Send Message
                </>
              )}
            </button>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
}
