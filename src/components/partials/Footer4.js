"use client";
import React, { useState } from "react";
import { FaTwitter, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer4 = () => {
  return (
    <>
      <footer className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Border */}
          <div className="h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>

          {/* Main Content */}
          <div className="py-16">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
              {/* Company Section */}
              <div className="lg:col-span-2">
                <div className="mb-8">
                  <img
                    src="/images/logo.webp"
                    alt="SPS Logo"
                    className="h-12 w-auto object-contain mb-6"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Software Productivity Strategists
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                    We deliver enterprise-grade software solutions that
                    transform businesses through strategic technology
                    partnerships and innovative digital platforms.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Contact Information
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>2400 Research Blvd, Suite 115</p>
                      <p>Rockville, MD 20850 USA</p>
                      <p>
                        <a
                          href="tel:301-337-2290"
                          className="hover:text-blue-600 transition-colors"
                        >
                          Phone: 301-337-2290
                        </a>
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Email Contacts
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        <a
                          href="mailto:support@spsnet.com"
                          className="hover:text-blue-600 transition-colors"
                        >
                          support@spsnet.com
                        </a>
                      </p>
                      <p>
                        <a
                          href="mailto:internship@spsnet.com"
                          className="hover:text-blue-600 transition-colors"
                        >
                          internship@spsnet.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Links */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                  Compliance & Security
                </h4>
                <div className="space-y-3">
                  {[
                    {
                      href: "/compliance/ai",
                      text: "Artificial Intelligence",
                    },
                    {
                      href: "/compliance/cloud-solutions",
                      text: "Cloud Solutions",
                    },
                    {
                      href: "/compliance/cybersecurity",
                      text: "Cybersecurity",
                    },
                    {
                      href: "/compliance/events",
                      text: "Events & Learning",
                    },
                    {
                      href: "/compliance/spinnlabs",
                      text: "Spinnlabs",
                    },
                  ].map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="block text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200"
                    >
                      {link.text}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                  Company
                </h4>
                <div className="space-y-3 mb-8">
                  {[
                    { href: "/our-story", text: "Our Story" },
                    { href: "/events", text: "Events" },
                    { href: "/careers", text: "Careers" },
                    { href: "/privacy-policy", text: "Privacy Policy" },
                  ].map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      className="block text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200"
                    >
                      {link.text}
                    </a>
                  ))}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-4">
                    Connect
                  </h4>
                  <div className="flex space-x-3">
                    {[
                      {
                        icon: FaTwitter,
                        href: "https://twitter.com/",
                        label: "Twitter",
                        color: "hover:bg-blue-500",
                      },
                      {
                        icon: FaFacebook,
                        href: "https://facebook.com/",
                        label: "Facebook",
                        color: "hover:bg-blue-600",
                      },
                      {
                        icon: FaLinkedin,
                        href: "#",
                        label: "LinkedIn",
                        color: "hover:bg-blue-900",
                      },
                    ].map((social, idx) => (
                      <a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className={`w-9 h-9 bg-gray-100  text-gray-600 ${social.color} hover:text-white rounded-lg flex items-center justify-center transition-all duration-200`}
                      >
                        <social.icon className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-gray-200">
            <div className="py-6 flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm">
                © 2024 Software Productivity Strategists, Inc. All rights
                reserved.
              </p>
              <div className="flex items-center space-x-8 mt-4 md:mt-0">
                {["ABOUT", "FAQ", "CONTACT"].map((link, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-gray-500 hover:text-gray-900 font-medium text-sm transition-colors duration-200 tracking-wide"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer4;
