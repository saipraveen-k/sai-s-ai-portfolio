import { Github, ExternalLink, TrendingUp, Users, Search, Building2, Bike, QrCode } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "Customer Churn Prediction",
    icon: TrendingUp,
    problem: "Predict customer churn using behavioral data to help businesses retain customers.",
    achievements: [
      "Built ML classification model with high accuracy",
      "Implemented feature engineering for behavioral patterns",
      "Created actionable insights dashboard",
    ],
    tech: ["Python", "Scikit-learn", "Pandas"],
    github: "https://github.com/saipraveen-k",
  },
  {
    title: "Employee Promotion Evaluation System",
    icon: Users,
    problem: "AI-based evaluation system to assess employee promotion eligibility.",
    achievements: [
      "Developed predictive model using historical data",
      "Applied AutoML concepts for model optimization",
      "Achieved high prediction accuracy on test data",
    ],
    tech: ["Python", "Machine Learning", "AutoML"],
    github: "https://github.com/saipraveen-k",
  },
  {
    title: "Query Retrieval System",
    icon: Search,
    problem: "Fast retrieval system for problem-solving and hackathon use cases.",
    achievements: [
      "Implemented NLP-based query matching",
      "Built efficient search algorithms",
      "Optimized for quick response times",
    ],
    tech: ["Python", "NLP", "Information Retrieval"],
    github: "https://github.com/saipraveen-k",
  },
  {
    title: "Hotel Management Website",
    icon: Building2,
    problem: "Full-stack offline-capable web application for hotel operations.",
    achievements: [
      "Built complete booking and management system",
      "Implemented offline functionality",
      "Created responsive UI for all devices",
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    github: "https://github.com/saipraveen-k",
  },
  {
    title: "Bike Rental Automation System",
    icon: Bike,
    problem: "Automated rental platform with AI-assisted logic for bike rentals.",
    achievements: [
      "Developed automated booking system",
      "Implemented AI-assisted pricing logic",
      "Built user-friendly rental interface",
    ],
    tech: ["Web Technologies", "Automation"],
    github: "https://github.com/saipraveen-k",
  },
  {
    title: "Barcode / QR Generator",
    icon: QrCode,
    problem: "Utility automation tool for generating barcodes and QR codes.",
    achievements: [
      "Built versatile code generation tool",
      "Supports multiple barcode formats",
      "Clean and intuitive interface",
    ],
    tech: ["JavaScript", "Automation"],
    github: "https://github.com/saipraveen-k",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Projects
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-foreground">
              Featured Work
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A selection of projects showcasing my experience in machine learning, 
              data science, and full-stack development.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-background rounded-2xl border border-border/50 p-6 hover:border-primary/30 transition-all duration-300 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <project.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-foreground text-lg leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Problem Statement */}
                <p className="text-muted-foreground text-sm mb-4">
                  {project.problem}
                </p>

                {/* Achievements */}
                <ul className="space-y-2 mb-4 flex-1">
                  {project.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-md bg-muted/50 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub Link */}
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </a>
                </Button>
              </div>
            ))}
          </div>

          {/* View All Projects */}
          <div className="text-center mt-12">
            <Button variant="heroOutline" size="lg" asChild>
              <a 
                href="https://github.com/saipraveen-k" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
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
