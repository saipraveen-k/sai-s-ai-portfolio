import { Code, Brain, Wrench, Globe } from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code,
    skills: [
      { name: "Python", level: 90 },
      { name: "C++", level: 75 },
      { name: "Java", level: 70 },
    ],
  },
  {
    title: "AI / ML / Data Science",
    icon: Brain,
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Deep Learning (Fundamentals)", level: 75 },
      { name: "Natural Language Processing (NLP)", level: 80 },
      { name: "Data Preprocessing & Cleaning", level: 88 },
      { name: "Model Training & Evaluation", level: 82 },
      { name: "Pandas, NumPy", level: 90 },
      { name: "Data Visualization", level: 85 },
      { name: "Microsoft Power BI", level: 78 },
      { name: "Prompt Engineering", level: 80 },
    ],
  },
  {
    title: "Web & App Development",
    icon: Globe,
    skills: [
      { name: "HTML", level: 85 },
      { name: "CSS", level: 80 },
      { name: "Tailwind CSS", level: 75 },
      { name: "JavaScript (Basics)", level: 65 },
      { name: "Flutter (Basics)", level: 55 },
    ],
  },
  {
    title: "Tools & Methodologies",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 90 },
      { name: "Jupyter Notebook", level: 88 },
      { name: "Agile & Scrum (Basics)", level: 60 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[150px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Technical Skills
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-foreground">Skills & </span>
              <span className="text-gradient">Expertise</span>
            </h2>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={category.title}
                className="card-glass rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center group-hover:shadow-[0_0_20px_hsl(187_100%_50%/0.3)] transition-all duration-300">
                    <category.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">
                          {skill.name}
                        </span>
                        <span className="text-xs font-bold text-primary">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: `${skill.level}%`,
                            animationDelay: `${categoryIndex * 200 + skillIndex * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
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
