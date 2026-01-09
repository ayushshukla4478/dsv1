'use client';

import { useState, useEffect } from 'react';

export default function ConsultationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Listen for open modal events
  useEffect(() => {
    const handleOpenConsultation = () => {
      setIsOpen(true);
      setSubmitted(false);
    };

    document.addEventListener('open-consultation', handleOpenConsultation);
    return () => document.removeEventListener('open-consultation', handleOpenConsultation);
  }, []);

  // Close on Esc key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setSubmitted(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-devnsecure-charcoal border border-devnsecure-charcoal/50 rounded-lg max-w-xl w-full shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-gray-400 hover:text-devnsecure-teal transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Content */}
          <div className="p-8 md:p-12">
            {!submitted ? (
              <>
                {/* Header */}
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-devnsecure-white mb-3">
                    Start a Secure Build
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Share a few details. We'll respond with clarity — not pressure.
                  </p>
                </div>

                {/* Form */}
                <form
                  action="mailto:devnsecure.dev@gmail.com"
                  method="POST"
                  encType="text/plain"
                  onSubmit={handleFormSubmit}
                  className="space-y-6"
                >
                  {/* Email */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-3">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="Email"
                      placeholder="you@company.com"
                      required
                      className="w-full bg-devnsecure-black border border-devnsecure-charcoal/50 rounded px-4 py-3 text-devnsecure-white placeholder-gray-600 focus:outline-none focus:border-devnsecure-teal focus:ring-1 focus:ring-devnsecure-teal/20 transition-all duration-300"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-3">
                      WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      name="WhatsApp"
                      placeholder="+91XXXXXXXXXX"
                      required
                      className="w-full bg-devnsecure-black border border-devnsecure-charcoal/50 rounded px-4 py-3 text-devnsecure-white placeholder-gray-600 focus:outline-none focus:border-devnsecure-teal focus:ring-1 focus:ring-devnsecure-teal/20 transition-all duration-300"
                    />
                  </div>

                  {/* Project Context */}
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-3">
                      Project Context (Optional)
                    </label>
                    <textarea
                      name="Project_Context"
                      placeholder="What are you building or improving?"
                      rows={4}
                      className="w-full bg-devnsecure-black border border-devnsecure-charcoal/50 rounded px-4 py-3 text-devnsecure-white placeholder-gray-600 focus:outline-none focus:border-devnsecure-teal focus:ring-1 focus:ring-devnsecure-teal/20 transition-all duration-300 resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full px-8 py-3 border-2 border-devnsecure-teal text-devnsecure-teal font-semibold text-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-devnsecure-teal hover:text-devnsecure-black hover:shadow-lg hover:shadow-devnsecure-teal/30"
                    >
                      Send Request
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-300 text-lg mb-4">
                  Request sent successfully.
                </p>
                <p className="text-gray-400 text-sm">
                  We'll reach out shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
