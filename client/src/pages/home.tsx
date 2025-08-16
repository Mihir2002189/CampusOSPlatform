import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Menu, X } from "lucide-react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const features = [
    {
      icon: "📒",
      title: "Notes Studio",
      description: "Organized subject notes and projects with smart categorization and easy sharing capabilities.",
      gradient: "from-blue-50 to-purple-50"
    },
    {
      icon: "💻",
      title: "Project Hub", 
      description: "Work on real-world tasks from 1st year with guided mentorship and industry collaboration.",
      gradient: "from-purple-50 to-pink-50"
    },
    {
      icon: "🎯",
      title: "Skill Tracks",
      description: "Guided learning paths from zero to hero with personalized recommendations and progress tracking.",
      gradient: "from-green-50 to-blue-50"
    },
    {
      icon: "🏢",
      title: "Company Connect",
      description: "Real-time updates, internship opportunities, and coding challenges from top companies.",
      gradient: "from-orange-50 to-red-50"
    },
    {
      icon: "💬",
      title: "Idea Pitch",
      description: "Pitch innovative ideas to companies and mentors, get funding and guidance for your projects.",
      gradient: "from-pink-50 to-purple-50"
    },
    {
      icon: "📊",
      title: "Dashboard",
      description: "Track your growth, skills, achievements, and career progress with detailed analytics.",
      gradient: "from-teal-50 to-green-50"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      university: "Stanford University",
      content: "CampusOS helped me land my dream internship at Google! The project-based learning and company connections were game-changers.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    },
    {
      name: "Alex Rodriguez", 
      university: "MIT",
      content: "The skill tracks are incredibly well-structured. I went from zero coding knowledge to building full-stack applications in just one semester.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    },
    {
      name: "Emma Thompson",
      university: "UC Berkeley", 
      content: "The company connect feature is amazing! I got direct feedback from industry mentors and secured multiple interview opportunities.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
    }
  ];

  const industryUpdates = [
    "🚀 Google just posted 50 new SWE intern positions",
    "💡 Microsoft hackathon registration now open", 
    "🎯 Amazon hiring for cloud computing roles",
    "🔥 Apple design challenge accepting submissions",
    "💻 Meta seeking AI/ML interns for summer 2024",
    "🌟 Tesla opens applications for engineering program"
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">
                CampusOS
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-gray-700 hover:text-brand-blue px-3 py-2 text-sm font-medium transition-colors"
                >
                  Features
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-700 hover:text-brand-blue px-3 py-2 text-sm font-medium transition-colors"
                >
                  About
                </button>
                <Button className="bg-gradient-to-r from-brand-blue to-brand-purple text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-300">
                  Login
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-brand-blue"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                <button
                  onClick={() => scrollToSection('features')}
                  className="text-gray-700 hover:text-brand-blue block px-3 py-2 text-base font-medium w-full text-left"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-700 hover:text-brand-blue block px-3 py-2 text-base font-medium w-full text-left"
                >
                  About
                </button>
                <Button className="bg-gradient-to-r from-brand-blue to-brand-purple text-white mx-3 mt-2">
                  Login
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              <span className="block">Learn. Build.</span>
              <span className="block bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Connect.</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              CampusOS helps students gain practical skills, build projects, and connect with companies from day one in college.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-gradient-to-r from-brand-blue to-brand-purple text-white px-8 py-4 rounded-xl text-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 h-auto">
                Get Started
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-brand-blue hover:text-brand-blue hover:shadow-lg transition-all duration-300 h-auto"
              >
                Explore Features
              </Button>
            </div>
          </div>
        </div>
        
        {/* Floating elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 animate-float-delay-1"></div>
        <div className="absolute top-1/2 right-20 w-12 h-12 bg-gradient-to-br from-blue-300 to-purple-400 rounded-full opacity-20 animate-float-delay-2"></div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Succeed</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and resources designed specifically for ambitious college students
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className={`bg-gradient-to-br ${feature.gradient} p-8 rounded-2xl hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer border border-gray-100`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in just four simple steps and transform your college experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Sign Up", description: "Create your student profile and tell us about your interests and goals.", gradient: "from-blue-500 to-purple-600" },
              { step: 2, title: "Choose Skill Track", description: "Select from various learning paths tailored to your career aspirations.", gradient: "from-purple-500 to-pink-600" },
              { step: 3, title: "Learn & Build", description: "Access resources, complete projects, and build your portfolio with real work.", gradient: "from-green-500 to-blue-600" },
              { step: 4, title: "Connect with Companies", description: "Showcase your work and connect directly with hiring companies and mentors.", gradient: "from-orange-500 to-red-600" }
            ].map((item) => (
              <div key={item.step} className="text-center group">
                <div className={`bg-gradient-to-br ${item.gradient} text-white w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Industry Updates */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Live <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Industry Updates</span>
            </h2>
            <p className="text-xl text-gray-600">Stay updated with the latest opportunities and industry trends</p>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 overflow-hidden mb-8">
            <div className="animate-scroll whitespace-nowrap">
              {industryUpdates.map((update, index) => (
                <span key={index} className="inline-block mx-8 text-gray-700">{update}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-blue-50 p-6 rounded-xl border border-blue-100">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full mr-3"></div>
                <span className="font-semibold text-gray-900">TechCorp</span>
                <span className="ml-auto text-sm text-gray-500">2h ago</span>
              </div>
              <p className="text-gray-700">New internship program for CS students. Apply by March 15th.</p>
            </Card>

            <Card className="bg-purple-50 p-6 rounded-xl border border-purple-100">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-purple-500 rounded-full mr-3"></div>
                <span className="font-semibold text-gray-900">StartupXYZ</span>
                <span className="ml-auto text-sm text-gray-500">4h ago</span>
              </div>
              <p className="text-gray-700">Looking for frontend developers to join our team. Remote friendly!</p>
            </Card>

            <Card className="bg-green-50 p-6 rounded-xl border border-green-100">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full mr-3"></div>
                <span className="font-semibold text-gray-900">InnovateLab</span>
                <span className="ml-auto text-sm text-gray-500">6h ago</span>
              </div>
              <p className="text-gray-700">Hackathon winners get direct interview opportunity. Register now!</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What Students <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Say</span>
            </h2>
            <p className="text-xl text-gray-600">Real stories from students who transformed their college experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4 object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.university}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">{testimonial.content}</p>
                <div className="flex text-yellow-400 mt-4">
                  <span>⭐⭐⭐⭐⭐</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                CampusOS
              </div>
              <p className="text-gray-400 mb-4">
                Built for students, mentors & companies 🚀
              </p>
              <p className="text-gray-500 text-sm">
                Empowering the next generation of innovators through practical learning and industry connections.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 CampusOS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
