'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronRight, Sparkles } from 'lucide-react'

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToProducts = (e: React.MouseEvent) => {
    e.preventDefault()
    const productsSection = document.getElementById('products')
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Image with adjusted height for mobile */}
      <div className="absolute inset-0">
        <Image
          src="/hero-spices.jpg"
          alt="Exotic Spices"
          fill
          className="object-cover scale-105 animate-ken-burns sm:object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      {/* Floating Particles - reduced on mobile */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Desktop particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 sm:w-3 sm:h-3 rounded-full opacity-40 animate-float hidden sm:block"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${
                ['#c9653d', '#f59e0b', '#e8a65e', '#b75d3a'][i % 4]
              }, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${15 + i * 2}s`,
              filter: 'blur(1px)',
            }}
          />
        ))}
        {/* Mobile particles */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`mobile-${i}`}
            className="absolute w-2 h-2 rounded-full opacity-30 animate-float sm:hidden"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${
                ['#c9653d', '#f59e0b', '#e8a65e'][i % 3]
              }, transparent)`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${10 + i * 2}s`,
              filter: 'blur(1px)',
            }}
          />
        ))}
      </div>

      {/* Decorative SVG - hidden on very small screens */}
      <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 opacity-20 pointer-events-none hidden xs:block">
        <svg viewBox="0 0 200 200" className="w-full h-full text-amber-500">
          <path
            fill="currentColor"
            d="M100 20c-30 0-50 20-50 50 0 30 20 50 50 50s50-20 50-50c0-30-20-50-50-50zm0 80c-20 0-30-15-30-30s10-30 30-30 30 15 30 30-10 30-30 30z"
          />
          <circle cx="70" cy="70" r="10" fill="currentColor" opacity="0.6" />
          <circle cx="130" cy="70" r="10" fill="currentColor" opacity="0.6" />
        </svg>
      </div>

      {/* Main Content */}
      <div
        className={`relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${
          isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Badge - smaller on mobile */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-2.5 py-1 sm:px-4 sm:py-2 rounded-full text-amber-200 text-[10px] sm:text-sm font-medium mb-4 sm:mb-8 border border-white/20">
          <Sparkles size={12} className="sm:w-4 sm:h-4" />
          <span>Premium Quality Since 1985</span>
        </div>

        {/* Heading - progressive scaling */}
        <h1 className="font-serif text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-3 sm:mb-6 text-balance leading-tight">
          Experience the World of <span className="text-amber-300">Authentic Spices</span>
        </h1>

        {/* Paragraph - smaller on mobile */}
        <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-amber-50/90 mb-6 sm:mb-12 text-pretty max-w-2xl mx-auto font-light px-2">
          Handpicked, freshly ground, and delivered to your kitchen. 
          <br className="hidden sm:block" /> 
          Elevate your cooking with our exotic blends.
        </p>

        {/* CTA Buttons - compact on mobile */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center px-4 sm:px-0">
          <button
            onClick={scrollToProducts}
            className="group bg-gradient-to-r from-amber-600 to-orange-600 text-white px-5 py-2.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-lg font-semibold hover:shadow-2xl hover:scale-105 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto shadow-lg"
          >
            Explore Spices
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </button>

          <button
            onClick={scrollToProducts}
            className="group border-2 border-white text-white px-5 py-2.5 sm:px-8 sm:py-4 rounded-full text-sm sm:text-lg font-semibold hover:bg-white hover:text-amber-900 hover:border-transparent transition-all duration-300 flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            Shop Now
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </button>
        </div>
      </div>

      {/* Custom Animations & Extra Small Breakpoint */}
      <style jsx>{`
        @keyframes ken-burns {
          0% { transform: scale(1); }
          100% { transform: scale(1.05); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s ease-in-out infinite alternate;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        .animate-float {
          animation: float linear infinite;
        }
        /* Extra small devices (under 400px) */
        @media (max-width: 399px) {
          .text-3xl {
            font-size: 2rem;
          }
          .text-xs {
            font-size: 0.7rem;
          }
          .px-2\.5 {
            padding-left: 0.6rem;
            padding-right: 0.6rem;
          }
          .py-1 {
            padding-top: 0.2rem;
            padding-bottom: 0.2rem;
          }
          .gap-2 {
            gap: 0.3rem;
          }
        }
      `}</style>
    </section>
  )
}