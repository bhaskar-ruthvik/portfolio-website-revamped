import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ExternalLink, Github, ArrowLeft, Search, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";
import project4 from "@/assets/project4.jpg";
import project5 from "@/assets/project5.jpg";
import project6 from "@/assets/project6.jpg";

const AllProjects = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "E-Commerce Dashboard",
      description: "A comprehensive admin dashboard for e-commerce businesses with real-time analytics, inventory management, and customer insights.",
      image: project1,
      technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
      category: "Web Application",
      github: "https://github.com/bhaskarruthvik/ecommerce-dashboard",
      live: "https://ecommerce-dashboard-demo.vercel.app",
      featured: true,
      year: "2024"
    },
    {
      id: 2,
      title: "VocabulaGRE",
      description: "A vocabulary learning app that helps you learn new words and improve your vocabulary.",
      image: project2,
      technologies: ["Next.js", "Firebase", "TypeScript", "Vercel", "Tailwind CSS", "Clerk"],
      category: "Mobile Application",
      github: "https://github.com/bhaskarruthvik/social-app",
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
      category: "AI/ML",
      github: "https://github.com/bhaskarruthvik/ai-analytics",
      live: "https://ai-analytics-demo.vercel.app",
      featured: false,
      year: "2024"
    },
    {
      id: 4,
      title: "Task Management System",
      description: "A powerful project management tool with kanban boards, team collaboration features, and advanced task tracking capabilities.",
      image: project4,
      technologies: ["Vue.js", "Express.js", "MySQL", "Socket.io", "Vuex"],
      category: "Web Application",
      github: "https://github.com/bhaskarruthvik/task-manager",
      live: "https://task-manager-demo.netlify.app",
      featured: false,
      year: "2023"
    },
    {
      id: 5,
      title: "Real Estate Platform",
      description: "A comprehensive real estate platform with property listings, virtual tours, mortgage calculators, and agent management system.",
      image: project5,
      technologies: ["React", "Django", "PostgreSQL", "Mapbox", "Stripe"],
      category: "Web Application",
      github: "https://github.com/bhaskarruthvik/real-estate",
      live: "https://real-estate-demo.vercel.app",
      featured: false,
      year: "2023"
    },
    {
      id: 6,
      title: "Crypto Trading Dashboard",
      description: "A sophisticated cryptocurrency trading platform with real-time market data, portfolio tracking, and advanced charting tools.",
      image: project6,
      technologies: ["React", "WebSocket", "Chart.js", "Redis", "Express.js"],
      category: "FinTech",
      github: "https://github.com/bhaskarruthvik/crypto-dashboard",
      live: "https://crypto-dashboard-demo.vercel.app",
      featured: false,
      year: "2023"
    }
  ];

  const categories = ["All", "Web Application", "Mobile Application", "AI/ML", "FinTech"];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = selectedFilter === "All" || project.category === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors duration-300 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          
          <h1 className="text-4xl font-bold mb-4 animate-fade-in">
            All <span className="text-primary">Projects</span>
          </h1>
          <p className="text-xl text-muted-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Explore my complete portfolio of web applications, mobile apps, and innovative solutions.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search projects, technologies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <Filter className="h-5 w-5 mt-2.5 text-muted-foreground" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(category)}
                className="transition-all duration-300"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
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
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {project.year}
                  </Badge>
                  {project.featured && (
                    <Badge className="bg-primary text-primary-foreground text-xs">
                      Featured
                    </Badge>
                  )}
                </div>
                <Badge className="absolute top-4 right-4 bg-background/80 text-foreground text-xs">
                  {project.category}
                </Badge>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{project.technologies.length - 3} more
                    </Badge>
                  )}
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

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm("");
                setSelectedFilter("All");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center animate-fade-in">
          <div>
            <div className="text-3xl font-bold text-primary mb-2">{projects.length}</div>
            <div className="text-sm text-muted-foreground">Total Projects</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">
              {projects.filter(p => p.featured).length}
            </div>
            <div className="text-sm text-muted-foreground">Featured Projects</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">
              {categories.length - 1}
            </div>
            <div className="text-sm text-muted-foreground">Categories</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary mb-2">
              {Array.from(new Set(projects.flatMap(p => p.technologies))).length}
            </div>
            <div className="text-sm text-muted-foreground">Technologies Used</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllProjects;