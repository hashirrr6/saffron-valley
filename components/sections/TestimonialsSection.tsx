'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Anderson',
    role: 'Home Chef',
    content:
      'The quality of spices from Saffron Valley is exceptional. My dishes have never tasted better. The saffron especially brings an authentic taste to my cooking.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Restaurant Owner',
    content:
      'I switched all my restaurant suppliers to Saffron Valley. The consistency and freshness are unmatched. My customers have noticed the difference immediately.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Food Blogger',
    content:
      'These are the finest spices I have ever used. Every product lives up to the premium promise. I recommend them to all my followers without hesitation.',
    rating: 5,
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'Culinary Enthusiast',
    content:
      'The ethical sourcing and organic certification give me peace of mind. Plus, the flavors are incredibly vibrant. Worth every penny!',
    rating: 5,
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoplay, setIsAutoplay] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const [fadeKey, setFadeKey] = useState(0)
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null)
  const resumeTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Clear all timers
  const clearTimers = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current)
      autoplayTimerRef.current = null
    }
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current)
      resumeTimerRef.current = null
    }
  }

  // Start autoplay
  const startAutoplay = () => {
    if (!isAutoplay || isPaused) return
    clearTimers()
    autoplayTimerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % testimonials.length
        setFadeKey((k) => k + 1) // trigger fade animation
        return next
      })
    }, 5000)
  }

  // Stop autoplay (e.g., on hover or manual navigation)
  const stopAutoplay = () => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current)
      autoplayTimerRef.current = null
    }
  }

  // Resume autoplay after a delay
  const scheduleResume = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false)
    }, 3000) // resume after 3 seconds of inactivity
  }

  // Handle manual navigation
  const goToSlide = (index: number) => {
    setCurrentIndex(index % testimonials.length)
    setFadeKey((k) => k + 1)
    setIsAutoplay(false) // stop autoplay permanently after manual interaction
    // Optionally, you could re-enable autoplay after a timeout
    // Here we keep it off; if you want it to resume, you'd need to set isAutoplay back to true later
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setFadeKey((k) => k + 1)
    setIsAutoplay(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setFadeKey((k) => k + 1)
    setIsAutoplay(false)
  }

  // Handle hover pause/resume
  const handleMouseEnter = () => {
    setIsPaused(true)
    stopAutoplay()
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
    if (isAutoplay) {
      startAutoplay()
    }
  }

  // Effect to manage autoplay based on state
  useEffect(() => {
    if (isAutoplay && !isPaused) {
      startAutoplay()
    } else {
      stopAutoplay()
    }
    return () => clearTimers()
  }, [isAutoplay, isPaused, currentIndex]) // currentIndex included to reset interval? No, we want continuous sliding, so we don't want to reset on index change. The interval already updates index. So we omit currentIndex.

  // Properly handle dependencies: we want startAutoplay to be called only when isAutoplay or isPaused changes, not on every index change.
  // The startAutoplay function uses currentIndex but doesn't need to re-run when index changes because the interval captures the latest state via setState function.
  // So we can keep the dependency array as [isAutoplay, isPaused].

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
            What Our Customers Say
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto rounded-full" />
        </div>

        {/* Testimonial Carousel */}
        <div
          className="relative"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Card with fade animation */}
          <div className="bg-white rounded-2xl md:rounded-3xl p-5 sm:p-8 md:p-12 shadow-xl">
            {/* Fade wrapper - key changes trigger animation */}
            <div
              key={fadeKey}
              className="animate-fadeIn"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-4 md:mb-6">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-400 text-amber-400 sm:w-5 sm:h-5 md:w-6 md:h-6"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-center mb-6 md:mb-8">
                <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-gray-700 font-light leading-relaxed">
                  &quot;{currentTestimonial.content}&quot;
                </p>
              </blockquote>

              {/* Author */}
              <div className="text-center mb-5 md:mb-6 border-t border-gray-100 pt-5 md:pt-6">
                <h3 className="font-serif text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900">
                  {currentTestimonial.name}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-500">{currentTestimonial.role}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <button
                onClick={prevSlide}
                className="group p-2 sm:p-3 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 text-amber-900 hover:from-amber-600 hover:to-orange-600 hover:text-white transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
              </button>

              {/* Dots */}
              <div className="flex gap-1.5 sm:gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-gradient-to-r from-amber-600 to-orange-600 w-4 sm:w-6 md:w-8'
                        : 'bg-gray-300 w-1.5 sm:w-2 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="group p-2 sm:p-3 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 text-amber-900 hover:from-amber-600 hover:to-orange-600 hover:text-white transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} className="sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>

          {/* Pagination Text */}
          <div className="text-center mt-4 sm:mt-6 text-gray-500 text-xs sm:text-sm">
            {currentIndex + 1} / {testimonials.length}
          </div>
        </div>
      </div>

      {/* Add fade animation keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </section>
  )
}