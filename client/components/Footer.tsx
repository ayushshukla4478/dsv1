export default function Footer() {
  return (
    <footer className="bg-devnsecure-black border-t border-[#26262C] py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fb6569d10404c41f582203f1ee1d47455%2Fed98e80d32fd4a999a27e65f87e26b67?format=webp&width=800"
              alt="DevNSecure"
              className="w-10 h-10"
            />
            <div>
              <p className="text-devnsecure-white font-bold text-lg">DevNSecure</p>
              <p className="text-gray-500 text-xs">Elite Engineering Boutique</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} DevNSecure. All rights reserved.
            </p>
            <p className="text-gray-600 text-xs mt-2">
              Building secure backends for systems that cannot fail.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
