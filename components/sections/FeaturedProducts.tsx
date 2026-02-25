'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { ShoppingCart, Star, Sparkles } from 'lucide-react'

interface Product {
  id: number
  name: string
  description: string
  price: string
  rating: number
  popular?: boolean
  imageUrl: string
}

// Update these paths to match your actual image filenames in the public folder
const products: Product[] = [
  {
    id: 1,
    name: 'Kashmiri Saffron',
    description: 'Premium hand-picked saffron strands from Kashmir Valley',
    price: '$24.99',
    rating: 5,
    popular: true,
    imageUrl: '/close-up-saffron-still-life-arrangement.jpg',
  },
  {
    id: 2,
    name: 'Ceylon Cinnamon',
    description: 'True cinnamon sticks with warm, sweet aroma',
    price: '$12.99',
    rating: 5,
    imageUrl: '/top-view-cinnamon-sticks-isolated-dark-surface.jpg',
  },
  {
    id: 3,
    name: 'Organic Turmeric',
    description: 'Golden turmeric powder from organic farms',
    price: '$8.99',
    rating: 4,
    imageUrl: '/fresh-turmeric-root-powder-wooden-dishes-slices.jpg',
  },
  {
    id: 4,
    name: 'Black Pepper',
    description: 'Freshly ground premium black peppercorns',
    price: '$9.99',
    rating: 5,
    imageUrl: '/anas-alhajj-jtKNexfk33c-unsplash.jpg',
  },
  {
    id: 5,
    name: 'Cardamom Pods',
    description: 'Aromatic green cardamom pods from Kerala',
    price: '$16.99',
    rating: 5,
    popular: true,
    imageUrl: '/cardamon.png',
  },
  {
    id: 6,
    name: 'Red Chili Powder',
    description: 'Authentic red chili powder with perfect heat',
    price: '$7.99',
    rating: 4,
    imageUrl: '/chilli.png',
  },
  {
    id: 7,
    name: 'Cumin Seeds',
    description: 'Earthy, warm cumin seeds for authentic flavors',
    price: '$6.99',
    rating: 4,
    imageUrl: '/jaspreet-kalsi-aXN6AOiwjtA-unsplash.jpg',
  },
  {
    id: 8,
    name: 'Fenugreek',
    description: 'Methi leaves with unique bitter-sweet taste',
    price: '$5.99',
    rating: 4,
    imageUrl: '/fenugreek.png',
  },
  {
    id: 9,
    name: 'Star Anise',
    description: 'Eight-pointed star pods with licorice flavor',
    price: '$11.99',
    rating: 5,
    imageUrl: '/starr.png',
  },
  {
    id: 10,
    name: 'Whole Cloves',
    description: 'Intensely aromatic dried flower buds from Indonesia',
    price: '$10.99',
    rating: 5,
    popular: true,
    imageUrl: '/whole cloves.png',
  },
  {
    id: 11,
    name: 'Mace',
    description: 'Delicate, aromatic spice derived from nutmeg, perfect for savory dishes',
    price: '$14.99',
    rating: 5,
    imageUrl: '/Mace.png',
  },
  {
    id: 12,
    name: 'Nutmeg',
    description: 'Whole nutmeg with warm, nutty flavor for baking and spice blends',
    price: '$9.99',
    rating: 5,
    popular: true,
    imageUrl: '/nutmeg.png',
  },
]

export default function FeaturedProducts() {
  const [visibleProducts, setVisibleProducts] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.id.split('-')[1])
            setVisibleProducts((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    products.forEach((_, index) => {
      const element = document.getElementById(`product-${index}`)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="products" className="py-16 md:py-20 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles size={18} />
            <span>Our Finest Selection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Products
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-600 to-orange-600 mx-auto mb-6 rounded-full" />
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Hand-selected spices from the finest farms around the world, 
            packed fresh for your kitchen.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              id={`product-${index}`}
              className={`transition-all duration-700 ${
                visibleProducts.includes(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
            >
              {/* Product Card */}
              <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 h-full flex flex-col hover:-translate-y-2 group">
                {/* Image Container - reduced height on mobile */}
                <div className="relative h-24 xs:h-28 sm:h-44 md:h-56 overflow-hidden bg-amber-100">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Soft gradient overlay for better text contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Popular Badge - adjusted positioning for smaller height */}
                  {product.popular && (
                    <div className="absolute top-1 right-1 sm:top-2 sm:right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[8px] sm:text-xs font-semibold shadow-lg flex items-center gap-1 z-10">
                      <Sparkles size={8} className="sm:size-3" />
                      <span className="hidden xs:inline">Popular</span>
                    </div>
                  )}
                </div>

                {/* Product Info - adjusted padding for mobile */}
                <div className="flex-1 p-2 sm:p-4 md:p-6 flex flex-col">
                  <h3 className="font-serif text-xs sm:text-base md:text-xl lg:text-2xl font-bold text-gray-900 mb-0.5 sm:mb-2 line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="text-gray-600 text-[10px] sm:text-sm md:text-base mb-1 sm:mb-4 flex-1 leading-relaxed line-clamp-2 sm:line-clamp-3">
                    {product.description}
                  </p>

                  {/* Rating - smaller on mobile */}
                  <div className="flex items-center gap-0.5 sm:gap-1 mb-1 sm:mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={10}
                        className={`sm:size-4 transition-colors ${
                          i < product.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-[8px] sm:text-xs text-gray-500 ml-1">
                      ({product.rating}.0)
                    </span>
                  </div>

                  {/* Price and Button - compact on mobile */}
                  <div className="flex items-center justify-between pt-1 sm:pt-3 md:pt-4 border-t border-gray-100">
                    <span className="font-serif text-xs sm:text-lg md:text-xl lg:text-2xl font-bold text-amber-700">
                      {product.price}
                    </span>
                    <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-1 sm:p-2 md:p-3 rounded-full hover:shadow-lg hover:scale-110 transition-all duration-300 group/btn">
                      <ShoppingCart size={12} className="sm:size-4 md:size-5 group-hover/btn:rotate-12 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 sm:mt-16">
          <button className="inline-flex items-center gap-2 bg-white border-2 border-amber-600 text-amber-700 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold text-sm sm:text-base hover:bg-amber-50 hover:shadow-lg transition-all duration-300 group">
            View All Products
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Custom line-clamp utilities */}
      <style jsx>{`
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
        }
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
        .line-clamp-3 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 3;
        }
        @media (min-width: 400px) {
          .xs\\:h-28 { height: 7rem; }
          .xs\\:inline { display: inline; }
        }
      `}</style>
    </section>
  )
}