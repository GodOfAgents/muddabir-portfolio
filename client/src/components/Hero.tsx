import { useState, useEffect } from 'react';

/**
 * Hero Component - Premium Minimalist with Kinetic Typography
 * Full-screen hero section with:
 * - Bold animated text overlay on left
 * - Autoplay slider with fitout project images on right
 * - Staggered entrance animations
 * - Smooth 0.6s slider transitions
 */

const heroImages = [
  '/images/hero-bg-1.jpg',
  '/images/hero-bg-2.jpg',
  '/images/hero-bg-3.jpg',
  '/images/hero-bg-4.jpg',
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Autoplay slider - change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        setIsTransitioning(false);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-background">
      {/* Left Side - Bold Animated Text */}
      <div className="absolute inset-0 flex items-center z-20 pointer-events-none">
        <div className="w-1/2 px-12 lg:px-20 space-y-6">
          {/* Main Headline - Staggered Animation */}
          <div className="space-y-4">
            <h1 
              className="text-6xl lg:text-7xl font-bold text-foreground leading-tight text-animate"
              style={{ animationDelay: '0.1s' }}
            >
              Muddabir Ali
            </h1>
            <h2 
              className="text-3xl lg:text-4xl font-light text-accent text-animate"
              style={{ animationDelay: '0.3s' }}
            >
              Technical Project Manager
            </h2>
          </div>

          {/* Subtitle - Animated */}
          <p 
            className="text-lg text-muted-foreground max-w-md text-animate"
            style={{ animationDelay: '0.5s' }}
          >
            Delivering Excellence in Fitout Projects. On Time. On Budget. On Quality.
          </p>

          {/* CTA Button - Animated */}
          <div 
            className="pt-4 text-animate pointer-events-auto"
            style={{ animationDelay: '0.7s' }}
          >
            <a
              href="#portfolio"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out"
            >
              Explore My Work
            </a>
          </div>
        </div>
      </div>

      {/* Right Side - Autoplay Slider */}
      <div className="absolute inset-0 w-1/2 right-0 overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-600 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Fitout Project ${index + 1}`}
              className="w-full h-full object-cover"
            />
            {/* Subtle overlay for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent"></div>
          </div>
        ))}

        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentImageIndex(index);
                  setIsTransitioning(false);
                }, 300);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex
                  ? 'bg-accent w-8'
                  : 'bg-muted-foreground hover:bg-accent'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Mobile Responsive - Stack Layout */}
      <style>{`
        @media (max-width: 1024px) {
          .w-1\\/2 {
            width: 100%;
          }
          
          .right-0 {
            right: auto;
          }
          
          section {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
}
