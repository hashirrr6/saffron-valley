'use client'

import React, { useState, useEffect } from 'react'
import { ChevronRight, Star, Truck, Shield, Zap, Award } from 'lucide-react'
import LoadingScreen from '@/components/sections/LoadingScreen'
import Navigation from '@/components/sections/Navigation'
import HeroSection from '@/components/sections/HeroSection'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import AboutSection from '@/components/sections/AboutSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import NewsletterSection from '@/components/sections/NewsletterSection'
import FooterSection from '@/components/sections/FooterSection'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <FeaturedProducts />
      <AboutSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <NewsletterSection />
      <FooterSection />
    </main>
  )
}
