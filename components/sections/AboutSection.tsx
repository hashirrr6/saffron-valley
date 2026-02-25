'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Sparkles, Shield, Leaf, Award } from 'lucide-react'

export default function AboutSection() {
  const [counters, setCounters] = useState({
    countries: 0,
    customers: 0,
    years: 0,
  })

  const sectionRef = useRef<HTMLDivElement | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  // Smooth Counter Animation
  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const start = performance.now()

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1)

      setCounters({
        countries: Math.floor(progress * 10),
        customers: Math.floor(progress * 500),
        years: Math.floor(progress * 15),
      })

      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [isVisible])

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      className="relative py-16 md:py-24 lg:py-28 overflow-hidden bg-gradient-to-b from-amber-50/30 via-white to-amber-50/20"
    >
      {/* Decorative background pattern (same as featured products) */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23b45309" fill-opacity="0.2"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      {/* Glowing orbs (soft) */}
      <div className="absolute -top-24 -left-24 w-96 h-96 blur-3xl animate-pulse" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 blur-3xl animate-pulse" />

      <div
        ref={sectionRef}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Section */}
          <div
            className={`relative h-72 sm:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <Image
              src="/spice-field.jpg"
              alt="Vibrant spice fields at harvest time"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Heritage badge (similar to featured products) */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <Award size={18} className="text-amber-600" />
              <span className="text-sm font-medium text-gray-800">Est. 2010</span>
            </div>
          </div>

          {/* Content Section */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            {/* Section label (like featured products) */}
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={18} />
              <span>Our Heritage</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              About{' '}
              <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Saffron Valley
              </span>
            </h2>

            <div className="w-20 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mb-6 rounded-full" />

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              We believe that great cooking starts with exceptional ingredients.
              Saffron Valley brings you the finest, most authentic spices sourced
              from the world&apos;s most prestigious spice-growing regions.
            </p>

            {/* Features with icons (consistent theme) */}
            <div className="space-y-5 mb-10">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-orange-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-md group-hover:scale-110 transition-transform">
                  <Shield size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">100% Organic</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Certified organic and free from additives
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-orange-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-md group-hover:scale-110 transition-transform">
                  <Leaf size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Ethically Sourced</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Fair wages & sustainable farming practices
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-orange-600 flex items-center justify-center flex-shrink-0 mt-1 shadow-md group-hover:scale-110 transition-transform">
                  <Sparkles size={18} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">Freshly Ground</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Ground to order for maximum aroma & flavor
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Cards - responsive grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-5 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-100">
                <div className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {counters.countries}+
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Countries</p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-5 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-100">
                <div className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {counters.customers.toLocaleString()}+
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Happy Customers</p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm p-4 sm:p-5 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-amber-100">
                <div className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {counters.years}+
                </div>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}