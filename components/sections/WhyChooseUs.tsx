'use client'

import React, { useEffect, useState } from 'react'
import { Leaf, Award, Zap, Shield } from 'lucide-react'

interface Feature {
  id: number
  title: string
  description: string
  icon: React.ComponentType<{ size: number; className: string }>
  color: string
}

const features: Feature[] = [
  {
    id: 1,
    title: 'Farm Fresh',
    description: 'Sourced directly from premium farms, picked at peak freshness',
    icon: Leaf,
    color: 'from-green-400 to-emerald-600',
  },
  {
    id: 2,
    title: 'Premium Quality',
    description: 'Rigorous quality control ensures the highest standards',
    icon: Award,
    color: 'from-amber-400 to-orange-600',
  },
  {
    id: 3,
    title: 'Fast Delivery',
    description: 'Quick shipping to your doorstep within 2-3 business days',
    icon: Zap,
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 4,
    title: 'Secure Payment',
    description: 'Protected transactions with multiple payment options',
    icon: Shield,
    color: 'from-blue-400 to-indigo-600',
  },
]

export default function WhyChooseUs() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.id.split('-')[1])
            setVisibleCards((prev) => [...new Set([...prev, id])])
          }
        })
      },
      { threshold: 0.2 }
    )

    features.forEach((feature) => {
      const element = document.getElementById(`feature-${feature.id}`)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-white to-amber-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Saffron Valley
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto mb-6 rounded-full" />
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            We&apos;re committed to delivering excellence in every order
          </p>
        </div>

        {/* Features Grid - 2 columns on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature) => {
            const IconComponent = feature.icon
            const isVisible = visibleCards.includes(feature.id)

            return (
              <div
                key={feature.id}
                id={`feature-${feature.id}`}
                className={`transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 h-full flex flex-col">
                  {/* Icon - smaller on mobile */}
                  <div
                    className={`inline-flex p-2 sm:p-3 lg:p-4 rounded-full bg-gradient-to-br ${feature.color} mb-3 sm:mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto`}
                  >
                    <IconComponent size={20} className="text-white sm:w-6 sm:h-6 lg:w-8 lg:h-8" />
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-sm sm:text-base lg:text-xl xl:text-2xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed flex-1">
                    {feature.description}
                  </p>

                  {/* Decorative line */}
                  <div className="w-6 h-0.5 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto mt-3 sm:mt-4 lg:mt-6 group-hover:w-8 transition-all duration-300" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}