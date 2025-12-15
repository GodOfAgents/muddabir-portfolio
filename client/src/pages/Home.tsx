import Hero from '@/components/Hero';
import About from '@/components/About';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/**
 * Home Page - Muddabir Ali Portfolio
 * Premium Minimalist design with Slider Revolution 6 inspired hero section
 * Features:
 * - Full-screen hero with autoplay slider and bold animated text
 * - About section with expertise areas
 * - Portfolio section with project showcase
 * - Contact section with CTA
 * - Footer with navigation
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Portfolio Section */}
      <Portfolio />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}
