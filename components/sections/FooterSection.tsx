import React from 'react'
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'

export default function FooterSection() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Responsive Grid: 1 column on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
                <span className="text-gray-900 font-bold text-sm">SV</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-white">Saffron Valley</h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium organic spices handpicked from the world&apos;s finest farms.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-amber-600 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-amber-600 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-amber-600 text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  Products
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  Returns & Refunds
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <a
                    href="mailto:hello@saffronvalley.com"
                    className="text-sm text-gray-300 hover:text-amber-400 transition-colors"
                  >
                    hello@saffronvalley.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Phone</p>
                  <a
                    href="tel:+1234567890"
                    className="text-sm text-gray-300 hover:text-amber-400 transition-colors"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-500">Address</p>
                  <p className="text-sm text-gray-300">123 Spice Lane, Valley City, VC 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-gray-500 order-2 sm:order-1">
            © {new Date().getFullYear()} Saffron Valley. All rights reserved.
          </p>
          <div className="flex gap-6 order-1 sm:order-2">
            <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">
              Sitemap
            </a>
            <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}