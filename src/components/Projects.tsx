import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Keyper Password Manager",
      description: "A one-stop solution for all your password management needs. It is a web extension that allows you to store, manage, and generate passwords for your accounts and access it across all your devices.",
      image: project1,
      technologies: ["React", "TypeScript", "Django", "PostgreSQL", "AWS"],
      github: "https://github.com/bhaskar-ruthvik/password-manager-api",
      live: "https://chromewebstore.google.com/detail/keyper-password-manager/bpbpgcegcpcnpondhchbnnojedgmedjm?hl=en&pli=1",
      featured: true
    },
    {
      id: 2,
      title: "VocabulaGRE",
      description: "A vocabulary learning app that helps you learn new words and improve your vocabulary.",
      image: project2,
      technologies: ["Next.js", "Firebase", "TypeScript", "Vercel", "Tailwind CSS", "Clerk"],
      category: "Web Application",
      github: "https://github.com/bhaskar-ruthvik/vocabulagre",
      live: "https://social-app-demo.netlify.app",
      featured: true,
      year: "2024"
    },
    {
      id: 3,
      title: "AI Analytics Platform",
      description: "An intelligent analytics platform that uses machine learning to provide business insights and predictive analytics for data-driven decisions.",
      image: project3,
      technologies: ["Next.js", "Python", "TensorFlow", "PostgreSQL", "D3.js"],
      github: "https://github.com/bhaskarruthvik/ai-analytics",
      live: "https://ai-analytics-demo.vercel.app",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 animate-fade-in">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            A collection of my recent work showcasing modern web applications and innovative solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in group"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                {project.featured && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>
                  <Button 
                    size="sm" 
                    className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300"
                    asChild
                  >
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg" 
            className="animate-fade-in hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            style={{ animationDelay: '0.8s' }}
            asChild
          >
            <Link to="/projects">
              View All Projects
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;