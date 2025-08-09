import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Mail, Github, Linkedin, Twitter, MapPin, Calendar, 
  ExternalLink, Download, ChevronRight, Sparkles,
  Code2, Palette, Database, Globe, ArrowUpRight,
  MessageCircle, Send, User, AtSign, FileCode, Terminal, Layout, Server, Cpu,Camera
} from "lucide-react"
import { useState, useEffect } from "react"

export default function Index() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const skills = [
    { name: "HTML", icon: FileCode },           // More suitable for HTML
    { name: "CSS", icon: Layout }, 
    { name: "Python", icon: Database },             // CSS related icon
    { name: "JavaScript", icon: Terminal },
    { name: "SQL", icon: Database },     // JS coding icon
    { name: "Frontend Development", icon: Globe },
    { name: "UI/UX Design", icon: Palette },
    { name: "YOLOv8", icon: Camera } 
   
    
   
];
  const projects = [
    {
      title: "Canfinity",
      description: "Canfinity is a Flutter-based cancer support app that offers mood check-ins, daily trackers, community forums, and real-time chat, backed by a FastAPI–MongoDB backend to provide holistic mental health support for cancer patients.",
      tech: ["Flutter","MongoDB","FastAPI","Figma"],
      githubLink: "https://github.com/kadeejasimna/Canfinity",
      screenshotLink:"https://drive.google.com/drive/folders/1XKIggDFt_AeFM3HukD0hHHCufRzHKjoH?usp=sharing",
      status: "Live",
      year: "2024"
    },
    {
      title: " Lead My Way ",
      description: "Lead My Way is a responsive web app that connects travelers with certified local tour guides, offering guide verification, preference-based matching, and a seamless experience across devices.",
      tech: [" HTML", "CSS", "JavaScript"],
      githubLink: "https://leadmyway.obio.in/",
      screenshotLink:"https://drive.google.com/drive/folders/1qcqEC2dHmsS2jUIgPc9AyqT9HiNLrMJy?usp=sharing",
      status: "Live",
      year: "2023"
    },
    {
      title: "Banana Detection using YOLOv8 ",
      description: "Banana Detection using YOLOv8 is a real-time object detection system built with Python and OpenCV, using a custom-trained YOLOv8 model that achieves 92% accuracy in identifying bananas.",
      tech: ["Python", "YOLOv8", "OpenCV", "Google Colab "],
      githubLink:  "https://github.com/kadeejasimna/banana_detection",
      screenshotLink:"https://drive.google.com/drive/folders/1oAcGPyACAHpZBtZnOX-XCrJPVHEqxsgS?usp=sharing",
      status: "Live",
      year: "2025"
    },
    {
      title: "Walk With Me ",
      description: "Walk With Me is an AI-powered assistive navigation tool for visually impaired users, featuring real-time object detection, color identification for colorblind users, and a QR code-based location guide to help users navigate events safely and independently.",
      tech: ["Flask", "HTML", "CSS", "JavaScript", "OpenCV"],
      githubLink:  "https://github.com/kadeejasimna/WalkWithMe",
      screenshotLink:"https://drive.google.com/drive/folders/1OXcIaGARIn_CzDN6otE3Fp7ulqsq7eZS?usp=sharing",
      status: "Live",
      year: "2025"
    }
  ]

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Cursor follower */}
      <div 
        className="fixed w-6 h-6 bg-accent-500/20 rounded-full pointer-events-none z-50 transition-transform duration-75 ease-out"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
          transform: `scale(${isVisible ? 1 : 0})`
        }}
      />

      {/* Background gradients */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-600/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-accent-400/5 rounded-full blur-2xl animate-bounce-gentle" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-accent-200/20">
        <div className="container max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-accent-500 to-accent-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">KS</span>
              </div>
              <span className="font-display font-semibold text-lg tracking-wide"></span>
            </div>
            <div className="flex items-center space-x-6">
              <a href="#about" className="text-muted-foreground hover:text-accent-500 transition-colors text-sm font-medium">About</a>
              <a href="#skills" className="text-muted-foreground hover:text-accent-500 transition-colors text-sm font-medium">Skills</a>
              <a href="#projects" className="text-muted-foreground hover:text-accent-500 transition-colors text-sm font-medium">Projects</a>
              <a href="#contact" className="text-muted-foreground hover:text-accent-500 transition-colors text-sm font-medium">Contact</a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-8 ${isVisible ? 'animate-in slide-in-from-bottom-4 duration-1000' : 'opacity-0'}`}>
              <div className="space-y-4">
                <div className="flex items-center space-x-2 text-accent-500">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium tracking-wide">ASPIRING COMPUTER SCIENCE ENGINEER</span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold font-display leading-tight tracking-tight">
                  KADEEJA 
                  <span className="block text-accent-500">SIMNA</span>
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                  Creating experiences that inspire, connect, and empower
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
  <Button
    variant="outline"
    className="border-accent-200 text-foreground hover:bg-accent-50 px-8 py-3 rounded-full group"
  >
    <Download className="w-4 h-4 mr-2" />
    Resume
  </Button>
</a>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                {[
                  { icon: Github, href: "https://github.com/kadeejasimna", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/in/kadeeja-simna-76572a34b/", label: "LinkedIn" },
    
                  { icon: Mail, href: "mailto:kadeejasimna@gmail.com", label: "Email" }
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    className="w-10 h-10 rounded-full bg-accent-100/50 hover:bg-accent-500 text-accent-600 hover:text-white transition-all duration-300 flex items-center justify-center group hover:scale-110"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className={`relative ${isVisible ? 'animate-in slide-in-from-bottom-4 duration-1000 delay-300' : ''}`}>
  <div className="relative w-80 h-80 mx-auto">
    {/* Your Image */}
    <img 
      src="/image.png"  // put the image in public/ folder and use relative path
      alt="My Profile"
      className="absolute inset-0 w-full h-full object-cover rounded-full"
    />


    {/* Text on top */}
    <div className="relative w-full h-full flex items-center justify-center">
      <span className="text-6xl font-bold text-white"></span>
    </div>

   {/* Violet circle */}
<div className="absolute -bottom-4 -right-4 w-16 h-16 bg-purple-500 rounded-full border-4 "></div>

  </div>
</div>

          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-display">About Me</h2>
            <div className="w-16 h-1 bg-accent-500 mx-auto rounded-full" />
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                I’m Kadeeja Simna, a confident and creative individual with a passion for designing meaningful and visually appealing experiences. 
                I believe good design is not just about how things look, 
                but also about how they make people feel.
                 Communication is one of my strongest skills,
                  and I enjoy expressing ideas in ways that inspire and connect with others. 
                 </p><p className="text-lg leading-relaxed text-muted-foreground"> Whether it’s collaborating on a project, presenting my work, or sharing ideas, 
                  I approach every opportunity with enthusiasm, clarity, and a positive mindset.
                   I strive to bring creativity, precision, and personality into everything I do.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                
              </p>
            </div>
            
            <Card className="p-10 border-accent-20/20 bg-accent-50/50">
              <div className="space-y-5">
                <h3 className="font-semibold text-lg">Quick Facts</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent-500" />
                    <span>Based in Kochi,Kerala</span>
                  </div>
                  <div className="flex items-center gap-2">
  <span>🎨 Passionate about designing clean, engaging, and user-friendly experiences</span>
</div>
<div className="flex items-center gap-2">
  <span>🗣 Strong communicator and confident presenter</span>
</div>
<div className="flex items-center gap-2">
  <span>💡 Positive, adaptable, and always eager to explore new ideas</span>
</div>

                  <div className="flex items-center gap-2">
                    
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-accent-50/30">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-display">Skills & Expertise</h2>
            <div className="w-16 h-1 bg-accent-500 mx-auto rounded-full" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <Card key={skill.name} className="p-6 border-accent-200/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-accent-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <skill.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{skill.name}</h3>
                    <div className="w-full bg-accent-100 rounded-full h-2">
                      <div 
                        className="bg-accent-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        
                      />
                    </div>
                    <span className="text-sm text-muted-foreground mt-1 block"></span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-display">Projects</h2>
            <div className="w-16 h-1 bg-accent-500 mx-auto rounded-full" />
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={project.title} className="overflow-hidden border-accent-200/20 hover:shadow-xl transition-all duration-500 group hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-accent-100 to-accent-200 flex items-center justify-center">
                    <span className="text-accent-600 font-semibold">Project Preview</span>
                  </div>
                  <Badge className="absolute top-4 right-4 bg-accent-500 text-white">{project.status}</Badge>
                </div>
                
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg group-hover:text-accent-500 transition-colors">{project.title}</h3>
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs border-accent-200">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                 <div className="flex gap-2 pt-2">
  <Button
    size="sm"
    className="bg-accent-500 hover:bg-accent-600 text-white flex-1"
    asChild
  >
    <a href={project.screenshotLink} target="_blank" rel="noopener noreferrer">
      <ExternalLink className="w-3 h-3 mr-1" />
      View Screenshots
    </a>
  </Button>

  <Button
    size="sm"
    variant="outline"
    className="border-accent-200"
    asChild
  >
    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
      <Github className="w-3 h-3" />
    </a>
  </Button>
</div>

                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-accent-50/30">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-display">Let's Work Together</h2>
            <div className="w-16 h-1 bg-accent-500 mx-auto rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
             
            </p>
          </div>
          
          <div className="flex justify-center mt-6">
  <Card className="p-6 border-accent-200/30">
    <div className="flex items-center gap-7">
      <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
        <Mail className="w-5 h-5 text-white" />
      </div>
      <div>
        <h3 className="font-semibold">Email</h3>
        <p className="text-muted-foreground">kadeejasimna@gmail.com</p>
      </div>
    </div>
  </Card>
</div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-accent-200/20">
        <div className="container max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © 2025 Kadeeja Simna
            </p>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground text-sm"></span>
              <div className="flex items-center gap-2">
                <span className="text-accent-500">♥</span>
                <span className="text-muted-foreground text-sm"></span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
