import { Brain, Code, Database, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "AI/ML Expertise",
    description: "Strong foundation in Machine Learning, Deep Learning, and Natural Language Processing",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "Proficient in Python, Java, and modern web technologies",
  },
  {
    icon: Database,
    title: "Data Science",
    description: "Experienced in data preprocessing, visualization, and analytics",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    description: "Proven track record in hackathons and real-world AI projects",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Transforming Ideas</span>
              <br />
              <span className="text-foreground">Into AI Solutions</span>
            </h2>
          </div>

          {/* About Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Text Content */}
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm an <span className="text-primary font-semibold">Artificial Intelligence & Machine Learning</span> undergraduate 
                with a strong foundation in Data Science, Machine Learning, and Software Development.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                My journey includes hands-on experience through <span className="text-primary font-semibold">multiple internships</span>, 
                hackathons, and real-world AI projects. I've developed ML models, built LLM-based systems, 
                and worked extensively with data preprocessing and visualization.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                As a <span className="text-primary font-semibold">team lead in hackathons</span>, I've demonstrated 
                leadership capabilities while collaborating with talented individuals to create innovative solutions.
              </p>
            </div>

            {/* Stats/Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className="card-glass rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_hsl(187_100%_50%/0.3)] transition-all duration-300">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
