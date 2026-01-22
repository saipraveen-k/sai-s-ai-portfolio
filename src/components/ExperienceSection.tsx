import { Briefcase, Calendar, Building2 } from "lucide-react";

const experiences = [
  {
    title: "Data Science Intern",
    company: "Millennium Software Solutions",
    location: "Visakhapatnam",
    duration: "Nov 2024 – May 2025",
    responsibilities: [
      "Trained and evaluated machine learning models for various business applications",
      "Performed data preprocessing and analysis using Python",
      "Built analytical dashboards using Power BI",
    ],
  },
  {
    title: "AI / Data Science Intern",
    company: "Plasmid (MSME, Government of India)",
    location: "Remote",
    duration: "Feb 2025 – Apr 2025",
    responsibilities: [
      "Conducted dataset analysis and ML experimentation",
      "Collaborated remotely on AI-driven research projects",
      "Gained industry-level understanding of AI problem solving",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 md:py-28 relative bg-muted/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Experience
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Work Experience
            </h2>
          </div>

          {/* Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.title + exp.company}
                className="bg-background rounded-2xl border border-border/50 p-6 md:p-8 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Header */}
                    <div className="mb-4">
                      <h3 className="font-display text-xl font-bold text-foreground mb-1">
                        {exp.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Building2 className="w-4 h-4 text-primary" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <ul className="space-y-2">
                      {exp.responsibilities.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
