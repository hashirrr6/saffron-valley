import React from 'react'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-amber-50 via-orange-50 to-red-50 flex items-center justify-center z-50">
      <style>{`
        @keyframes spin-spice {
          0% { transform: rotate(0deg) scale(1); opacity: 1; }
          100% { transform: rotate(360deg) scale(0.8); opacity: 0; }
        }
        
        @keyframes fade-in-text {
          0% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }
        
        .spice-particle {
          animation: spin-spice 2s ease-out forwards;
          position: absolute;
        }
        
        .logo-text {
          animation: fade-in-text 3s ease-in-out;
        }
      `}</style>
      
      <div className="flex flex-col items-center gap-8">
        {/* Spice Bowl Animation */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Main bowl */}
          <div className="absolute w-32 h-24 border-8 border-amber-700 rounded-b-3xl bg-gradient-to-b from-amber-100 to-yellow-100" />
          
          {/* Rotating spice particles */}
          <div className="absolute">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="spice-particle w-2 h-2 rounded-full"
                style={{
                  background: [
                    '#c9653d',
                    '#f59e0b',
                    '#dc7f3d',
                    '#b8531a',
                    '#e8a65e',
                    '#f2b748',
                    '#d97a2a',
                    '#cf7433',
                  ][i],
                  left: `${Math.cos((i * Math.PI) / 4) * 50}px`,
                  top: `${Math.sin((i * Math.PI) / 4) * 50}px`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Logo and Text */}
        <div className="text-center">
          <h1 className="logo-text font-serif text-5xl font-bold text-amber-900 mb-2">
            Saffron Valley
          </h1>
          <p className="text-amber-700 font-light tracking-wider">
            Authentic Spices
          </p>
        </div>

        {/* Loading bar */}
        <div className="w-40 h-1 bg-amber-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-amber-600 via-orange-500 to-red-500 animate-pulse" />
        </div>
      </div>
    </div>
  )
}
