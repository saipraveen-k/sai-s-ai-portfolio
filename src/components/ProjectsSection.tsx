import { Github, ExternalLink, Brain, MessageSquare, FileSearch, ShoppingCart, Image, Database } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    title: "LLM-Powered RAG System",
    description: "Built a Retrieval-Augmented Generation system using LangChain and OpenAI GPT for intelligent document Q&A. Implemented vector embeddings with FAISS for efficient semantic search.",
    icon: Brain,
    tags: ["Python", "LangChain", "OpenAI", "FAISS", "RAG"],
    github: "https://github.com/saipraveen-k",
    featured: true,
  },
  {
    title: "AI Chatbot with NLP",
    description: "Developed an intelligent conversational AI chatbot using Natural Language Processing techniques. Implemented intent classification and entity recognition for context-aware responses.",
    icon: MessageSquare,
    tags: ["Python", "NLP", "TensorFlow", "NLTK", "Flask"],
    github: "https://github.com/saipraveen-k",
    featured: true,
  },
  {
    title: "Document Analysis System",
    description: "Created an automated document analysis pipeline for extracting insights from PDFs and images using OCR and ML classification algorithms.",
    icon: FileSearch,
    tags: ["Python", "OCR", "ML", "Tesseract", "PDF Processing"],
    github: "https://github.com/saipraveen-k",
    featured: false,
  },
  {
    title: "E-Commerce Price Predictor",
    description: "Built a machine learning model to predict product prices based on features and market trends. Used regression algorithms with feature engineering for accurate predictions.",
    icon: ShoppingCart,
    tags: ["Python", "Scikit-learn", "Pandas", "Regression", "EDA"],
    github: "https://github.com/saipraveen-k",
    featured: false,
  },
  {
    title: "Image Classification CNN",
    description: "Developed a Convolutional Neural Network for multi-class image classification. Achieved high accuracy using data augmentation and transfer learning techniques.",
    icon: Image,
    tags: ["Python", "TensorFlow", "CNN", "Transfer Learning", "Keras"],
    github: "https://github.com/saipraveen-k",
    featured: true,
  },
  {
    title: "Data Visualization Dashboard",
    description: "Created interactive dashboards for data visualization and business analytics using Python libraries and web technologies.",
    icon: Database,
    tags: ["Python", "Plotly", "Dash", "Pandas", "Data Analysis"],
    github: "https://github.com/saipraveen-k",
    featured: false,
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={`card-glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group relative ${
                  project.featured ? "md:col-span-1" : ""
                }`}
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
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-muted/50 text-muted-foreground text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-2 py-1 rounded-md bg-primary/20 text-primary text-xs">
                      +{project.tags.length - 4}
                    </span>
                  )}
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
