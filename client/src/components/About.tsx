/**
 * About Component - Premium Minimalist Design
 * Showcases professional summary and core expertise
 * Features: Asymmetric layout, animated headings, scroll reveals
 */

export default function About() {
  const expertiseAreas = [
    {
      title: 'Project Lifecycle Management',
      description: 'Expertly managing project timelines, budgets, and resource allocation to ensure maximum efficiency and fiscal responsibility.'
    },
    {
      title: 'Stakeholder Coordination',
      description: 'Serving as the central point of communication with clients, architects, engineers, and contractors.'
    },
    {
      title: 'Quality Assurance & Compliance',
      description: 'Ensuring strict adherence to all relevant building regulations and quality standards throughout construction.'
    },
    {
      title: 'Risk Mitigation & Issue Resolution',
      description: 'Proactively identifying risks and implementing swift strategies to minimize project disruption.'
    },
    {
      title: 'Site Operations Oversight',
      description: 'Overseeing all site operations, conducting detailed inspections, and performing rigorous testing.'
    },
    {
      title: 'Documentation & Reporting',
      description: 'Managing critical project documentation and maintaining transparent communication channels.'
    },
  ];

  return (
    <section className="relative py-24 bg-background overflow-hidden">
      {/* Decorative SVG Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>

      <div className="container max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 max-w-2xl">
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 underline-animate">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            As a dedicated <span className="text-accent font-semibold">Technical Project Manager</span> in the specialized fitout industry, I oversee the entire project lifecycle to ensure seamless planning, execution, and delivery of high-quality spaces.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="group card-hover p-8 bg-card border border-border rounded-lg"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Accent Line */}
              <div className="w-12 h-1 bg-accent mb-4 group-hover:w-16 transition-all duration-300"></div>

              <h3 className="text-xl font-bold text-foreground mb-3">
                {area.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Accent Line */}
        <div className="mt-20 pt-12 border-t border-border/50">
          <p className="text-center text-muted-foreground text-sm">
            Committed to maintaining the highest standards of quality and regulatory compliance across all project phases.
          </p>
        </div>
      </div>
    </section>
  );
}
