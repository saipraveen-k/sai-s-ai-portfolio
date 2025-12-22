import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Artificial Intelligence & Machine Learning",
    institution: "Aditya Engineering College",
    location: "Surampalem, Andhra Pradesh",
    duration: "2022 - 2026",
    cgpa: "9.2",
    status: "In Progress",
    highlights: ["AI/ML Specialization", "Data Science", "Software Development"],
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Government Polytechnic",
    location: "Tuni, Andhra Pradesh",
    duration: "2019 - 2022",
    cgpa: "8.5",
    status: "Completed",
    highlights: ["Computer Fundamentals", "Programming Basics", "Database Management"],
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Education
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-foreground">Academic </span>
              <span className="text-gradient">Journey</span>
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/50 to-transparent md:-translate-x-1/2" />

            {/* Education Cards */}
            <div className="space-y-12">
              {education.map((edu, index) => (
                <div
                  key={edu.degree}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-[0_0_20px_hsl(187_100%_50%/0.5)] md:-translate-x-1/2 z-10" />

                  {/* Card */}
                  <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                    <div className="card-glass rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group">
                      {/* Status Badge */}
                      <div className="flex items-center gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          edu.status === "In Progress" 
                            ? "bg-primary/20 text-primary border border-primary/30" 
                            : "bg-secondary/20 text-secondary border border-secondary/30"
                        }`}>
                          {edu.status}
                        </span>
                        {edu.cgpa && (
                          <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                            <Award className="w-3 h-3" />
                            CGPA: {edu.cgpa}
                          </span>
                        )}
                      </div>

                      {/* Degree */}
                      <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient transition-all duration-300">
                        {edu.degree}
                      </h3>

                      {/* Institution */}
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <GraduationCap className="w-4 h-4 text-primary" />
                        <span>{edu.institution}</span>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{edu.location}</span>
                      </div>

                      {/* Duration */}
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{edu.duration}</span>
                      </div>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2">
                        {edu.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 rounded-lg bg-muted/50 text-muted-foreground text-xs"
                          >
                            {highlight}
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
      </div>
    </section>
  );
};

export default EducationSection;
