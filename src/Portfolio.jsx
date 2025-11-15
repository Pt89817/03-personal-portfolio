import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Github, Linkedin, ExternalLink, Code, Briefcase, User, BookOpen, MessageSquare } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack online shopping platform with payment integration, cart management, and admin dashboard.",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      link: "#"
    },
    {
      title: "AI Task Manager",
      description: "Smart task management app using AI to prioritize tasks and provide productivity insights.",
      tech: ["Next.js", "TypeScript", "OpenAI API", "Tailwind"],
      link: "#"
    },
    {
      title: "Real-Time Chat App",
      description: "WebSocket-based chat application with rooms, file sharing, and video call features.",
      tech: ["React", "Socket.io", "Express", "WebRTC"],
      link: "#"
    },
    {
      title: "Portfolio Analytics",
      description: "Investment portfolio tracker with real-time stock data and performance analytics.",
      tech: ["Vue.js", "Python", "FastAPI", "Chart.js"],
      link: "#"
    }
  ];

  const skills = [
    { category: "Frontend", items: ["React", "Vue.js", "TypeScript", "Tailwind CSS", "Next.js"] },
    { category: "Backend", items: ["Node.js", "Python", "Express", "FastAPI", "PostgreSQL"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Jest", "Webpack"] },
    { category: "Design", items: ["Figma", "UI/UX", "Responsive Design", "Animation"] }
  ];

  const experience = [
    {
      role: "Senior Full Stack Developer",
      company: "Tech Innovations Inc.",
      period: "2022 - Present",
      description: "Leading development of cloud-based solutions, mentoring junior developers, and architecting scalable applications."
    },
    {
      role: "Frontend Developer",
      company: "Digital Solutions Co.",
      period: "2020 - 2022",
      description: "Built responsive web applications, improved site performance by 40%, and implemented modern UI/UX practices."
    },
    {
      role: "Junior Developer",
      company: "StartUp Labs",
      period: "2019 - 2020",
      description: "Developed features for MVP products, collaborated with cross-functional teams, and gained full-stack expertise."
    }
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-2xl font-bold  from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Portfolio
            </div>

            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors ${activeSection === item ? 'text-cyan-400' : 'text-gray-300 hover:text-white'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-slate-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize block w-full text-left px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-800 rounded-md"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0  from-cyan-500/10 via-transparent to-blue-500/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative text-center px-4 z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className=" from-cyan-400 to-blue-500 bg-clip-text ">Prakash Tiwari</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">Full Stack Developer & Creative Problem Solver</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button onClick={() => scrollToSection('projects')} className="px-8 py-3  from-cyan-500 to-blue-500 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
              View Projects
            </button>
            <button onClick={() => scrollToSection('contact')} className="px-8 py-3 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/10 transition-all">
              Contact Me
            </button>
          </div>
          <div className="flex gap-6 justify-center mt-12">
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Github size={28} /></a>
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Linkedin size={28} /></a>
            <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Mail size={28} /></a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-15 text-center">
            <User className="inline mr-3 text-cyan-400" size={36} />
            About Me
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-50  from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center">
                <img src="/public/Me.jpg" alt="" height={200} width={300} />
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate full-stack developer with over 5 years of experience building modern web applications.
                I specialize in creating elegant, efficient solutions to complex problems.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                My journey in tech started with a curiosity about how things work, and it's evolved into a career
                where I get to build innovative products that make a difference. I love learning new technologies
                and sharing knowledge with the developer community.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-slate-900 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-cyan-400">10+</div>
                  <div className="text-gray-400">Projects Completed</div>
                </div>
                <div className="bg-slate-900 p-4 rounded-lg">
                  <div className="text-3xl font-bold text-cyan-400">No</div>
                  <div className="text-gray-400"> Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <Code className="inline mr-3 text-cyan-400" size={36} />
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillGroup, idx) => (
              <div key={idx} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-cyan-500/50 transition-all">
                <h3 className="text-xl font-bold mb-4 text-cyan-400">{skillGroup.category}</h3>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill, i) => (
                    <li key={i} className="text-gray-300 flex items-center">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <Briefcase className="inline mr-3 text-cyan-400" size={36} />
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-500/50 transition-all group">
                <div className="h-48  from-cyan-500/20 to-blue-500/20 flex items-center justify-center">
                  <Code size={64} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <BookOpen className="inline mr-3 text-cyan-400" size={36} />
            Experience
          </h2>
          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div key={idx} className="relative pl-8 border-l-2 border-cyan-500">
                <div className="absolute w-4 h-4 bg-cyan-500 rounded-full -left-[9px] top-0"></div>
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                  <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                  <div className="text-cyan-400 mb-2">{exp.company}</div>
                  <div className="text-gray-500 text-sm mb-4">{exp.period}</div>
                  <p className="text-gray-300">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <MessageSquare className="inline mr-3 text-cyan-400" size={36} />
            Get In Touch
          </h2>
          <div className="bg-slate-900 p-8 rounded-xl border border-slate-800">
            <p className="text-center text-gray-300 mb-8 text-lg">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <a href="mailto:alex@example.com" className="flex flex-col items-center p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all">
                <Mail size={32} className="text-cyan-400 mb-3" />
                <span className="text-gray-300">Email Me</span>
              </a>
              <a href="#" className="flex flex-col items-center p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all">
                <Linkedin size={32} className="text-cyan-400 mb-3" />
                <span className="text-gray-300">LinkedIn</span>
              </a>
              <a href="#" className="flex flex-col items-center p-6 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all">
                <Github size={32} className="text-cyan-400 mb-3" />
                <span className="text-gray-300">GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2025 Prakash Tiwari. Built with React & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}