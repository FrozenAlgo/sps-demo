"use client";
import React, { useState } from "react";

const News = () => {
  const [newsInView, setNewsInView] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  
 const newsArr = [
  {
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop",
    alt: "News 1",
    heading: 'Hash Malik at a cloud partner panel discussion for "Succeeding with IBM"',
    para: "Avnet Partner Summit. \"Succeeding with IBM\"",
    category: "Technology",
    date: "Dec 15, 2024"
  },
  {
    img: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=600&fit=crop",
    alt: "News 2", 
    heading: 'SPS makes a push into IoT through Mars rover demo',
    para: "IoT Summit - SPS Participation",
    category: "Innovation",
    date: "Dec 12, 2024"
  },
  {
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    alt: "News 3",
    heading: 'How To Secure & Monitor Your AI Models',
    para: "Mr. Eugene Willard, a 35+ year industry veteran, share his expert opinion on AI-based technologies",
    category: "Business",
    date: "Dec 10, 2024"
  },
  {
    img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop",
    alt: "News 4",
    heading: 'How To Secure & Monitor Your AI Models',
    para: "Mr. Eugene Willard, a 35+ year industry veteran, share his expert opinion on AI-based technologies",
    category: "Enterprise",
    date: "Dec 8, 2024"
  },
];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-400/20 to-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 px-6 sm:px-8 lg:px-16 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-sm font-semibold text-blue-700 mb-6">
            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
            Latest Updates
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-800  to-black bg-clip-text text-transparent mb-4">
            News & Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Stay informed with the latest developments and expert insights from our digital platforms
          </p>
        </div>

        {/* Featured News Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-4"></span>
            Featured Story
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Featured Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src={newsArr[newsInView].img} 
                  alt={newsArr[newsInView].alt}
                  className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center mb-3">
                    <span className="px-3 py-1 bg-blue-900 text-white text-sm font-semibold rounded-full">
                      {newsArr[newsInView].category}
                    </span>
                    <span className="ml-3 text-white/80 text-sm">
                      {newsArr[newsInView].date}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Content */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900 leading-tight">
                {newsArr[newsInView].heading}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {newsArr[newsInView].para}
              </p>
              <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-black text-white font-semibold rounded-lg hover:from-blue-700 hover:to-black  transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Read More
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Latest News Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
            <span className="w-1 h-8 bg-gradient-to-b from-purple-500 to-pink-500 rounded-full mr-4"></span>
            Latest News
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsArr.map((news, idx) => (
              <div
                key={idx}
                className={`group cursor-pointer relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  newsInView === idx ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
                }`}
                onClick={() => setNewsInView(idx)}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative">
                  <div className="overflow-hidden">
                    <img 
                      src={news.img} 
                      alt={news.alt} 
                      className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  
                  <div className="p-5 bg-white relative">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs font-semibold rounded-full">
                        {news.category}
                      </span>
                      <span className="text-gray-500 text-xs">{news.date}</span>
                    </div>
                    
                    <p className="font-bold text-gray-900 text-sm mb-2 line-clamp-2">
                      {news.heading}
                    </p>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      {news.para}
                    </p>

                    {newsInView === idx && (
                      <div className="absolute top-0 right-0 w-6 h-6 bg-blue-500 transform rotate-45 -mt-3 -mr-3"></div>
                    )}
                  </div>
                </div>

                {hoveredCard === idx && (
                  <div className="absolute inset-0 border-2 border-blue-400 rounded-xl animate-pulse"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* More Stories Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center ">
            <span className="w-1 h-8 bg-gradient-to-b from-pink-500 to-red-500 rounded-full mr-4"></span>
            More Stories
          </h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 ">
            {[...newsArr, ...newsArr.slice(0, 2)].map((news, idx) => (
              <div 
                key={`more-${idx}`}
                className="group cursor-pointer relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 "
                onClick={() => setNewsInView(idx % newsArr.length)}
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={news.img} 
                    alt={news.alt} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 bg-white">
                  <p className="text-xs h-12  font-semibold text-gray-900 ">
                    {news.para}
                  </p>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <span className="text-white text-xs font-semibold">View Details</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default News;