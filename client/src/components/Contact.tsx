/**
 * Contact Component - Premium Minimalist Design
 * Minimal, elegant contact section with CTA
 * Features: Centered layout, accent colors, hover effects
 */

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 bg-background overflow-hidden">
      {/* Decorative SVG Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>

      <div className="container max-w-4xl mx-auto px-4 lg:px-8">
        {/* Centered Content */}
        <div className="text-center space-y-8">
          {/* Heading */}
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground">
            Let's Work Together
          </h2>

          {/* Subheading */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm always interested in discussing new fitout projects and opportunities. Whether you have a question or just want to say hello, feel free to reach out.
          </p>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row justify-center gap-8 py-8">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wide">Email</p>
              <a
                href="mailto:contact@muddabir.com"
                className="text-2xl font-semibold text-accent hover:text-primary transition-colors duration-300"
              >
                contact@muddabir.com
              </a>
            </div>

            <div className="hidden sm:block w-px bg-border/50"></div>

            <div className="space-y-2">
              <p className="text-sm text-muted-foreground uppercase tracking-wide">Phone</p>
              <a
                href="tel:+919876543210"
                className="text-2xl font-semibold text-accent hover:text-primary transition-colors duration-300"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* Accent Line */}
          <div className="flex justify-center py-8">
            <div className="w-16 h-1 bg-accent rounded-full"></div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => {
              const mailtoLink = 'mailto:contact@muddabir.com?subject=Project%20Inquiry&body=Hello%20Muddabir,%0A%0AI%20would%20like%20to%20discuss%20a%20fitout%20project.';
              window.location.href = mailtoLink;
            }}
            className="inline-block px-10 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out text-lg"
          >
            Send an Email
          </button>

          {/* Social Links Placeholder */}
          <div className="pt-8 space-y-4">
            <p className="text-sm text-muted-foreground uppercase tracking-wide">Connect</p>
            <div className="flex justify-center gap-6">
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center font-bold"
              >
                Li
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center font-bold"
              >
                Tw
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center font-bold"
              >
                Ig
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>
    </section>
  );
}
