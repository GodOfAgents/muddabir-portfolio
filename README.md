# Muddabir Ali - Technical Project Manager Portfolio

A professional portfolio website showcasing expertise in fitout project management, built with React, Tailwind CSS, and Vite.

## Features

- **Full-Screen Hero Section** - Bold animated text with autoplay slider background
- **Premium Minimalist Design** - Deep navy background with warm gold accents
- **Project Showcase** - Organized portfolio of completed and ongoing fitout projects
- **Responsive Layout** - Optimized for desktop and mobile devices
- **Smooth Animations** - Kinetic typography and transition effects inspired by Slider Revolution 6

## Project Structure

```
client/
  public/
    images/          # Hero slider background images
  src/
    components/      # Reusable React components
    pages/          # Page components
    contexts/       # React context providers
    App.tsx         # Main app component
    index.css       # Global styles and animations
    main.tsx        # React entry point

.github/
  workflows/        # GitHub Actions deployment workflow
```

## Technologies

- **React 19** - UI library
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **Framer Motion** - Animation library (optional)

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/GodOfAgents/muddabir-portfolio.git
cd muddabir-portfolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The site will be available at `http://localhost:3000`

### Building

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Deployment

This project is configured for automatic deployment to GitHub Pages via GitHub Actions.

1. Push changes to the `main` branch
2. GitHub Actions will automatically build and deploy the site
3. The site will be available at `https://GodOfAgents.github.io/muddabir-portfolio`

## Customization

### Colors

Edit the color palette in `client/src/index.css`:
- Primary: `#D4AF37` (Gold)
- Background: `#0F1419` (Deep Navy)
- Foreground: `#F5F5F5` (Off-White)

### Typography

Font families are defined in `client/src/index.css`:
- Headlines: Playfair Display (serif)
- Body: Inter (sans-serif)

### Content

Update portfolio content in:
- `client/src/components/About.tsx` - About section
- `client/src/components/Portfolio.tsx` - Project showcase
- `client/src/components/Contact.tsx` - Contact information

## License

© 2024 Muddabir Ali. All rights reserved.
