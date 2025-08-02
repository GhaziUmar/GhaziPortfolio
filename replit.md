# Portfolio Website

## Overview

This is a professional portfolio website for Ghazi Umar, a Data Analytics Professional. The project is built as a full-stack application showcasing data analytics skills, projects, and professional experience. The website features modern UI components, responsive design, and includes sections for about, skills, projects, and contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with custom shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming support
- **State Management**: TanStack Query for server state management and React hooks for local state
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Architecture Pattern**: RESTful API design with modular route structure
- **Development**: Hot module replacement and error overlay for development experience

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL configured through environment variables
- **Migrations**: Drizzle-kit for database schema management
- **Development Storage**: In-memory storage implementation for development/testing
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL store
- **User Schema**: Basic user model with username/password fields
- **Storage Interface**: Abstracted storage layer supporting both memory and database implementations

### Styling and Theming
- **Design System**: Custom theme with CSS variables for light/dark mode support
- **Component Library**: shadcn/ui components built on Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Typography**: Inter font family from Google Fonts
- **Icons**: Font Awesome and Lucide React icons

## External Dependencies

### Core Technologies
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM with Zod schema validation
- **UI Library**: Radix UI component primitives
- **Styling**: Tailwind CSS with PostCSS processing

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript for type checking
- **Development**: Replit-specific plugins for runtime error handling and cartographer integration

### Third-party Services
- **Fonts**: Google Fonts (Inter family)
- **Icons**: Font Awesome CDN and Lucide React
- **Images**: Unsplash for placeholder images
- **Animations**: CSS animations with Tailwind utilities

### Production Dependencies
- **Query Management**: TanStack React Query
- **Form Handling**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for runtime type validation
- **Date Handling**: date-fns for date utilities
- **Carousel**: Embla Carousel React
- **Utilities**: clsx and tailwind-merge for conditional styling