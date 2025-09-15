import React from "react";

const Footer = () => {
  return (
    <footer className="pt-16 pb-4 relative  ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Compliance Section */}
          <div className="flex flex-col items-center text-center md:text-start md:items-start  w-full">
            <h3 className="text-gray-900 text-xl md:text-2xl font-bold mb-6">
              Compliance
            </h3>
            <div className="space-y-3">
              {[
                {
                  href: "/compliance/business-impact",
                  text: "Business Impact",
                },
                {
                  href: "/compliance/information-security-policy",
                  text: "Information Security Policy",
                },
                {
                  href: "/compliance/it-security-audits",
                  text: "IT Security Audits",
                },
                {
                  href: "/compliance/it-system-data",
                  text: "IT System and Data Sensitivity",
                },
                {
                  href: "/compliance/risk-assessment",
                  text: "Risk Assessment",
                },
                {
                  href: "/compliance/roles-and-responsibilities",
                  text: "Roles and Responsibilities",
                },
                {
                  href: "/compliance/security-controls-catalog",
                  text: "Security Controls Catalog",
                },
                {
                  href: "/compliance/sensitive-it-inventory",
                  text: "Sensitive IT Inventory",
                },
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-600 hover:text-blue-600 text-sm md:text-[16px] transition-colors duration-200"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>

          {/* More Section */}
          <div className="flex flex-col items-center text-center md:text-start md:items-start  w-full">
            <h3 className="text-gray-900 text-xl md:text-2xl font-bold mb-6">
              More
            </h3>
            <div className="space-y-3">
              {[
                { href: "/our-story", text: "Our Story" },
                { href: "/events", text: "Events" },
                { href: "/careers", text: "Careers" },
                { href: "/privacy-policy", text: "Privacy Policy" },
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-600 hover:text-blue-600 text-sm  md:text-[16px] transition-colors duration-200"
                >
                  {link.text}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="flex flex-col items-center text-center md:text-start md:items-start  w-full">
            <h3 className="text-gray-900 text-xl md:text-2xl font-bold mb-6">
              Contact Details
            </h3>
            <div className="space-y-4 mb-6">
              <div className="text-gray-600 text-sm md:text-[16px]">
                <div className="font-bold mb-1">Address</div>
                2400 Research Blvd, Suite 115
                <br />
                Rockville, MD 20850 USA
              </div>

              <div className="text-gray-600 text-sm md:text-[16px]">
                <div className="font-bold mb-1">Phone</div>
                <a
                  href="tel:301-337-2290"
                  className="hover:text-blue-600 transition-colors"
                >
                  301-337-2290
                </a>
              </div>

              <div className="text-gray-600 text-sm md:text-[16px]">
                <div className="font-bold mb-1">Email</div>
                <a
                  href="mailto:support@spsnet.com"
                  className="hover:text-blue-600 transition-colors"
                >
                  support@spsnet.com
                </a>
              </div>

              <div className="text-gray-600 text-sm md:text-[16px]">
                <div className="font-bold mb-1">Internship Queries</div>
                <a
                  href="mailto:internship@spsnet.com"
                  className="hover:text-blue-600 transition-colors"
                >
                  internship@spsnet.com
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="w-5 h-5 bg-blue-400 [mask-image:url('/images/twitter.webp')] [mask-repeat:no-repeat] [mask-position:center] [mask-size:contain]"></div>
              </a>
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <div className="w-5 h-5 bg-blue-600 [mask-image:url('/images/facebook.webp')] [mask-repeat:no-repeat] [mask-position:center] [mask-size:contain]"></div>
              </a>
            </div>
          </div>
        </div>

        {/* Brand Section with Gradient */}
        <div className="relative mb-8">
          <div className="bg-gradient-to-r from-blue-900 to-black rounded-xl px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Logo and Description */}
              <div className="flex flex-col md:flex-row items-center gap-6">
                <img
                  src="/images/logo.webp"
                  alt="SPS Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>

              {/* Navigation Links */}
              <div className="flex gap-8">
                {["ABOUT", "FAQ", "CONTACT"].map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-white hover:text-blue-200 font-medium text-sm transition-colors duration-200 tracking-wide"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center ">
          <p className="text-gray-500 text-sm">
            © 2024 Software Productivity Strategists, Inc. All rights reserved.
          </p>
        </div>
      </div>

      {/* Decorative Wave */}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-40 pointer-events-none h-32 md:h-40 lg:h-48"
        viewBox="0 0 1200 200"
        preserveAspectRatio="none"
      >
        <path
          d="M0,100 C300,40 600,40 900,100 C1000,130 1100,130 1200,100 V200 H0 Z"
          fill="url(#waveGradient)"
        />
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.4" />
            <stop offset="25%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
    </footer>
  );
};

export default Footer;
