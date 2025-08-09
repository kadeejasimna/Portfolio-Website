import { Mail, Github, Linkedin, Twitter, MapPin, Calendar, ExternalLink, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"

// Profile Section Component
export function ProfileSection() {
  return (
    <div className="space-y-6 lg:space-y-8 animate-in fade-in duration-700">
      {/* Profile Image */}
      <div className="flex justify-center">
        <div className="relative group">
          <div className="w-28 h-28 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <span className="text-2xl lg:text-3xl font-bold text-white">KS</span>
          </div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 lg:w-8 lg:h-8 bg-green-500 rounded-full border-3 lg:border-4 border-background animate-pulse"></div>
        </div>
      </div>

      {/* Name and Title */}
      <div className="text-center space-y-3">
        <h1 className="text-xl lg:text-2xl xl:text-3xl font-bold font-display tracking-tight">KADEEJA SIMNA</h1>
        <p className="text-muted-foreground text-sm lg:text-base"></p>
        <div className="flex items-center justify-center gap-1 text-xs lg:text-sm text-muted-foreground">
          <MapPin className="w-3 h-3" />
          <span>San Francisco, CA</span>
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-3">
        <p className="text-xs lg:text-sm leading-relaxed text-muted-foreground text-center lg:text-left">
          Passionate developer with 5+ years of experience creating beautiful, functional web applications. 
          I love turning complex problems into simple, elegant solutions.
        </p>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-2">
        {[
          { icon: Github, href: "#", label: "GitHub" },
          { icon: Linkedin, href: "#", label: "LinkedIn" },
          { icon: Twitter, href: "#", label: "Twitter" },
          { icon: Mail, href: "#", label: "Email" }
        ].map(({ icon: Icon, href, label }, index) => (
          <Button 
            key={label}
            variant="ghost" 
            size="sm" 
            className="w-8 h-8 lg:w-9 lg:h-9 p-0 hover:bg-gold-100 dark:hover:bg-gold-900 hover:text-gold-600 dark:hover:text-gold-400 transition-all duration-200 hover:scale-110"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <Icon className="w-3 h-3 lg:w-4 lg:h-4" />
            <span className="sr-only">{label}</span>
          </Button>
        ))}
      </div>

      {/* Contact Button */}
      <Button className="w-full bg-gold-500 hover:bg-gold-600 text-white transition-all duration-200 hover:shadow-lg transform hover:scale-[1.02] text-sm lg:text-base">
        Get In Touch
      </Button>
    </div>
  )
}

// About Section Component
export function AboutSection() {
  return (
    <section id="about" className="space-y-6 lg:space-y-8 animate-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold font-display tracking-tight">About Me</h2>
        <div className="w-12 h-1 bg-gold-500 rounded-full"></div>
      </div>
      <div className="space-y-4 lg:space-y-6 text-muted-foreground">
        <p className="text-sm lg:text-base leading-relaxed">
          I'm a passionate full-stack developer with over 5 years of experience in creating 
          digital experiences that are not only functional but also beautiful and intuitive.
        </p>
        <p className="text-sm lg:text-base leading-relaxed">
          My journey started with a Computer Science degree, but my real education came from 
          countless hours of building, breaking, and rebuilding applications. I believe in 
          writing clean, maintainable code and staying up-to-date with the latest technologies.
        </p>
        <p className="text-sm lg:text-base leading-relaxed">
          When I'm not coding, you'll find me exploring new coffee shops, hiking, or 
          contributing to open-source projects that make the web a better place.
        </p>
      </div>
    </section>
  )
}

// Skills Section Component
export function SkillsSection() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  
  const skills = [
    { 
      category: "Frontend", 
      items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vue.js", "Svelte", "Figma"], 
      color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" 
    },
    { 
      category: "Backend", 
      items: ["Node.js", "Python", "PostgreSQL", "MongoDB", "Express", "Django", "Redis"], 
      color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
    },
    { 
      category: "Tools & Cloud", 
      items: ["Git", "Docker", "AWS", "Vercel", "Linear", "Kubernetes", "CI/CD"], 
      color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" 
    },
  ]

  return (
    <section id="skills" className="space-y-6 lg:space-y-8 animate-in slide-in-from-bottom-4 duration-700 delay-150">
      <div className="space-y-2">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold font-display tracking-tight">Skills</h2>
        <div className="w-12 h-1 bg-gold-500 rounded-full"></div>
      </div>
      <div className="grid gap-4 lg:gap-6">
        {skills.map((skillGroup, groupIndex) => (
          <Card key={skillGroup.category} className="overflow-hidden transition-all duration-300 hover:shadow-lg border-l-4 border-l-gold-500">
            <CardHeader 
              className="cursor-pointer"
              onClick={() => setExpandedCategory(expandedCategory === skillGroup.category ? null : skillGroup.category)}
            >
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg lg:text-xl font-semibold">{skillGroup.category}</CardTitle>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 lg:hidden ${expandedCategory === skillGroup.category ? 'rotate-180' : ''}`} />
              </div>
            </CardHeader>
            <CardContent className={`space-y-3 ${expandedCategory === skillGroup.category || expandedCategory === null ? 'block' : 'hidden lg:block'}`}>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    className={`text-xs lg:text-sm transition-all duration-200 hover:scale-105 ${skillGroup.color}`}
                    style={{ animationDelay: `${groupIndex * 200 + index * 50}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

// Projects Section Component
export function ProjectsSection() {
  const projects = [
    {
      title: "E-commerce Platform",
      description: "A full-stack e-commerce solution built with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and admin dashboard.",
      image: "/placeholder.svg",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
    {
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, file sharing, and team collaboration features.",
      image: "/placeholder.svg",
      tags: ["Vue.js", "Express", "Socket.io", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Weather Dashboard",
      description: "A beautiful weather dashboard that displays current conditions and forecasts with interactive charts and maps.",
      image: "/placeholder.svg",
      tags: ["React", "D3.js", "Weather API", "Tailwind"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    },
    {
      title: "Portfolio Website",
      description: "A responsive portfolio website built with modern web technologies, featuring dark mode and smooth animations.",
      image: "/placeholder.svg",
      tags: ["React", "Tailwind", "Framer Motion", "TypeScript"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ]

  return (
    <section id="projects" className="space-y-6 lg:space-y-8 animate-in slide-in-from-bottom-4 duration-700 delay-300">
      <div className="space-y-2">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold font-display tracking-tight">Projects</h2>
        <div className="w-12 h-1 bg-gold-500 rounded-full"></div>
      </div>
      <div className="grid gap-6 lg:gap-8">
        {/* Featured Project */}
        {projects.filter(p => p.featured).map((project, index) => (
          <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-xl group border-l-4 border-l-gold-500">
            <div className="lg:flex">
              <div className="lg:w-1/2">
                <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  <span className="text-muted-foreground text-sm lg:text-base">Featured Project Image</span>
                </div>
              </div>
              <div className="lg:w-1/2 p-4 lg:p-6 flex flex-col justify-center">
                <CardHeader className="p-0 space-y-2 lg:space-y-3">
                  <Badge className="w-fit bg-gold-100 text-gold-800 dark:bg-gold-900 dark:text-gold-200">Featured</Badge>
                  <CardTitle className="text-lg lg:text-xl xl:text-2xl">{project.title}</CardTitle>
                  <CardDescription className="text-sm lg:text-base">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-0 mt-4 space-y-4">
                  <div className="flex flex-wrap gap-1 lg:gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2 lg:gap-3">
                    <Button size="sm" className="bg-gold-500 hover:bg-gold-600 text-xs lg:text-sm">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Live Demo
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs lg:text-sm">
                      <Github className="w-3 h-3 mr-1" />
                      Code
                    </Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}

        {/* Regular Projects Grid */}
        <div className="grid gap-4 lg:gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {projects.filter(p => !p.featured).map((project, index) => (
            <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg group hover:-translate-y-1">
              <div className="aspect-video bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <span className="text-muted-foreground text-xs lg:text-sm">Project Image</span>
              </div>
              <CardHeader className="space-y-2">
                <CardTitle className="text-base lg:text-lg">{project.title}</CardTitle>
                <CardDescription className="text-xs lg:text-sm line-clamp-3">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 lg:space-y-4">
                <div className="flex flex-wrap gap-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {project.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs">+{project.tags.length - 3}</Badge>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-gold-500 hover:bg-gold-600 flex-1 text-xs">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Demo
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs">
                    <Github className="w-3 h-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section Component
export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact" className="space-y-6 lg:space-y-8 animate-in slide-in-from-bottom-4 duration-700 delay-500">
      <div className="space-y-2">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold font-display tracking-tight">Get In Touch</h2>
        <div className="w-12 h-1 bg-gold-500 rounded-full"></div>
      </div>
      
      <div className="grid gap-6 lg:gap-8 lg:grid-cols-2">
        <div className="space-y-4 lg:space-y-6">
          <p className="text-sm lg:text-base text-muted-foreground leading-relaxed">
            I'm always interested in hearing about new opportunities and interesting projects. 
            Let's connect and see how we can work together!
          </p>
          
          <div className="space-y-3 lg:space-y-4">
            <div className="flex items-center gap-3 text-sm lg:text-base">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gold-100 dark:bg-gold-900 rounded-full flex items-center justify-center">
                <Mail className="w-4 h-4 text-gold-600 dark:text-gold-400" />
              </div>
              <span>john@example.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm lg:text-base">
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gold-100 dark:bg-gold-900 rounded-full flex items-center justify-center">
                <MapPin className="w-4 h-4 text-gold-600 dark:text-gold-400" />
              </div>
              <span>San Francisco, CA</span>
            </div>
          </div>
        </div>

        <Card className="border-l-4 border-l-gold-500">
          <CardHeader>
            <CardTitle className="text-lg lg:text-xl">Send me a message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input 
                  id="name" 
                  name="name"
                  type="text" 
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 lg:px-4 lg:py-3 rounded-md border border-input bg-background text-sm lg:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input 
                  id="email" 
                  name="email"
                  type="email" 
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 lg:px-4 lg:py-3 rounded-md border border-input bg-background text-sm lg:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={4}
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 lg:px-4 lg:py-3 rounded-md border border-input bg-background text-sm lg:text-base resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent"
                />
              </div>
              <Button 
                type="submit"
                className="w-full bg-gold-500 hover:bg-gold-600 transition-all duration-200 hover:shadow-lg transform hover:scale-[1.02] text-sm lg:text-base"
              >
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
