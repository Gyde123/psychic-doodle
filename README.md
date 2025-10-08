# Physician Revenue Boost - Medical Billing & Revenue Cycle Management

A professional React website for medical billing and revenue cycle management services.

## Technologies Used

This project is built with:

- **Vite** - Fast build tool and dev server
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **shadcn/ui** - Beautiful, accessible component library
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```sh
git clone <YOUR_GIT_URL>
cd physician-revenue-boost
```

2. Install dependencies:
```sh
npm install
```

3. Start the development server:
```sh
npm run dev
```

The application will be available at `http://localhost:8080/`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   ├── Navigation.tsx
│   └── Footer.tsx
├── pages/           # Page components
│   ├── Home.tsx
│   ├── Services.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Blog.tsx
│   └── BlogPost.tsx
├── assets/          # Images and SVG files
├── data/            # Static data (blog posts, etc.)
├── hooks/           # Custom React hooks
└── lib/             # Utility functions
```

## Features

- ✅ Responsive design for all devices
- ✅ Modern, professional UI
- ✅ Multiple pages (Home, Services, About, Contact, Blog)
- ✅ Contact form with validation
- ✅ Blog system with individual post pages
- ✅ SEO-friendly structure
- ✅ Fast performance with Vite

## Deployment

Build the project for production:

```sh
npm run build
```

The optimized files will be in the `dist/` directory, ready to deploy to any static hosting service (Vercel, Netlify, AWS S3, etc.).

## License

Private project - All rights reserved
