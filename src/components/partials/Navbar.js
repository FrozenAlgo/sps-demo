"use client";
import React, { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isComplianceDropdownOpen, setIsComplianceDropdownOpen] = useState(false);
  const [isPricingDropdownOpen, setIsPricingDropdownOpen] = useState(false);
  const [isAboutUsDropdownOpen, setIsAboutUsDropdownOpen] = useState(false);


  const serviceOptions = [
    { name: "Business Impact", href: "/compliance/business-impact" },
    { name: "Information Security Policy", href: "/compliance/information-security-policy" },
    { name: "IT Security Audits", href: "/compliance/it-security-audits" },
    { name: "IT System and Data Sensitivity", href: "/compliance/it-system-data" },
    { name: "Risk Assessment", href: "/compliance/risk-assessment" },
    { name: "Roles and Responsibilities", href: "/compliance/roles-and-responsibilities" },
    { name: "Security Controls Catalog", href: "/compliance/security-controls-catalog" },
    { name: "Sensitive IT Inventory", href: "/compliance/sensitive-it-inventory" },
  ];

  const pricingOptions = [
    { name: "Basic Plan", href: "/pricing/basic-plan" },
    { name: "Standard Plan", href: "/pricing/standard-plan" },
    { name: "Premium Solutions", href: "/pricing/premium-plan" },
  ];

  const aboutUsOptions = [
    { name: "Contact Us", href: "/contact-us" },  ];

  return (
  <div className="w-full flex sticky top-0 z-50 justify-between items-center px-4 py-3 rubik bg-gradient-to-r from-blue-900 to-black">
      {/* Logo */}
      <div className="flex-shrink-0">
        <img
          src="/images/logo.webp"
          alt="logo"
          className="h-12 md:h-[51px] object-cover"
        />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden xl:flex items-center">
        <ul className="flex text-[16.5px] gap-6 lg:gap-8 text-white font-medium">
          <li>
            <a href="/" className="hover:text-blue-300 transition-colors">
              Home
            </a>
          </li>
          <li className="relative">
            <button
              onClick={() => setIsComplianceDropdownOpen(!isComplianceDropdownOpen)}
              onMouseEnter={() => setIsComplianceDropdownOpen(true)}
              onMouseLeave={() => setIsComplianceDropdownOpen(false)}
              className="hover:text-blue-300 transition-colors flex items-center"
            >
              Compliance{" "}
              <span
                className={`ml-1 transition-transform duration-300 inline-block ${
                  isComplianceDropdownOpen ? "rotate-360" : ""
                }`}
              >
                +
              </span>
            </button>
            {isComplianceDropdownOpen && (
              <div
                className="absolute top-full left-0 w-52 bg-white rounded-md shadow-lg py-2 z-50"
                onMouseEnter={() => setIsComplianceDropdownOpen(true)}
                onMouseLeave={() => setIsComplianceDropdownOpen(false)}
              >
                {serviceOptions.map((service, index) => (
                  <a
                    key={index}
                    href={service.href}
                    className="block px-3 py-1 text-blue-900 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {service.name}
                  </a>
                ))}
              </div>
            )}
          </li>
          <li className="relative">
            <button
              onClick={() => setIsPricingDropdownOpen(!isPricingDropdownOpen)}
              onMouseEnter={() => setIsPricingDropdownOpen(true)}
              onMouseLeave={() => setIsPricingDropdownOpen(false)}
              className="hover:text-blue-300 transition-colors flex items-center"
            >
              Pricing{" "}
              <span
                className={`ml-1 transition-transform duration-300 inline-block ${
                  isPricingDropdownOpen ? "rotate-360" : ""
                }`}
              >
                +
              </span>
            </button>
            {isPricingDropdownOpen && (
              <div
                className="absolute top-full left-0  w-48 bg-white rounded-md shadow-lg py-2 z-50"
                onMouseEnter={() => setIsPricingDropdownOpen(true)}
                onMouseLeave={() => setIsPricingDropdownOpen(false)}
              >
                {pricingOptions.map((pricing, index) => (
                  <a
                    key={index}
                    href={pricing.href}
                    className="block px-4 py-2 text-blue-900 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {pricing.name}
                  </a>
                ))}
              </div>
            )}
          </li>
          <li className="relative">
            <button
              onClick={() => setIsAboutUsDropdownOpen(!isAboutUsDropdownOpen)}
              onMouseEnter={() => setIsAboutUsDropdownOpen(true)}
              onMouseLeave={() => setIsAboutUsDropdownOpen(false)}
              className="hover:text-blue-300 transition-colors flex items-center"
            >
              About Us{" "}
              <span
                className={`ml-1 transition-transform duration-300 inline-block ${
                  isAboutUsDropdownOpen ? "rotate-360" : ""
                }`}
              >
                +
              </span>
            </button>
            {isAboutUsDropdownOpen && (
              <div
                className="absolute top-full left-0 w-48 bg-white rounded-md shadow-lg py-2 z-50"
                onMouseEnter={() => setIsAboutUsDropdownOpen(true)}
                onMouseLeave={() => setIsAboutUsDropdownOpen(false)}
              >
                {aboutUsOptions.map((about, index) => (
                  <a
                    key={index}
                    href={about.href}
                    className="block px-4 py-2 text-blue-900 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {about.name}
                  </a>
                ))}
              </div>
            )}
          </li>
        </ul>
      </div>

      {/* Desktop Login Button */}
      <div className="hidden xl:block">

        <a href="https://nepra.spsnet.com/csm/" className="bg-transparent text-white text-sm rounded-md border-white px-4 py-3 border-[1px] hover:bg-white hover:text-[#002147] transition-colors">
          Login to CMS
        </a>
      </div>

      {/* Mobile Menu Button */}
      <div className="xl:hidden">
        <div
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-white p-2"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#002147] xl:hidden border-t border-gray-700">
          <div className="px-4 py-4 space-y-4">
            <ul className="space-y-3 text-white text-center font-medium">
              <li>
                <a
                  href="/"
                  className="block py-2 hover:text-blue-300 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <button
                  onClick={() =>
                    setIsComplianceDropdownOpen(!isComplianceDropdownOpen)
                  }
                  className="w-full flex items-center justify-center py-2 hover:text-blue-300 transition-colors"
                >
                  Compliance{" "}
                  <span
                    className={`ml-1 transition-transform duration-300 inline-block ${
                      isComplianceDropdownOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isComplianceDropdownOpen && (
                  <div className="mt-2 bg-blue-900 rounded-md py-2">
                    {serviceOptions.map((service, index) => (
                      <a
                        key={index}
                        href={service.href}
                        className="block px-4 py-2 text-white hover:text-blue-300 transition-colors"
                      >
                        {service.name}
                      </a>
                    ))}
                  </div>
                )}
              </li>
              <li>
                <button
                  onClick={() =>
                    setIsPricingDropdownOpen(!isPricingDropdownOpen)
                  }
                  className="w-full flex items-center justify-center py-2 hover:text-blue-300 transition-colors"
                >
                  Pricing{" "}
                  <span
                    className={`ml-1 transition-transform duration-300 inline-block ${
                      isPricingDropdownOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isPricingDropdownOpen && (
                  <div className="mt-2 bg-blue-900 rounded-md py-2">
                    {pricingOptions.map((pricing, index) => (
                      <a
                        key={index}
                        href={pricing.href}
                        className="block px-4 py-2 text-white hover:text-blue-300 transition-colors"
                      >
                        {pricing.name}
                      </a>
                    ))}
                  </div>
                )}
              </li>
              <li>
                <button
                  onClick={() =>
                    setIsAboutUsDropdownOpen(!isAboutUsDropdownOpen)
                  }
                  className="w-full flex items-center justify-center py-2 hover:text-blue-300 transition-colors"
                >
                  About Us{" "}
                  <span
                    className={`ml-1 transition-transform duration-300 inline-block ${
                      isAboutUsDropdownOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {isAboutUsDropdownOpen && (
                  <div className="mt-2 bg-blue-900 rounded-md py-2">
                    {aboutUsOptions.map((about, index) => (
                      <a
                        key={index}
                        href={about.href}
                        className="block px-4 py-2 text-white hover:text-blue-300 transition-colors"
                      >
                        {about.name}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            </ul>
            <div className="pt-4 border-t border-gray-700 justify-items-center">
              <button className="w-full md:w-[50%] md:ml-[25%]  bg-transparent text-white text-sm rounded-md border-white px-4 py-2 border-[1px] hover:bg-white hover:text-[#002147] transition-colors">
                Login to CMS
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
