/**
 * Portfolio Component - Premium Minimalist Design
 * Displays completed and ongoing projects organized by sector
 * Features: Organized table layout, status badges, hover effects
 */

export default function Portfolio() {
  const projects = [
    {
      sector: 'Commercial Office Spaces',
      projects: [
        { name: 'Altera Institute', status: 'Completed', notes: 'High-specification office fitout for a leading institute.' },
        { name: 'Huawei', status: 'Completed', notes: 'Corporate office space delivery.' },
        { name: 'Samsung', status: 'Completed', notes: 'Commercial fitout project.' },
        { name: 'Novo Bank', status: 'Completed', notes: 'Banking sector office space.' },
      ]
    },
    {
      sector: 'Residential',
      projects: [
        { name: 'Vista Villa 138 No. Villa', status: 'Completed', notes: 'Luxury residential villa fitout.' },
      ]
    },
    {
      sector: 'Entertainment (Cinema)',
      projects: [
        { name: 'Cinepolis Bathinda', status: 'Completed', notes: 'Full cinema complex fitout.' },
        { name: 'Cinepolis Faridabad', status: 'Currently Running', notes: 'Ongoing fitout project for a new cinema location.' },
      ]
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-accent/20 text-accent border border-accent/50';
      case 'Currently Running':
        return 'bg-primary/20 text-primary border border-primary/50';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="portfolio" className="relative py-24 bg-card/50 overflow-hidden">
      {/* Decorative SVG Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>

      <div className="container max-w-7xl mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold text-foreground mb-4 underline-animate">
            Selected Projects
          </h2>
          <p className="text-xl text-muted-foreground">
            A track record of successfully completed and ongoing projects across diverse sectors.
          </p>
        </div>

        {/* Projects by Sector */}
        <div className="space-y-12">
          {projects.map((sectorGroup, sectorIndex) => (
            <div key={sectorIndex} className="space-y-4">
              {/* Sector Header */}
              <h3 className="text-2xl font-bold text-accent flex items-center gap-3">
                <span className="w-8 h-1 bg-accent"></span>
                {sectorGroup.sector}
              </h3>

              {/* Projects Table */}
              <div className="overflow-x-auto rounded-lg border border-border bg-background">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border bg-secondary/30">
                      <th className="px-6 py-4 font-semibold text-foreground">Project Name</th>
                      <th className="px-6 py-4 font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 font-semibold text-foreground">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sectorGroup.projects.map((project, projectIndex) => (
                      <tr
                        key={projectIndex}
                        className="border-b border-border/50 hover:bg-secondary/20 transition-colors duration-200"
                      >
                        <td className="px-6 py-4 font-medium text-foreground">
                          {project.name}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {project.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 pt-12 border-t border-border/50 text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Ready to discuss your next fitout project?
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
