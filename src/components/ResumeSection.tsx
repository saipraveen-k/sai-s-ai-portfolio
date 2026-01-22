import { Download, FileText, Brain, Users, FlaskConical, Laptop } from "lucide-react";
import { Button } from "./ui/button";

const resumes = [
  {
    title: "AI/ML Intern Resume",
    description: "Focused on machine learning and data science experience",
    icon: Brain,
    filename: "sai-praveen-aiml-resume.pdf",
  },
  {
    title: "Hackathon Team Lead Resume",
    description: "Highlighting leadership and project management",
    icon: Users,
    filename: "sai-praveen-hackathon-resume.pdf",
  },
  {
    title: "Research Intern Resume",
    description: "Emphasizing research and analytical skills",
    icon: FlaskConical,
    filename: "sai-praveen-research-resume.pdf",
  },
  {
    title: "Freelancing Resume",
    description: "For web development and automation projects",
    icon: Laptop,
    filename: "sai-praveen-freelancing-resume.pdf",
  },
];

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 md:py-28 relative bg-muted/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Resume
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-foreground">
              Download My Resume
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Choose the resume that best fits your opportunity. Each is tailored 
              for specific roles and highlights relevant experience.
            </p>
          </div>

          {/* Resume Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {resumes.map((resume) => (
              <div
                key={resume.title}
                className="bg-background rounded-2xl border border-border/50 p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <resume.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-foreground mb-1">
                      {resume.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {resume.description}
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <a href={`/${resume.filename}`} download>
                        <Download className="w-4 h-4 mr-2" />
                        Download PDF
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <p className="text-center text-muted-foreground text-sm mt-8">
            <FileText className="w-4 h-4 inline mr-1" />
            All resumes are available in PDF format
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
