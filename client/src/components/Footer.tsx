/**
 * Footer Component - Premium Minimalist Design
 * Minimal footer with copyright and navigation
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left - Brand */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground">Muddabir Ali</h3>
            <p className="text-sm text-muted-foreground">
              Technical Project Manager | Fitout Industry
            </p>
          </div>

          {/* Center - Navigation Links */}
          <nav className="flex gap-8">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
            >
              About
            </a>
            <a
              href="#portfolio"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
            >
              Contact
            </a>
          </nav>

          {/* Right - Copyright */}
          <div className="text-sm text-muted-foreground text-center md:text-right">
            <p>&copy; {currentYear} Muddabir Ali. All rights reserved.</p>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 pt-8 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground/70">
            Crafted with precision and excellence in project management.
          </p>
        </div>
      </div>
    </footer>
  );
}
