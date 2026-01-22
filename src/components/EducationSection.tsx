import { GraduationCap, Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    field: "Artificial Intelligence & Machine Learning",
    institution: "Aditya University",
    duration: "2025 – 2028",
    cgpa: "7.0",
    status: "Pursuing",
  },
  {
    degree: "Diploma in Computer Engineering (CME)",
    field: "Computer Engineering",
    institution: "Aditya Polytechnic College",
    duration: "2022 – 2025",
    cgpa: "9.43 / 10",
    status: "Completed",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Education
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Academic Background
            </h2>
          </div>

          {/* Education Cards */}
          <div className="space-y-6">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="bg-background rounded-2xl border border-border/50 p-6 md:p-8 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {edu.degree}
                        </h3>
                        <p className="text-primary font-medium">{edu.field}</p>
                      </div>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        edu.status === "Pursuing" 
                          ? "bg-primary/10 text-primary border border-primary/20" 
                          : "bg-muted text-muted-foreground border border-border/50"
                      }`}>
                        {edu.status}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{edu.duration}</span>
                      </div>
                    </div>

                    {/* CGPA */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/50 border border-border/50">
                      <span className="text-muted-foreground text-sm">CGPA:</span>
                      <span className="font-bold text-foreground">{edu.cgpa}</span>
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

export default EducationSection;
