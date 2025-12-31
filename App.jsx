import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Code, 
  Shield, 
  BarChart3, 
  Hotel, 
  GraduationCap,
  Users,
  Globe,
  Star,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  ChevronRight,
  Play,
  CheckCircle
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Testimonials data
  const testimonials = [
    {
      name: "Amina Okafor",
      role: "Software Engineer, Andela",
      content: "Jascube's cybersecurity training transformed my career. The hands-on labs and expert instructors made complex concepts accessible.",
      rating: 5
    },
    {
      name: "David Mensah",
      role: "CTO, AfriFinTech",
      content: "Their fintech solution reduced our transaction processing time by 70%. Professional, reliable, and deeply knowledgeable.",
      rating: 5
    },
    {
      name: "Chioma Nwosu",
      role: "Hospital Administrator",
      content: "The hospitality management system streamlined our operations. Patient check-ins are now 3x faster with zero errors.",
      rating: 5
    }
  ];

  // Services data
  const services = [
    {
      icon: GraduationCap,
      title: "Education & IT Training",
      description: "Hands-on tech programs for beginners to professionals"
    },
    {
      icon: Code,
      title: "Software Development",
      description: "Custom applications built for African business needs"
    },
    {
      icon: Shield,
      title: "Cybersecurity Services",
      description: "Protect your digital assets with enterprise-grade security"
    },
    {
      icon: BarChart3,
      title: "Data Analysis Solutions",
      description: "Transform data into actionable business intelligence"
    },
    {
      icon: Hotel,
      title: "Hotel & Hospitality Systems",
      description: "Integrated management solutions for the hospitality industry"
    },
    {
      icon: Globe,
      title: "Fintech Solutions",
      description: "Secure, compliant financial technology platforms"
    }
  ];

  // Training programs
  const programs = [
    {
      title: "Full-Stack Development",
      duration: "12 Weeks",
      mode: "Online & Physical",
      level: "Intermediate",
      price: "₦150,000"
    },
    {
      title: "Cybersecurity Bootcamp",
      duration: "8 Weeks",
      mode: "Physical",
      level: "Advanced",
      price: "₦200,000"
    },
    {
      title: "Data Science Fundamentals",
      duration: "10 Weeks",
      mode: "Online",
      level: "Beginner",
      price: "₦120,000"
    }
  ];

  // Portfolio items
  const portfolio = [
    {
      title: "AfriPay Gateway",
      client: "Pan-African Fintech",
      sector: "Fintech",
      description: "Secure payment processing for 500k+ users"
    },
    {
      title: "HotelEase System",
      client: "Lagos Grand Hotels",
      sector: "Hospitality",
      description: "Integrated booking and management platform"
    },
    {
      title: "EduTech Portal",
      client: "Nigerian University Network",
      sector: "Education",
      description: "LMS for 25+ universities across West Africa"
    }
  ];

  // Blog posts
  const blogPosts = [
    {
      title: "Why Cybersecurity is Critical for African SMEs",
      date: "Jan 15, 2026",
      excerpt: "As digital adoption accelerates, security threats evolve. Here's how to stay protected..."
    },
    {
      title: "The Future of Fintech in West Africa",
      date: "Dec 28, 2025",
      excerpt: "Mobile money, blockchain, and regulatory frameworks shaping the next decade..."
    },
    {
      title: "From Student to Developer: Success Stories",
      date: "Dec 10, 2025",
      excerpt: "How our graduates are building solutions for local challenges..."
    }
  ];

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-900 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">J</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">Jascube</span>
            <span className="text-blue-700 font-bold">Technologies</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Services', 'Training', 'Portfolio', 'Blog'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-gray-700 hover:text-blue-700 font-medium transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <a 
              href="#contact" 
              className="hidden md:inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Contact Us
            </a>
            
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {['Home', 'About', 'Services', 'Training', 'Portfolio', 'Blog', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-gray-700 hover:text-blue-700 font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="#contact" 
                className="bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl text-center"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080/1e3a8a/ffffff?text=Tech+Network')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6">
              Building Skills. <span className="text-blue-700">Securing Systems.</span> <br />
              <span className="text-blue-800">Powering the Future.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto">
              African-led technology solutions for education, enterprise, and digital transformation — 
              practical, secure, and built for impact.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
              <button className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center">
                Get Started
                <ChevronRight className="ml-2 h-5 w-5" />
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 font-bold py-4 px-8 rounded-xl text-lg border-2 border-gray-200 transition-all duration-300 shadow-md hover:shadow-lg">
                Contact Us
              </button>
            </div>
          </div>
          
          {/* Decorative tech elements */}
          <div className="hidden md:block absolute top-20 left-10 w-32 h-32 bg-blue-800 rounded-full opacity-10"></div>
          <div className="hidden md:block absolute bottom-20 right-10 w-40 h-40 bg-blue-700 rounded-full opacity-10"></div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p className="text-xl text-gray-600">
              Comprehensive technology solutions designed for African businesses and institutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="group bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:border-blue-200"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:from-blue-700 group-hover:to-blue-500 transition-all duration-500">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button className="inline-flex items-center text-blue-700 font-semibold text-lg hover:text-blue-800 transition-colors duration-300">
              Explore All Services
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Training Highlight */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">From Novice to Expert</h2>
              <p className="text-xl opacity-90 mb-8 max-w-2xl">
                Our industry-aligned training programs bridge the skills gap with practical, hands-on learning experiences.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "✅ Certified industry experts as instructors",
                  "✅ Real-world projects and case studies",
                  "✅ Job placement support and career coaching",
                  "✅ Flexible learning: online and physical options"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="h-6 w-6 text-blue-300 mt-1 flex-shrink-0" />
                    <span className="ml-3 text-lg">{item}</span>
                  </div>
                ))}
              </div>
              
              <button className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                Enroll Now
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <GraduationCap className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">2,500+</h3>
                  <p className="opacity-80">Students Trained</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-600 rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-500 rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Choose Jascube?</h2>
            <p className="text-xl text-gray-600">
              We combine global expertise with local understanding to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: GraduationCap, title: "Practical Training", desc: "Learn by doing with real projects" },
              { icon: Users, title: "Industry Experts", desc: "Instructors with 10+ years experience" },
              { icon: Shield, title: "Secure Systems", desc: "Enterprise-grade security standards" },
              { icon: Globe, title: "Local & Global Reach", desc: "Solutions for African markets with global standards" }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-600">
              See how we've helped businesses and institutions transform with technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolio.map((project, index) => (
              <div key={index} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500">
                <div className="h-48 bg-gradient-to-r from-blue-800 to-blue-700"></div>
                <div className="p-6">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mb-3">
                    {project.sector}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-3">{project.client}</p>
                  <p className="text-gray-700 mb-4">{project.description}</p>
                  <button className="text-blue-700 font-medium hover:text-blue-800 flex items-center">
                    Read Case Study
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="inline-flex items-center text-blue-700 font-semibold text-lg hover:text-blue-800 transition-colors duration-300">
              View Full Portfolio
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-600">
              Trusted by students, startups, and enterprises across Africa
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-700 rounded-bl-full opacity-10"></div>
              
              <div className="text-center">
                <div className="flex justify-center mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-blue-400 fill-current" />
                  ))}
                </div>
                
                <blockquote className="text-2xl md:text-3xl font-medium text-gray-900 mb-8 leading-relaxed">
                  "{testimonials[activeTestimonial].content}"
                </blockquote>
                
                <div className="flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-800 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                    {testimonials[activeTestimonial].name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-lg text-gray-900">
                      {testimonials[activeTestimonial].name}
                    </div>
                    <div className="text-gray-600">
                      {testimonials[activeTestimonial].role}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center mt-8 space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === activeTestimonial ? 'bg-blue-700' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section id="blog" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Insights & Resources</h2>
            <p className="text-xl text-gray-600">
              Latest articles, tutorials, and industry insights from our experts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500">
                <div className="h-48 bg-gradient-to-r from-blue-700 to-blue-600"></div>
                <div className="p-6">
                  <div className="text-blue-700 text-sm font-semibold mb-2">{post.date}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <button className="text-blue-700 font-medium hover:text-blue-800 flex items-center">
                    Read Article
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="inline-flex items-center text-blue-700 font-semibold text-lg hover:text-blue-800 transition-colors duration-300">
              View All Articles
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section id="training" className="py-20 bg-gradient-to-r from-blue-800 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Training Programs</h2>
            <p className="text-xl opacity-90">
              Transform your career with our industry-leading technology programs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/20 transition-all duration-500">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{program.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="opacity-80">Duration:</span>
                    <span className="font-medium">{program.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="opacity-80">Mode:</span>
                    <span className="font-medium">{program.mode}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="opacity-80">Level:</span>
                    <span className="font-medium">{program.level}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="opacity-80">Price:</span>
                    <span className="font-bold text-blue-300">{program.price}</span>
                  </div>
                </div>
                
                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to grow with technology?</h2>
            <p className="text-xl opacity-90 mb-10">
              Let's build your future — together. Contact us today for a free consultation.
            </p>
            <button className="bg-white text-blue-800 hover:bg-gray-100 font-bold py-4 px-10 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
              Talk to Us Today
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get in Touch</h2>
            <p className="text-xl text-gray-600">
              We'd love to hear from you. Reach out for inquiries, partnerships, or just to say hello!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-blue-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Service Interest</label>
                  <select className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Education & IT Training</option>
                    <option>Software Development</option>
                    <option>Cybersecurity Services</option>
                    <option>Fintech Solutions</option>
                    <option>Hotel & Hospitality Systems</option>
                    <option>Data Analysis Solutions</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Message</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 border border-blue-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-blue-700 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <h4 className="font-bold text-gray-900">Headquarters</h4>
                      <p className="text-gray-600">Victoria Island, Lagos, Nigeria</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-blue-700 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <h4 className="font-bold text-gray-900">Phone</h4>
                      <p className="text-gray-600">+234 800 527 2823</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-blue-700 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <h4 className="font-bold text-gray-900">Email</h4>
                      <p className="text-gray-600">hello@jascube.tech</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <MessageCircle className="h-6 w-6 text-blue-700 mt-1 flex-shrink-0" />
                    <div className="ml-4">
                      <h4 className="font-bold text-gray-900">WhatsApp</h4>
                      <p className="text-gray-600">+234 800 527 2823 (24/7)</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 p-4 bg-white rounded-2xl">
                  <h4 className="font-bold text-gray-900 mb-2">Business Hours</h4>
                  <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Saturday: 10:00 AM - 2:00 PM</p>
                  <p className="text-gray-600">Sunday: Closed</p>
                </div>
              </div>
              
              <div className="bg-blue-100 rounded-2xl overflow-hidden h-64">
                {/* Placeholder for map - in production, use Google Maps embed */}
                <div className="w-full h-full bg-gradient-to-r from-blue-300 to-blue-400 flex items-center justify-center text-white">
                  <div className="text-center">
                    <MapPin className="h-12 w-12 mx-auto mb-4" />
                    <p className="text-xl font-bold">Interactive Map</p>
                    <p className="opacity-90">Victoria Island, Lagos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-800 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">J</span>
                </div>
                <span className="text-2xl font-bold">Jascube<span className="text-blue-400">Tech</span></span>
              </div>
              <p className="text-gray-400 mb-6 max-w-xs">
                African-led technology solutions for education, enterprise, and digital transformation.
              </p>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                  <a 
                    key={social}
                    href="#" 
                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="w-4 h-4 bg-white rounded"></div>
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {['Home', 'About Us', 'Services', 'Training', 'Portfolio', 'Blog', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-white transition-colors duration-300">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Our Services</h3>
              <ul className="space-y-3">
                {services.slice(0, 4).map((service, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Newsletter</h3>
              <p className="text-gray-400 mb-4">
                Subscribe to get the latest tech insights and updates.
              </p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="px-4 py-3 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-600 w-full"
                />
                <button className="bg-blue-700 hover:bg-blue-600 px-4 rounded-r-lg transition-colors duration-300">
                  <Play className="h-5 w-5 rotate-90 text-white" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500">
            <p>© 2026 Jascube Technologies. Empowering Africa's digital future.</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/2347089322491" 
        className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 z-50 md:hidden"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-8 w-8 text-white" />
      </a>
    </div>
  );
};

export default App;
