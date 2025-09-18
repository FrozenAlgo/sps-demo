"use client";
import React, { useState } from "react";
import {
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer3 = () => {
  return (
    <>
      <div className="relative  overflow-hidden  bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div
          className="absolute inset-0 z-0 mx-10 rounded-3xl
            bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.5)_0%,rgba(2,7,31,1)_28%)] "
        />

        <div className="relative z-10 flex flex-col items-center justify-center py-14 text-center text-white">
          <h2 className="text-2xl font-semibold">
            Unlock Your Digital Potential with SPS
          </h2>
          <p className="mt-2 text-gray-300 max-w-2xl">
            At SPS, we specialize in delivering AI, Cloud, Automation &
            Cybersecurity solutions that empower enterprises. Whether you're
            transforming operations, enhancing security, or accelerating
            innovation — SPS is your trusted partner.
          </p>
          <button className="mt-6 px-6 py-2 rounded-full bg-white hover:bg-white/90 hover:border-1 hover:scale-105 text-black font-medium duration-300">
            Request a Consultation
          </button>
        </div>
      </div>

      <footer className="bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 relative   ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Content */}
          <div className="pt-16 pb-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
              {/* Brand Section */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <img
                    src="/images/logo.png"
                    alt="SPS Logo"
                    className="h-10 w-auto object-contain mb-4"
                  />
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    Delivering innovative software solutions and strategic
                    digital partnerships for enterprise success.
                  </p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Enterprise Ready
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      Global Support
                    </div>
                  </div>
                </div>
              </div>

              {/* Links Grid */}
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Services */}
                  <div>
                    <h4 className="text-gray-900 font-semibold text-sm uppercase tracking-wide mb-4">
                      Business Groups
                    </h4>
                    <div className="space-y-3">
                      {[
                        "Artificial Intelligence",
                        "Cloud Solutions",
                        "Cybersecurity",
                        "Events & Learning",
                        "Spinnlabs",
                      ].map((service, idx) => (
                        <a
                          key={idx}
                          href="#"
                          className="block text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                        >
                          {service}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Compliance */}
                  <div>
                    <h4 className="text-gray-900 font-semibold text-sm uppercase tracking-wide mb-4">
                      Compliance
                    </h4>
                    <div className="space-y-3">
                      {[
                        {
                          href: "/compliance/business-impact",
                          text: "Business Impact",
                        },
                        {
                          href: "/compliance/information-security-policy",
                          text: "Security Policy",
                        },
                        {
                          href: "/compliance/risk-assessment",
                          text: "Risk Assessment",
                        },
                        {
                          href: "/compliance/it-security-audits",
                          text: "Security Audits",
                        },
                        {
                          href: "/compliance/security-controls-catalog",
                          text: "Security Controls",
                        },
                      ].map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          className="block text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                        >
                          {item.text}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Company */}
                  <div>
                    <h4 className="text-gray-900 font-semibold text-sm uppercase tracking-wide mb-4">
                      Company
                    </h4>
                    <div className="space-y-3">
                      {[
                        { href: "/our-story", text: "Our Story" },
                        { href: "/events", text: "Events" },
                        { href: "/careers", text: "Careers" },
                        { href: "/privacy-policy", text: "Privacy Policy" },
                      ].map((link, idx) => (
                        <a
                          key={idx}
                          href={link.href}
                          className="block text-gray-600 hover:text-gray-900 text-sm transition-colors duration-200"
                        >
                          {link.text}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="flex items-center space-x-3">
                  <FaMapMarkerAlt className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs font-medium text-gray-900">Address</p>
                    <p className="text-xs text-gray-600">
                      2400 Research Blvd, Suite 115, Rockville, MD 20850
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <FaPhone className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs font-medium text-gray-900">Phone</p>
                    <a
                      href="tel:301-337-2290"
                      className="text-xs text-gray-600 hover:text-blue-600"
                    >
                      301-337-2290
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs font-medium text-gray-900">Support</p>
                    <a
                      href="mailto:support@spsnet.com"
                      className="text-xs text-gray-600 hover:text-blue-600"
                    >
                      support@spsnet.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-xs font-medium text-gray-900">
                      Internships
                    </p>
                    <a
                      href="mailto:internship@spsnet.com"
                      className="text-xs text-gray-600 hover:text-blue-600"
                    >
                      internship@spsnet.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-200 py-5">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm">
                © 2024 Software Productivity Strategists, Inc. All rights
                reserved.
              </p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                {[
                  {
                    icon: FaTwitter,
                    href: "https://twitter.com/",
                    color: "hover:bg-blue-500",
                  },
                  {
                    icon: FaFacebook,
                    href: "https://facebook.com/",
                    color: "hover:bg-blue-600",
                  },
                  { icon: FaLinkedin, href: "#", color: "hover:bg-blue-900" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-8 h-8 bg-gray-200 ${social.color} text-gray-600 hover:text-white rounded flex items-center justify-center transition-all duration-200`}
                  >
                    <social.icon className="w-4 h-4" />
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
export default Footer3;
