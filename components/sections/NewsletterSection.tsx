'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Mail, Check } from 'lucide-react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setEmail('')
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 lg:py-20 bg-gradient-to-r from-amber-50 via-orange-50 to-red-50 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div
          className={`text-center mb-8 md:mb-10 lg:mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="font-serif text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-3">
            Get 10% Off Your First Order
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto">
            Subscribe to our newsletter and receive exclusive deals, recipes, and spice tips
          </p>
        </div>

        {/* Newsletter Form */}
        <form
          onSubmit={handleSubmit}
          className={`max-w-md mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
            <div className="flex-1 relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-600"
                size={18}
              />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm sm:text-base rounded-full border-2 border-amber-200 focus:border-amber-600 focus:outline-none transition-colors bg-white text-gray-900 placeholder-gray-500"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-5 sm:px-8 py-3 rounded-full font-semibold text-sm sm:text-base hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-1 whitespace-nowrap"
            >
              {submitted ? (
                <>
                  <Check size={18} />
                  <span>Subscribed!</span>
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </div>

          {/* Disclaimer */}
          <p className="text-center text-xs text-gray-500 mt-3">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </form>

        {/* Benefits */}
        <div className="mt-10 md:mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-8">
          {[
            { icon: '🎁', title: 'Exclusive Discounts', desc: 'Early access to sales and special offers' },
            { icon: '👨‍🍳', title: 'Recipes & Tips', desc: 'Curated recipes and spice pairing guides' },
            { icon: '📚', title: 'Spice Stories', desc: 'Learn about spice origins and benefits' },
          ].map((item, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${400 + index * 150}ms` }}
            >
              <div className="inline-flex p-3 rounded-full bg-white shadow-md mb-3 group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">{item.icon}</span>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">
                {item.title}
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}