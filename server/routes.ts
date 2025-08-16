import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

// Import all Firebase API routes
import newsletterRoutes from './api/newsletter';
import updatesRoutes from './api/updates';
import testimonialsRoutes from './api/testimonials';
import achievementsRoutes from './api/achievements';
import projectsRoutes from './api/projects';
import contactRoutes from './api/contact';
import skillsRoutes from './api/skills';

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      services: "Firebase + SendGrid"
    });
  });

  // Register all Firebase API routes
  app.use('/api/newsletter', newsletterRoutes);
  app.use('/api/updates', updatesRoutes);
  app.use('/api/testimonials', testimonialsRoutes);
  app.use('/api/achievements', achievementsRoutes);
  app.use('/api/projects', projectsRoutes);
  app.use('/api/contact', contactRoutes);
  app.use('/api/skills', skillsRoutes);

  // API overview endpoint
  app.get("/api", (req, res) => {
    res.json({ 
      message: "CampusOS Backend API",
      version: "1.0.0",
      endpoints: {
        newsletter: "/api/newsletter - Newsletter subscription & management",
        updates: "/api/updates - Company updates & industry news", 
        testimonials: "/api/testimonials - User testimonials & reviews",
        achievements: "/api/achievements - Gamification & user progress",
        projects: "/api/projects - Student projects & portfolio",
        contact: "/api/contact - Contact form & support",
        skills: "/api/skills - Skill tracking & learning paths"
      }
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
