# <div style="text-align: center; font-family: 'Arial Black', sans-serif; font-size: 48px; font-weight: 900; letter-spacing: 0.3em; text-transform: uppercase; color: #3A2A1F; margin-bottom: 20px;">VOID</div>

# Void - Fashion E-commerce Platform

A minimalist fashion e-commerce website for VOID, a men's oversized clothing brand. Built with React, TypeScript, and Vite. Features a modern design with fluid animations, AI-powered chat assistance, and a curated product catalog.

## Features

- **Modern UI/UX**: Clean, minimalist design with smooth animations using Framer Motion
- **AI Chat Integration**: Gemini-powered chat assistant for customer support
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Product Catalog**: Dynamic product display with detailed modal views
- **Custom Cursor**: Interactive cursor effects for desktop users
- **Fluid Background**: Animated background effects for visual appeal

## Design Mockups

<div style="display: flex; justify-content: space-between; gap: 20px; margin: 40px 0; flex-wrap: wrap;">
  <div style="flex: 1; min-width: 300px;">
    <img src="src/assets/images/mockup1.jpeg" alt="VOID Desktop Mockup" style="width: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
    <p style="text-align: center; margin-top: 8px; font-size: 14px; color: #666;">Desktop View</p>
  </div>
  <div style="flex: 1; min-width: 300px;">
    <img src="src/assets/images/mockup2.jpeg" alt="VOID Mobile Mockup" style="width: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
    <p style="text-align: center; margin-top: 8px; font-size: 14px; color: #666;">Mobile View</p>
  </div>
  <div style="flex: 1; min-width: 300px;">
    <img src="src/assets/images/mockup3.jpeg" alt="VOID Product Detail Mockup" style="width: 100%; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
    <p style="text-align: center; margin-top: 8px; font-size: 14px; color: #666;">Product Detail View</p>
  </div>
</div>

## Brand Philosophy

VOID is a men's oversized clothing brand founded in 2026, focused on structural minimalism and earth tones. Our philosophy explores the space between garment and skin, creating architectural silhouettes using heavyweight fabrics that possess their own gravity.

**Core Values:**

- **Volume**: Generous cuts designed to drape, not cling
- **Texture**: 480gsm cottons that build structure
- **Ethical Production**: Sustainable manufacturing practices
- **Architectural Fit**: Oversized silhouettes with purposeful proportions

**Design Principles:**

- Rejection of temporary trends
- Earth tone palette (deep browns, organic beiges, absolute blacks)
- Heavyweight materials (480gsm cotton, Japanese twill, selvedge denim)
- Functional minimalism

## Tech Stack

- **Frontend**: React 19.2.0 with TypeScript
- **Build Tool**: Vite 6.2.0
- **Styling**: TailwindCSS with custom design system
- **Animations**: Framer Motion 12.23.24
- **Icons**: Lucide React 0.553.0
- **AI Integration**: Google Generative AI 1.29.0

## Project Structure

```
void/
├── src/
│   ├── components/          # React components
│   │   ├── AIChat.tsx
│   │   ├── ArtistCard.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── FluidBackground.tsx
│   │   └── GlitchText.tsx
│   ├── constants/           # Application constants
│   │   └── products.ts
│   ├── services/            # API services
│   │   └── geminiService.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── assets/              # Static assets
│   │   ├── images/          # Product and brand images
│   │   │   ├── logo.png     # VOID brand logo
│   │   │   ├── image1-6.png # Product catalog images
│   │   │   ├── image7.png   # Concept section image
│   │   │   └── mockup1-3.jpeg # Design mockups
│   │   └── styles/
│   │       └── index.css
│   ├── App.tsx              # Main application component
│   └── index.tsx            # Application entry point
├── public/                  # Public assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd void
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
# Copy .env.local.example to .env.local
cp .env.local.example .env.local
```

4. Add your Gemini API key to `.env.local`:

```
VITE_GEMINI_API_KEY=your_api_key_here
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Production Build

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Environment Variables

- `VITE_GEMINI_API_KEY`: Your Google Gemini API key for AI chat functionality

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the Apache License 2.0 - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.
