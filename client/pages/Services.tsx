'use client';

import { useState, useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const sections = [
  { id: 'backend', number: '01', title: 'Backend Systems', label: 'Backend Systems' },
  { id: 'database', number: '02', title: 'Database', label: 'Databases' },
  { id: 'security', number: '03', title: 'Security', label: 'Security' },
  { id: 'why', number: '04', title: 'Why DevNsecure', label: 'Why DevNsecure' },
  { id: 'getstarted', number: '05', title: 'Get Started', label: 'Get Started' },
];

export default function Services() {
  const [activeSection, setActiveSection] = useState('backend');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Scroll-driven section detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = sectionRefs.current[sectionId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="bg-devnsecure-black min-h-screen">
      <Header />

      <div className="flex relative">
        {/* ===== FIXED LEFT SIDEBAR NAV ===== */}
        <div className="fixed left-0 top-32 h-screen w-64 bg-devnsecure-black border-r border-devnsecure-charcoal/50 pl-8 pt-12 hidden lg:block">
          <div className="space-y-6">
            {sections.map((section) => (
              <button
                key={section.id}
                data-section={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`block text-left text-sm transition-all duration-300 relative pl-4 ${
                  activeSection === section.id
                    ? 'text-devnsecure-teal font-semibold'
                    : 'text-gray-400 hover:text-gray-300'
                }`}
              >
                {/* Left indicator line */}
                {activeSection === section.id && (
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-devnsecure-teal"></div>
                )}
                <span className="text-xs uppercase tracking-widest block mb-1">
                  — {section.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ===== MAIN CONTENT (RIGHT SIDE) ===== */}
        <div className="flex-1 lg:ml-64">
          {/* HERO SECTION */}
          <section className="py-24 md:py-32 px-6 md:px-12 max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-devnsecure-white mb-4 animate-fade-in-up">
                OUR SERVICES
              </h1>
              <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                We build backend systems with strong foundations — so products scale without breaking.
              </p>
              {/* Animated line */}
              <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="h-px w-32 bg-gradient-to-r from-transparent via-devnsecure-teal to-transparent"></div>
              </div>
            </div>
          </section>

          {/* SECTION 1: BACKEND SYSTEMS */}
          <section
            id="backend"
            ref={(el) => {
              if (el) sectionRefs.current['backend'] = el;
            }}
            className="py-20 px-6 md:px-12 max-w-5xl mx-auto scroll-mt-32"
          >
            <div className="flex gap-8 md:gap-12">
              <div className="hidden md:block flex-shrink-0">
                <span className="text-3xl font-bold text-devnsecure-teal/30">01</span>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-devnsecure-white mb-2 animate-fade-in-up">
                  Backend Systems Engineering
                </h2>
                <p className="text-gray-400 text-sm italic mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  Production-ready backend systems designed for scale, correctness, and longevity.
                </p>

                {/* Capability Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  {[
                    'REST API development',
                    'Business logic & workflow design',
                    'Authentication & authorization systems',
                    'Payment & subscription systems',
                    'Scalable backend architecture',
                    'Third-party API integrations',
                    'Backend performance optimization',
                    'Legacy backend refactoring',
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="group text-gray-300 text-sm py-3 px-4 rounded cursor-pointer hover:bg-devnsecure-charcoal/50 transition-all duration-300 relative"
                    >
                      <span className="inline-block relative">
                        {item}
                        <div className="absolute bottom-0 left-0 w-0 h-px bg-devnsecure-teal group-hover:w-full transition-all duration-300"></div>
                      </span>
                    </div>
                  ))}
                </div>

                {/* Technology Strip */}
                <div className="mb-10 pb-10 border-b border-devnsecure-charcoal/50 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Technologies</p>
                  <div className="flex gap-6 flex-wrap">
                    {['Java/Spring Boot', 'Node.js', 'Express', 'REST'].map((tech) => (
                      <span key={tech} className="text-gray-400 text-xs opacity-70">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Best For */}
                <div className="bg-devnsecure-charcoal/30 border border-devnsecure-charcoal/50 rounded p-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Best For</p>
                  <p className="text-gray-300 text-sm">
                    Startups • SaaS Platforms • Internal Tools • Enterprise Systems
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: DATABASE ENGINEERING */}
          <section
            id="database"
            ref={(el) => {
              if (el) sectionRefs.current['database'] = el;
            }}
            className="py-20 px-6 md:px-12 max-w-5xl mx-auto scroll-mt-32 border-t border-devnsecure-charcoal/50"
          >
            <div className="flex gap-8 md:gap-12">
              <div className="hidden md:block flex-shrink-0">
                <span className="text-3xl font-bold text-devnsecure-teal/30">02</span>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-devnsecure-white mb-2 animate-fade-in-up">
                  Database & Data Flow Engineering
                </h2>
                <p className="text-gray-400 text-sm italic mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  Reliable systems are built on predictable data behavior.
                </p>

                {/* Capability Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  {[
                    'Database architecture & schema design',
                    'SQL & NoSQL database setup',
                    'Query optimization & indexing',
                    'Data migration & transformation',
                    'Transaction & data integrity handling',
                    'Backup, recovery & disaster planning',
                    'Database scalability & monitoring',
                    'Data pipeline design',
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="group text-gray-300 text-sm py-3 px-4 rounded cursor-pointer hover:bg-devnsecure-charcoal/50 transition-all duration-300 relative"
                    >
                      <span className="inline-block relative">
                        {item}
                        <div className="absolute bottom-0 left-0 w-0 h-px bg-devnsecure-teal group-hover:w-full transition-all duration-300"></div>
                      </span>
                    </div>
                  ))}
                </div>

                {/* Database Strip */}
                <div className="mb-10 pb-10 border-b border-devnsecure-charcoal/50 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Database Systems</p>
                  <div className="flex gap-6 flex-wrap">
                    {['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'].map((db) => (
                      <span key={db} className="text-gray-400 text-xs opacity-70">
                        {db}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Emphasis Line */}
                <div className="bg-devnsecure-charcoal/30 border border-devnsecure-charcoal/50 rounded p-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                  <p className="text-gray-300 text-sm font-mono">
                    Data models are designed from access patterns — not assumptions.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 3: BACKEND SECURITY */}
          <section
            id="security"
            ref={(el) => {
              if (el) sectionRefs.current['security'] = el;
            }}
            className="py-20 px-6 md:px-12 max-w-5xl mx-auto scroll-mt-32 border-t border-devnsecure-charcoal/50"
          >
            <div className="flex gap-8 md:gap-12">
              <div className="hidden md:block flex-shrink-0">
                <span className="text-3xl font-bold text-devnsecure-teal/30">03</span>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-devnsecure-white mb-2 animate-fade-in-up">
                  Backend Security & Hardening
                </h2>
                <p className="text-gray-400 text-sm italic mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                  Security is engineered into the system — not added later.
                </p>

                {/* Capability Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                  {[
                    'Secure authentication systems (JWT, RBAC)',
                    'API security hardening',
                    'Data encryption & protection',
                    'Payment security best practices',
                    'Vulnerability assessment & remediation',
                    'Secure configuration & environment setup',
                    'Logging, monitoring & audit trails',
                    'Compliance-ready backend practices',
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="group text-gray-300 text-sm py-3 px-4 rounded cursor-pointer hover:bg-devnsecure-charcoal/50 transition-all duration-300 relative"
                    >
                      <span className="inline-block relative">
                        {item}
                        <div className="absolute bottom-0 left-0 w-0 h-px bg-devnsecure-teal group-hover:w-full transition-all duration-300"></div>
                      </span>
                    </div>
                  ))}
                </div>

                {/* Security Note */}
                <div className="bg-devnsecure-charcoal/30 border border-devnsecure-charcoal/50 rounded p-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                  <p className="text-gray-300 text-sm">
                    Focused on long-term trust, privacy, and system resilience.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: WHY DEVNSECURE */}
          <section
            id="why"
            ref={(el) => {
              if (el) sectionRefs.current['why'] = el;
            }}
            className="py-20 px-6 md:px-12 max-w-5xl mx-auto scroll-mt-32 border-t border-devnsecure-charcoal/50"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div className="animate-fade-in-up">
                <h2 className="text-3xl font-bold text-devnsecure-white mb-6">
                  Why DevNsecure
                </h2>
                <p className="text-gray-300 text-base leading-relaxed">
                  We are backend-first engineers.
                  <span className="block text-devnsecure-teal font-semibold mt-2">
                    Infrastructure before interfaces.
                  </span>
                </p>
              </div>

              <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {[
                  'Backend-first expertise',
                  'Strong database fundamentals',
                  'Security-focused development',
                  'Clean, maintainable code',
                  'Transparent communication',
                  'Scalable & future-ready systems',
                ].map((strength, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-devnsecure-teal font-bold flex-shrink-0">✓</span>
                    <p className="text-gray-300 text-sm">{strength}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 5: GET STARTED */}
          <section
            id="getstarted"
            ref={(el) => {
              if (el) sectionRefs.current['getstarted'] = el;
            }}
            className="py-24 md:py-32 px-6 md:px-12 border-t border-devnsecure-charcoal/50"
          >
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-devnsecure-white mb-6 animate-fade-in-up">
                Ready to Build Something Unbreakable?
              </h2>
              <p className="text-gray-400 text-base md:text-lg mb-12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Let's discuss your backend architecture, security needs, and scalability requirements.
              </p>

              <button
                className="px-8 py-3 border-2 border-devnsecure-teal text-devnsecure-teal font-semibold text-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-devnsecure-teal hover:text-devnsecure-black hover:shadow-lg hover:shadow-devnsecure-teal/30 animate-fade-in-up"
                style={{ animationDelay: '0.2s' }}
                onClick={() => {
                  document.dispatchEvent(new CustomEvent('open-consultation'));
                }}
              >
                → Request a Free Consultation
              </button>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
