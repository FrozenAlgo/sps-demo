import React from "react";
import {
  FaHandshake,
  FaUsers,
  FaBriefcase,
  FaStar,
  FaAward,
} from "react-icons/fa";
import { GiAchievement, GiCrystalGrowth } from "react-icons/gi";

const Customer = () => {
  const images = [
    { img: "/images/customers/maryland.jpg", alt: "Maryland" },
    { img: "/images/customers/mychart.webp", alt: "MyChart" },
    { img: "/images/customers/cibc.webp", alt: "CIBC" },
    { img: "/images/customers/myeyedr.webp", alt: "MyEyeDr" },
    { img: "/images/customers/metacoastal.webp", alt: "MetaCoastal" },
    { img: "/images/customers/anneaurendal.webp", alt: "Anne Arundel" },
    { img: "/images/customers/alliedbank.webp", alt: "Allied Bank" },
    { img: "/images/customers/askaribank.webp", alt: "Askari Bank" },
    { img: "/images/customers/creyield.jpg", alt: "CRE Yield" },
    { img: "/images/customers/bakg.jpg", alt: "BAKG" },
    { img: "/images/customers/brytemap.webp", alt: "BryteMap" },
    {
      img: "/images/customers/comptrollerMaryland.webp",
      alt: "Comptroller Maryland",
    },
    {
      img: "/images/customers/rockvilemaryland.webp",
      alt: "Rockville Maryland",
    },
    { img: "/images/customers/humanservices.webp", alt: "Human Services" },
    { img: "/images/customers/doit.webp", alt: "DoIT" },
    {
      img: "/images/customers/departmentofjustice.webp",
      alt: "Department of Justice",
    },
    { img: "/images/customers/marylandsafety.jpg", alt: "Maryland Safety" },
    { img: "/images/customers/flouracity.webp", alt: "Floura City" },
    {
      img: "/images/customers/firstmidwestbank.webp",
      alt: "First Midwest Bank",
    },
    {
      img: "/images/customers/postgraduatemedical.jpg",
      alt: "Postgraduate Medical",
    },
    { img: "/images/customers/gatekeeper.webp", alt: "Gatekeeper" },
    { img: "/images/customers/hamdard.webp", alt: "Hamdard" },
    { img: "/images/customers/highmark.webp", alt: "Highmark" },
    { img: "/images/customers/kelectric.webp", alt: "K-Electric" },
    { img: "/images/customers/kuwaitenergy.webp", alt: "Kuwait Energy" },
    { img: "/images/customers/lasership.webp", alt: "LaserShip" },
    { img: "/images/customers/sbe.webp", alt: "SBE" },
    { img: "/images/customers/dgs.webp", alt: "DGS" },
    { img: "/images/customers/mdh.webp", alt: "MDH" },
    { img: "/images/customers/juvaline.webp", alt: "Juvaline" },
    { img: "/images/customers/mdot.webp", alt: "MDOT" },
    { img: "/images/customers/mdta.webp", alt: "MDTA" },
    { img: "/images/customers/sha.webp", alt: "SHA" },
    { img: "/images/customers/srps.png", alt: "SRPS" },
    { img: "/images/customers/ndc.webp", alt: "NDC" },
    { img: "/images/customers/marylandattoreny.jpg", alt: "Maryland Attorney" },
    { img: "/images/customers/physicianloan.png", alt: "Physician Loan" },
    {
      img: "/images/customers/countyofsportsalvania.webp",
      alt: "County of Spotsylvania",
    },
    { img: "/images/customers/sealofstate.webp", alt: "Seal of State" },
    { img: "/images/customers/transunion.jpg", alt: "TransUnion" },
    { img: "/images/customers/totalvision.jpg", alt: "Total Vision" },
    { img: "/images/customers/aplundh.png", alt: "Asplundh" },
    { img: "/images/customers/vcu.png", alt: "VCU" },
    { img: "/images/customers/avnet.webp", alt: "Avnet" },
    { img: "/images/customers/keysight.webp", alt: "Keysight" },
    { img: "/images/customers/loudoun.webp", alt: "Loudoun" },
    { img: "/images/customers/unlv.webp", alt: "UNLV" },
    { img: "/images/customers/acps.webp", alt: "ACPS" },
    { img: "/images/customers/ibm.webp", alt: "IBM" },
    { img: "/images/customers/altria.webp", alt: "Altria" },
    { img: "/images/customers/mandel.webp", alt: "Mandel" },
    { img: "/images/customers/telenor.webp", alt: "Telenor" },
    { img: "/images/customers/ufone.webp", alt: "Ufone" },
    {
      img: "/images/customers/presentationcompany.webp",
      alt: "Presentation Company",
    },
  ];
  const floatingIcons = [
    {
      Icon: FaHandshake,
      style: { top: "10%", left: "50%" },
      className: "text-blue-400 w-20 h-20 opacity-15 animate-bounce-slow",
    },
    {
      Icon: FaBriefcase,
      style: { top: "60%", left: "1%" },
      className:
        "text-yellow-400 w-12 h-12 md:w-24 md:h-24 opacity-15 invisible md:visible animate-spin-slow",
    },
    // {
    //   Icon: GiAchievement,
    //   style: { top: "65%", left: "60%" },
    //   className: "text-pink-400 w-20 h-20 opacity-10 animate-bounce-slow",
    // },
    {
      Icon: FaStar,
      style: { top: "35%", left: "40%" },
      className: "text-purple-400 w-12 h-12 opacity-10 animate-pulse",
    },
    // {
    //   Icon: FaAward,
    //   style: { top: "80%", left: "20%" },
    //   className: "text-indigo-400 w-16 h-16 opacity-10 animate-spin-slow",
    // },
    {
      Icon: GiCrystalGrowth,
      style: { top: "90%", right: "3%" },
      className: "text-cyan-400 w-20 h-20 opacity-15 animate-bounce-slow",
    },
  ];
  return (
    <div className="w-full py-20  relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Left & Right Decorative Graphics */}
      <div className="absolute top-0 left-0 w-64 h-full">
        <div className="w-12 h-12 md:w-48 md:h-48 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full -translate-x-1/3 -translate-y-1/4 animate-pulse"></div>
      </div>

      <div className="absolute top-0 -right-28 md:right-0  w-64 h-full">
        <div className="w-12 h-12 md:w-56 md:h-56 bg-gradient-to-tl from-green-200/30 to-teal-200/30 rounded-full translate-x-1/4 -translate-y-1/6 animate-bounce-slow"></div>
      </div>

      <div className="absolute top-[50%] right-[0%] -mr-18 w-64 h-full">
        <div className="w-12 h-12 md:w-56 md:h-56 bg-gradient-to-tl from-blue-200/20 to-emerald-200/20 rounded-2xl rotate-[56deg] translate-x-1/4 -translate-y-1/6 animate-bounce-slow"></div>
      </div>

      <div className="absolute top-[30%] left-[0%] -ml-38 w-64 h-full">
        <div className="w-12 h-12 md:w-56 md:h-56 bg-gradient-to-tl from-green-200/20 to-teal-200/20 rounded-2xl rotate-45 translate-x-1/4 -translate-y-1/6 animate-bounce-slow animate-spin-slow"></div>
      </div>

      <div className="absolute top-[50%] left-[50%] -ml-38 w-64 h-full">
        <div className="w-12 h-12 md:w-56 md:h-56 border-[20px] border-yellow-200/30 rounded-full rotate-45 translate-x-1/4 -translate-y-1/6 animate-bounce-slow"></div>
      </div>

      <div className="absolute top-[90%] left-[50%] w-64 h-full invisible md:visible">
        <div className="w-12 h-12 md:w-56 md:h-56 border-[20px] border-yellow-200/30 rounded-full rotate-45 translate-x-1/4 translate-y-1/6 animate-bounce-slow "></div>
      </div>
      <div className="absolute top-[90%] left-[0%] -ml-38 w-64 h-full">
        <div className="w-12 h-12 md:w-56 md:h-56 bg-gradient-to-tl from-green-200/20 to-teal-200/20 rounded-2xl rotate-45 translate-x-1/4 -translate-y-1/6 animate-spin-slow"></div>
      </div>
      {/* Floating Decorative Icons */}
      {floatingIcons.map((item, idx) => (
        <item.Icon
          key={idx}
          className={`${item.className} absolute`}
          style={item.style}
          aria-hidden="true"
        />
      ))}
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative">
              <span className="text-sm font-medium tracking-wider text-gray-500 uppercase bg-white px-8 py-2 rounded-full border border-gray-200 shadow">
                Our Clients
              </span>
              {/* Decorative lines */}
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-full animate-pulse">
                <div className="w-30 h-1 bg-gradient-to-r from-transparent to-blue-300"></div>
              </div>
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-full animate-pulse">
                <div className="w-30 h-1 bg-gradient-to-l from-transparent to-blue-300"></div>
              </div>
            </div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            OUR CLIENTS
          </h2>
        </div>

        {/* Client Logos Triangle Layout */}
        <div className="flex flex-col items-center space-y-4 md:space-y-6">
          {/* Row 1: 9 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(0, 9).map((image, idx) => (
              <div
                key={idx}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>

                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 2: 8 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(9, 17).map((image, idx) => (
              <div
                key={idx + 9}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 3: 7 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(17, 24).map((image, idx) => (
              <div
                key={idx + 17}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 4: 6 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(24, 30).map((image, idx) => (
              <div
                key={idx + 24}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 5: 5 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(30, 35).map((image, idx) => (
              <div
                key={idx + 30}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 6: 4 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(35, 39).map((image, idx) => (
              <div
                key={idx + 35}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 7: 3 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(39, 42).map((image, idx) => (
              <div
                key={idx + 39}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 8: 2 logos */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {images.slice(42, 44).map((image, idx) => (
              <div
                key={idx + 42}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Row 9: 1 logo */}
          <div className="flex justify-center gap-4 md:gap-6">
            {images.slice(44, 45).map((image, idx) => (
              <div
                key={idx + 44}
                className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                <img
                  src={image.img}
                  alt={image.alt}
                  className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          {/* Remaining logos in smaller rows to complete the triangle */}
          {images.length > 45 && (
            <>
              {/* Additional rows for remaining logos */}
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-8">
                {images.slice(45).map((image, idx) => (
                  <div
                    key={idx + 45}
                    className="group relative w-12 h-12 md:w-16 md:h-16 lg:w-26 lg:h-26 flex items-center justify-center p-2 md:p-2 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                  >
                    <span className="absolute inset-0 rounded-lg border-2 border-emerald-200/60 scale-0 group-hover:scale-100 transition-transform duration-600 pointer-events-none"></span>
                    <img
                      src={image.img}
                      alt={image.alt}
                      className="max-w-full max-h-full object-contain filter grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16">
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Our mission is to deliver compelling narratives, remarkable
            experiences, and outstanding results for our clients.
          </p>
        </div>
      </div>
    </div>

    // <div className='absolute inset-0 pointer-events-none'>

    //     {/* Large Gradient Circles */}
    //     <div className='absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-br from-blue-200/40 to-purple-300/40 rounded-full blur-3xl animate-pulse'></div>
    //     <div className='absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-cyan-200/40 to-teal-300/40 rounded-full blur-2xl'></div>
    //     <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-200/30 to-rose-300/30 rounded-full blur-xl'></div>

    //     {/* Geometric Shapes */}
    //     <div className='absolute top-20 left-1/4 w-24 h-24 bg-gradient-to-br from-violet-200/50 to-purple-300/50 rounded-xl rotate-45 animate-bounce'></div>
    //     <div className='absolute bottom-32 right-1/4 w-32 h-32 bg-gradient-to-bl from-emerald-200/50 to-green-300/50 rounded-2xl rotate-12'></div>
    //     <div className='absolute top-1/3 right-20 w-16 h-16 bg-gradient-to-tr from-orange-200/50 to-amber-300/50 rounded-full'></div>

    //     {/* Floating Elements */}
    //     <div className='absolute top-1/4 left-10 w-6 h-6 bg-blue-400/60 rounded-full animate-ping'></div>
    //     <div className='absolute top-3/4 left-1/3 w-4 h-4 bg-purple-400/60 rounded-full animate-pulse'></div>
    //     <div className='absolute top-1/2 right-10 w-8 h-8 bg-green-400/60 rounded-full animate-bounce'></div>

    //     {/* Complex SVG Vectors */}
    //     <svg className='absolute top-16 left-1/2 w-40 h-40 opacity-20 animate-spin' style={{animationDuration: '20s'}} viewBox="0 0 200 200">
    //         <defs>
    //             <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
    //                 <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
    //                 <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.4" />
    //                 <stop offset="100%" stopColor="#EC4899" stopOpacity="0.6" />
    //             </linearGradient>
    //         </defs>
    //         <path d="M100,20 L180,100 L100,180 L20,100 Z" fill="url(#gradient1)" />
    //         <circle cx="100" cy="100" r="60" fill="none" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="10,5" />
    //     </svg>

    //     <svg className='absolute bottom-20 right-1/3 w-32 h-32 opacity-15' viewBox="0 0 100 100">
    //         <defs>
    //             <radialGradient id="gradient2" cx="50%" cy="50%" r="50%">
    //                 <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
    //                 <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.2" />
    //             </radialGradient>
    //         </defs>
    //         <polygon points="50,10 90,90 10,90" fill="url(#gradient2)" />
    //         <circle cx="50" cy="50" r="25" fill="none" stroke="#10B981" strokeWidth="1" strokeOpacity="0.3" />
    //     </svg>

    //     {/* Wavy Lines */}
    //     <svg className='absolute top-1/3 left-0 w-full h-32 opacity-10' viewBox="0 0 1200 120">
    //         <path d="M0,60 Q300,20 600,60 T1200,60 V120 H0 Z" fill="url(#waveGradient)" />
    //         <defs>
    //             <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
    //                 <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
    //                 <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.2" />
    //                 <stop offset="100%" stopColor="#EC4899" stopOpacity="0.3" />
    //             </linearGradient>
    //         </defs>
    //     </svg>

    //     <svg className='absolute bottom-1/3 right-0 w-full h-32 opacity-10 rotate-180' viewBox="0 0 1200 120">
    //         <path d="M0,60 Q300,100 600,60 T1200,60 V0 H0 Z" fill="url(#waveGradient2)" />
    //         <defs>
    //             <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
    //                 <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
    //                 <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.2" />
    //                 <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.3" />
    //             </linearGradient>
    //         </defs>
    //     </svg>

    //     {/* Grid Pattern */}
    //     <svg className='absolute inset-0 w-full h-full opacity-5' viewBox="0 0 100 100">
    //         <defs>
    //             <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
    //                 <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#3B82F6" strokeWidth="0.5"/>
    //             </pattern>
    //         </defs>
    //         <rect width="100%" height="100%" fill="url(#grid)" />
    //     </svg>

    //     {/* Dot Pattern */}
    //     <svg className='absolute top-0 right-0 w-64 h-64 opacity-10' viewBox="0 0 100 100">
    //         <defs>
    //             <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
    //                 <circle cx="5" cy="5" r="1" fill="#8B5CF6" />
    //             </pattern>
    //         </defs>
    //         <rect width="100%" height="100%" fill="url(#dots)" />
    //     </svg>

    //     {/* Organic Blob Shapes */}
    //     <svg className='absolute top-1/4 right-1/4 w-48 h-48 opacity-15' viewBox="0 0 200 200">
    //         <defs>
    //             <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
    //                 <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.6" />
    //                 <stop offset="100%" stopColor="#EF4444" stopOpacity="0.3" />
    //             </linearGradient>
    //         </defs>
    //         <path d="M100,20 C140,30 180,70 170,110 C160,150 120,180 80,170 C40,160 10,120 20,80 C30,40 60,10 100,20 Z" fill="url(#blobGradient)" />
    //     </svg>

    //     {/* Connecting Lines */}
    //     <svg className='absolute inset-0 w-full h-full opacity-5' viewBox="0 0 1200 800">
    //         <line x1="100" y1="100" x2="300" y2="200" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="5,5" />
    //         <line x1="400" y1="150" x2="600" y2="300" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="3,7" />
    //         <line x1="700" y1="100" x2="900" y2="250" stroke="url(#lineGradient)" strokeWidth="1" strokeDasharray="8,4" />
    //         <defs>
    //             <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
    //                 <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.6" />
    //                 <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
    //             </linearGradient>
    //         </defs>
    //     </svg>
    // </div>
  );
};

export default Customer;
