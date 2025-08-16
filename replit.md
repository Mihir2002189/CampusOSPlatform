# Overview

This is a full-stack React application built with Express.js backend, featuring a modern UI component system and database integration. The project appears to be designed as an educational platform with features like notes management, project collaboration, skill tracking, and company connections. It uses a TypeScript-first approach with modern development tools and follows a clean architecture pattern.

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
- **Server**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM configured for PostgreSQL
- **API Design**: RESTful API structure with /api prefix routing
- **Development**: Hot module replacement with Vite integration
- **Storage Interface**: Abstracted storage layer with in-memory fallback (MemStorage)

## Data Storage
- **Primary Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with schema-first approach
- **Migrations**: Drizzle Kit for database schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`

## Authentication & Authorization
- **Session Management**: Express sessions with PostgreSQL storage
- **User Model**: Basic user schema with username/password authentication
- **API Security**: Credential-based requests with cookie sessions
- **Error Handling**: Centralized error handling middleware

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