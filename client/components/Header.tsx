import { useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const isServicesPage = location.pathname === '/services';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-devnsecure-black/95 backdrop-blur-sm border-b border-[#26262C]">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3">
          <img
            src="https://cdn.builder.io/api/v1/image/assets%2Fb6569d10404c41f582203f1ee1d47455%2Fed98e80d32fd4a999a27e65f87e26b67?format=webp&width=800"
            alt="DevNSecure"
            className="w-8 h-8 md:w-10 md:h-10"
          />
          <span className="text-lg md:text-xl font-bold tracking-wide hidden sm:inline">
            DevNSecure
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="/" className={`btn-text ${!isServicesPage ? 'text-devnsecure-teal' : ''}`}>
            Home
          </a>
          <a href="/#security" className={`btn-text ${isServicesPage ? '' : ''}`}>
            Security
          </a>
          <a href="/#process" className={`btn-text ${isServicesPage ? '' : ''}`}>
            Process
          </a>
          <a
            href="/services"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-text ${isServicesPage ? 'text-devnsecure-teal' : ''}`}
          >
            Services
          </a>
        </div>

        {/* CTA Button */}
        <button
          className="btn-teal"
          onClick={() => {
            document.dispatchEvent(new CustomEvent('open-consultation'));
          }}
        >
          Start Build
        </button>
      </nav>
    </header>
  );
}
