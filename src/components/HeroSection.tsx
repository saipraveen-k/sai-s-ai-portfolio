import { Github, Linkedin, Mail, ChevronDown, ArrowRight, FileText } from "lucide-react";
import { Button } from "./ui/button";

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector("#about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-background" />
      
      {/* Content */}
      <div className="container mx-auto px-4 pt-20 pb-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
              Available for Opportunities
            </span>
          </div>

          {/* Name */}
          <h1 
            className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            <span className="text-foreground">Sai Praveen </span>
            <span className="text-gradient">Korubilli</span>
          </h1>

          {/* Title */}
          <h2 
            className="font-display text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            AI/ML Developer | Hackathon Team Lead | Data Science Intern
          </h2>

          {/* Value Statement */}
          <p 
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            I design and build machine learning systems, automation tools, and full-stack solutions that solve real-world problems.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            <Button variant="hero" size="lg" onClick={scrollToProjects}>
              <ArrowRight className="w-5 h-5" />
              View Projects
            </Button>
            <Button variant="heroOutline" size="lg" asChild>
              <a href="#resume">
                <FileText className="w-5 h-5" />
                Download Resume
              </a>
            </Button>
          </div>

          {/* Social Links */}
          <div 
            className="flex items-center justify-center gap-4 animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            <a
              href="https://linkedin.com/in/sai-praveen-korubilli-88435a255"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/saipraveen-k"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:saipraveenkorubilli@gmail.com"
              className="w-12 h-12 rounded-xl bg-muted/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
      >
        <span className="text-xs font-medium">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
};

export default HeroSection;
