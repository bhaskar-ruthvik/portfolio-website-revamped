import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/IMG_3176.jpeg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Developer workspace" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80"></div>
      </div>
      
      {/* Animated Background Elements */}
      {/* <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div> */}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Bhaskar Ruthvik
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          Graduate Student at Texas A&M University
        </p>
        
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
          Crafting exceptional digital experiences with modern technologies. 
          Passionate about creating innovative solutions that make a difference.
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a href="https://github.com/bhaskar-ruthvik" target="_blank">
          <Button variant="outline" size="icon" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:animate-glow">
            <Github className="h-5 w-5" />
          </Button>
          </a>
        <a href="https://www.linkedin.com/in/bhaskar-ruthvik-a7908324a/" target="_blank">
        <Button variant="outline" size="icon" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:animate-glow">
            <Linkedin className="h-5 w-5" />
          </Button>
        </a>
         <a href="mailto:bhaskarruthvik11@gmail.com" target="_blank">
         <Button variant="outline" size="icon" className="hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:animate-glow">
            <Mail className="h-5 w-5" />
          </Button>
         </a>
         
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <a href="#projects">
          <Button size="lg" className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 hover:animate-glow">
            View My Work
          </Button>
          </a>
         
          <a href="#contact">
          <Button variant="outline" size="lg" className="text-lg px-8 py-6 hover:bg-primary hover:text-primary-foreground transition-all duration-300">
            Get In Touch
          </Button>
          </a>
         
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce animate-fade-in" style={{ animationDelay: '1s' }}>
          <ArrowDown className="h-6 w-6 mx-auto text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;