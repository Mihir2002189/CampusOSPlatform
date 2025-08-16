# Overview

This is CampusOS, a comprehensive web platform for college students built with React frontend and Firebase backend. The platform helps students gain practical skills, build projects, and connect with companies from day one in college. Features include a modern landing page, Firebase authentication with role-based access (Students/Companies), real-time industry updates, gamification with badges and achievements, project portfolio management, skill tracking, and newsletter functionality. The backend uses Firebase (Auth, Firestore, Cloud Functions, Storage) with Express.js API layer and SendGrid for email services.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Components**: Comprehensive component library using Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with CSS variables for theming and dark mode support
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation through @hookform/resolvers

## Backend Architecture
- **Server**: Express.js with TypeScript serving Firebase API endpoints
- **Database**: Firebase Firestore with role-based security rules
- **Authentication**: Firebase Auth with Google/GitHub OAuth + email/password
- **API Design**: RESTful API structure with /api prefix routing
- **Email Service**: SendGrid integration for newsletter and notifications
- **Development**: Hot module replacement with Vite integration
- **File Storage**: Firebase Storage for user uploads and assets

## Data Storage
- **Primary Database**: Firebase Firestore (NoSQL document database)
- **Collections**: newsletterSubscribers, companyUpdates, testimonials, achievements, projects, userSkills, contacts, users
- **Security Rules**: Role-based access control via firestore.rules
- **Authentication**: Firebase Auth with JWT tokens
- **File Storage**: Firebase Storage for images and documents

## Authentication & Authorization
- **Firebase Auth**: Email/password + Google/GitHub OAuth integration
- **User Roles**: Student vs Company role-based access control
- **JWT Tokens**: Firebase ID tokens for API authentication
- **Security Rules**: Firestore rules for data access control
- **Middleware**: Express middleware for token verification

## Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Development**: Hot reload, runtime error overlay, and Replit integration
- **Database**: Drizzle Studio for database management and migrations

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting via @neondatabase/serverless
- **Connection**: Environment-based DATABASE_URL configuration

## UI Component Libraries
- **Radix UI**: Complete set of accessible, unstyled UI primitives (@radix-ui/react-*)
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe component variant management

## Development & Build Tools
- **Vite**: Fast build tool with React plugin and TypeScript support
- **TypeScript**: Strict type checking with path mapping support
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds

## Data Management
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Performant form library with validation
- **Zod**: TypeScript-first schema validation
- **Drizzle Zod**: Integration between Drizzle ORM and Zod validation

## Utility Libraries
- **date-fns**: Modern date utility library
- **clsx**: Conditional className utility
- **nanoid**: URL-safe unique string ID generator
- **cmdk**: Command palette component

## Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tools