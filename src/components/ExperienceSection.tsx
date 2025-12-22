import { Briefcase, Calendar, Building2 } from "lucide-react";

const experiences = [
  {
    title: "AI & ML Intern",
    company: "Plasmid (MSME, Government of India)",
    duration: "Feb 2025 – Apr 2025",
    type: "Internship",
    description: "Worked on AI & ML concepts with practical exposure to real-world use cases. Assisted in data handling, preprocessing, and model development workflows. Gained industry-level understanding of AI-driven problem solving.",
    skills: ["AI/ML", "Data Handling", "Model Development", "Problem Solving"],
  },
  {
    title: "Data Science Intern",
    company: "Millennium Software Solutions, Visakhapatnam",
    duration: "Nov 2024 – May 2025",
    type: "Internship",
    description: "Completed comprehensive training in Data Science, Power BI, and DBMS. Performed data cleaning, preprocessing, and visualization. Built analytical dashboards and gained exposure to ML & deep learning concepts.",
    skills: ["Data Science", "Power BI", "DBMS", "Data Visualization", "ML/DL"],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Experience
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-foreground">Internships & </span>
              <span className="text-gradient">Training</span>
            </h2>
          </div>

          {/* Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={exp.title + exp.company}
                className="card-glass rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 group-hover:shadow-[0_0_20px_hsl(187_100%_50%/0.3)] transition-all duration-300">
                    <Briefcase className="w-7 h-7 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground group-hover:text-gradient transition-all duration-300">
                          {exp.title}
                        </h3>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Building2 className="w-4 h-4 text-primary" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          exp.type === "Internship" 
                            ? "bg-primary/20 text-primary border border-primary/30" 
                            : "bg-secondary/20 text-secondary border border-secondary/30"
                        }`}>
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span className="text-sm">{exp.duration}</span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg bg-muted/50 text-muted-foreground text-xs hover:bg-primary/20 hover:text-primary transition-colors duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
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
