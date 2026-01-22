import { Code, Brain, BarChart3, Globe, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: ["Python", "JavaScript", "C", "C++", "Java"],
  },
  {
    title: "AI / Machine Learning",
    icon: Brain,
    skills: ["Machine Learning", "Predictive Modeling", "Model Evaluation", "AutoML", "NLP Basics"],
  },
  {
    title: "Data & Analytics",
    icon: BarChart3,
    skills: ["Data Analysis", "Power BI", "Feature Engineering", "Data Visualization"],
  },
  {
    title: "Web & Automation",
    icon: Globe,
    skills: ["HTML", "CSS", "JavaScript", "PHP", "Automation Scripts"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-28 relative bg-muted/20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Technical Skills
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Skills & Expertise
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="bg-background rounded-2xl border border-border/50 p-6 hover:border-primary/30 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-muted/50 text-muted-foreground text-sm border border-border/50 hover:border-primary/30 hover:text-primary transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
