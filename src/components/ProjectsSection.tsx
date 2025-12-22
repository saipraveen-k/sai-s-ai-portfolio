import { Github, Brain, MessageSquare, FileSearch, Users } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Spam News Detection System",
    description: "Developed a machine learning system to classify and detect fake/spam news using text preprocessing and classification models.",
    icon: MessageSquare,
    tags: ["Python", "Machine Learning", "NLP"],
    github: "https://github.com/saipraveen-k",
    featured: true,
  },
  {
    title: "Employee Promotion Evaluation System",
    description: "Built a predictive model to evaluate employee promotion eligibility based on historical and performance data.",
    icon: Users,
    tags: ["Python", "Machine Learning", "Data Analysis"],
    github: "https://github.com/saipraveen-k",
    featured: false,
  },
  {
    title: "LLM-Based Intelligent Document Understanding System",
    description: "Designed an AI system to extract relevant information from unstructured documents and answer user queries with justification.",
    icon: FileSearch,
    tags: ["Python", "NLP", "Large Language Models", "RAG"],
    github: "https://github.com/saipraveen-k",
    featured: true,
  },
  {
    title: "Agentic AI System for Pharma Innovation & Drug Repurposing",
    description: "Developed an agent-based AI platform to assist pharmaceutical research and drug repurposing workflows.",
    icon: Brain,
    tags: ["AI/ML", "Research Automation", "Agentic AI"],
    github: "https://github.com/saipraveen-k",
    featured: true,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">Featured </span>
              <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A collection of AI/ML projects showcasing my skills in machine learning, 
              natural language processing, and software development.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`card-glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group relative`}
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute -top-2 -right-2 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground text-xs font-bold shadow-lg">
                    Featured
                  </div>
                )}

                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-6 group-hover:shadow-[0_0_20px_hsl(187_100%_50%/0.3)] transition-all duration-300">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-gradient transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-muted/50 text-muted-foreground text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Button
                    variant="heroOutline"
                    size="sm"
                    asChild
                    className="flex-1"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Button variant="glow" size="lg" asChild>
              <a
                href="https://github.com/saipraveen-k"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-5 h-5" />
                View All Projects on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
