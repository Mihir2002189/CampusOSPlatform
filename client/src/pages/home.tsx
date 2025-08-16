import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Menu, X, Mail, Linkedin, Twitter, Github, MapPin, Phone, Send } from "lucide-react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [email, setEmail] = useState("");

  const features = [
    {
      icon: "📒",
      title: "Notes Studio",
      description: "Organize subject notes & projects.",
      gradient: "from-blue-50 to-purple-50"
    },
    {
      icon: "💻",
      title: "Project Hub", 
      description: "Work on real-world tasks from 1st year.",
      gradient: "from-purple-50 to-pink-50"
    },
    {
      icon: "🎯",
      title: "Skill Tracks",
      description: "Guided learning paths, zero to hero.",
      gradient: "from-green-50 to-blue-50"
    },
    {
      icon: "🏢",
      title: "Company Connect",
      description: "Industry updates, internships, challenges.",
      gradient: "from-orange-50 to-red-50"
    },
    {
      icon: "💬",
      title: "Idea Pitch",
      description: "Pitch ideas directly to mentors & companies.",
      gradient: "from-pink-50 to-purple-50"
    },
    {
      icon: "📊",
      title: "Dashboard",
      description: "Track growth, skills, badges, and achievements.",
      gradient: "from-teal-50 to-green-50"
    }
  ];

  const badges = [
    { name: "First Project", icon: "🏆", color: "from-yellow-400 to-orange-500", level: "Bronze" },
    { name: "Code Master", icon: "💻", color: "from-blue-400 to-purple-500", level: "Silver" },
    { name: "Team Player", icon: "🤝", color: "from-green-400 to-teal-500", level: "Gold" },
    { name: "Innovator", icon: "💡", color: "from-purple-400 to-pink-500", level: "Platinum" },
    { name: "Mentor", icon: "🎓", color: "from-indigo-400 to-purple-500", level: "Diamond" },
    { name: "Industry Ready", icon: "🚀", color: "from-red-400 to-pink-500", level: "Master" }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      university: "Stanford University",
      content: "CampusOS helped me land my dream internship at Google! The project-based learning and company connections were game-changers.",
      type: "student"
    },
    {
      name: "Alex Rodriguez", 
      university: "MIT",
      content: "The skill tracks are incredibly well-structured. I went from zero coding knowledge to building full-stack applications in just one semester.",
      type: "student"
    },
    {
      name: "Dr. Jennifer Liu",
      university: "Tech Mentor",
      content: "CampusOS bridges the gap between academic learning and industry needs. I've seen remarkable growth in students using this platform.",
      type: "mentor"
    },
    {
      name: "Michael Johnson",
      university: "StartupCorp CEO",
      content: "We've hired 5 amazing interns through CampusOS. The quality of projects and skills these students showcase is impressive.",
      type: "company"
    }
  ];

  const industryUpdates = [
    "🚀 Google just posted 50 new SWE intern positions",
    "💡 Microsoft hackathon registration now open", 
    "🎯 Amazon hiring for cloud computing roles",
    "🔥 Apple design challenge accepting submissions",
    "💻 Meta seeking AI/ML interns for summer 2025",
    "🌟 Tesla opens applications for engineering program",
    "⚡ Netflix seeking data science interns",
    "🎨 Adobe looking for UX design students"
  ];

  const companyLogos = [
    { name: "Google", color: "text-blue-600" },
    { name: "Microsoft", color: "text-blue-500" },
    { name: "Apple", color: "text-gray-700" },
    { name: "Meta", color: "text-blue-600" },
    { name: "Netflix", color: "text-red-600" },
    { name: "Adobe", color: "text-red-500" },
    { name: "Tesla", color: "text-red-500" },
    { name: "Amazon", color: "text-orange-500" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email,
          preferences: ['industry_updates', 'company_news'] 
        }),
      });

      if (response.ok) {
        setEmail('');
        alert('Successfully subscribed to our newsletter!');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to subscribe to newsletter');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      alert('Failed to subscribe to newsletter');
    }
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
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-gray-700 hover:text-brand-blue px-3 py-2 text-sm font-medium transition-colors"
                >
                  How It Works
                </button>
                <button 
                  onClick={() => scrollToSection('updates')}
                  className="text-gray-700 hover:text-brand-blue px-3 py-2 text-sm font-medium transition-colors"
                >
                  Updates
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
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-gray-700 hover:text-brand-blue block px-3 py-2 text-base font-medium w-full text-left"
                >
                  How It Works
                </button>
                <button
                  onClick={() => scrollToSection('updates')}
                  className="text-gray-700 hover:text-brand-blue block px-3 py-2 text-base font-medium w-full text-left"
                >
                  Updates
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
                Get Started Free
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-xl text-lg font-semibold hover:bg-brand-blue hover:text-white hover:shadow-lg transition-all duration-300 h-auto"
              >
                For Companies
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

      {/* Industry Updates & Newsletter */}
      <section id="updates" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Industry <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Updates</span>
            </h2>
            <p className="text-xl text-gray-600">Stay updated with the latest opportunities and trends</p>
          </div>

          {/* Scrolling News Ticker */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 overflow-hidden mb-12">
            <div className="animate-scroll whitespace-nowrap">
              {industryUpdates.map((update, index) => (
                <span key={index} className="inline-block mx-8 text-gray-700 font-medium">{update}</span>
              ))}
            </div>
          </div>

          {/* Newsletter & Company Logos */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Newsletter Signup */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Stay in the Loop</h3>
              <p className="text-gray-600 mb-6">Get weekly updates on new opportunities, company challenges, and industry insights.</p>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                  required
                />
                <Button type="submit" className="bg-gradient-to-r from-brand-blue to-brand-purple text-white px-6 hover:shadow-lg transition-all duration-300">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>

            {/* Company Logos */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Partnered Companies</h3>
              <div className="grid grid-cols-4 gap-6 items-center justify-items-center">
                {companyLogos.map((company, index) => (
                  <div key={index} className={`${company.color} text-lg font-bold hover:scale-110 transition-transform duration-300 cursor-pointer`}>
                    {company.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Your Personal <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Dashboard</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Track your progress, showcase achievements, and monitor your skill development
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 text-center">
                <div className="text-3xl font-bold text-brand-blue mb-2">15</div>
                <div className="text-gray-600">Projects Completed</div>
              </Card>
              <Card className="bg-gradient-to-br from-green-50 to-blue-50 p-6 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">8</div>
                <div className="text-gray-600">Skills Mastered</div>
              </Card>
              <Card className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
                <div className="text-gray-600">Company Connections</div>
              </Card>
            </div>
            
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Achievements</h3>
              <div className="flex justify-center space-x-4">
                <div className="bg-yellow-100 p-3 rounded-full">🏆</div>
                <div className="bg-blue-100 p-3 rounded-full">💻</div>
                <div className="bg-green-100 p-3 rounded-full">🎯</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gamification Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Earn <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Badges & Rewards</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Level up your skills and unlock achievements as you progress through your learning journey
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {badges.map((badge, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className={`bg-gradient-to-br ${badge.color} w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-3`}>
                  {badge.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{badge.name}</h4>
                <p className="text-sm text-gray-500">{badge.level}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Success <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="text-xl text-gray-600">Real feedback from students, mentors, and companies</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className={`w-3 h-3 rounded-full mb-4 ${
                  testimonial.type === 'student' ? 'bg-blue-500' : 
                  testimonial.type === 'mentor' ? 'bg-green-500' : 'bg-purple-500'
                }`}></div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.university}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-brand-blue to-brand-purple">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Start your journey with CampusOS today 🚀
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already building their future with practical skills and real-world projects
          </p>
          <Button className="bg-white text-brand-blue px-10 py-4 rounded-xl text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 h-auto">
            Join Free
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
                CampusOS
              </div>
              <p className="text-gray-400 mb-4">Built for students, mentors & companies 🚀</p>
              <div className="flex space-x-4">
                <Linkedin className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
                <Twitter className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
                <Github className="h-5 w-5 text-gray-400 hover:text-blue-400 cursor-pointer transition-colors" />
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Skill Tracks</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CampusOS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
