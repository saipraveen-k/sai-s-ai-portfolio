import { Trophy, Award, Medal, Star, Users } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "Hackathon Top 10 Finalist",
    description: "Top 10 Finalist in a hackathon hosted by Aditya University in collaboration with Google, evaluated by industry professionals",
    highlight: true,
  },
  {
    icon: Award,
    title: "EY Techathon Shortlisted",
    description: "Shortlisted in national-level hackathons, including EY Techathon",
    highlight: false,
  },
  {
    icon: Star,
    title: "Academic Excellence",
    description: "Maintained excellent academic performance with a CGPA of 9.2 in Diploma (Computer Engineering)",
    highlight: true,
  },
  {
    icon: Users,
    title: "Team Leadership",
    description: "Recognized for technical contribution and leadership as a Team Lead in hackathons and collaborative projects",
    highlight: false,
  },
];

const certifications = [
  "Artificial Intelligence Internship – Plasmid (MSME, Govt. of India)",
  "Data Science Internship – Millennium Software Solutions",
  "Generative AI Workshop – JNTU Gurajada Vizianagaram",
  "Tailwind CSS Bootcamp – LetsUpgrade",
  "Python Zero to Hero (5 Days) – LetsUpgrade",
  "Flutter Zero to Hero – LetsUpgrade",
  "Develop Your Own Google Assistant with AI – LetsUpgrade",
  "Agile Software Engineering – Aditya University",
  "Artificial Intelligence – Aditya University",
  "Data Visualization with Python – LetsUpgrade",
  "Entrepreneurship Orientation Program – NSIC",
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/20" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              Achievements
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
              <span className="text-foreground">Awards & </span>
              <span className="text-gradient">Certifications</span>
            </h2>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.title}
                className={`card-glass rounded-2xl p-6 md:p-8 hover:border-primary/50 transition-all duration-300 group relative ${
                  achievement.highlight ? "md:row-span-1" : ""
                }`}
              >
                {/* Highlight Ribbon */}
                {achievement.highlight && (
                  <div className="absolute -top-1 -right-1 w-16 h-16 overflow-hidden">
                    <div className="absolute top-3 right-[-20px] w-[80px] transform rotate-45 bg-gradient-to-r from-primary to-secondary text-center py-1">
                      <Star className="w-3 h-3 inline text-primary-foreground" />
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 group-hover:shadow-[0_0_20px_hsl(187_100%_50%/0.3)] transition-all duration-300 ${
                    achievement.highlight 
                      ? "bg-gradient-to-br from-primary/30 to-secondary/30 border border-primary/50" 
                      : "bg-primary/20 border border-primary/30"
                  }`}>
                    <achievement.icon className={`w-7 h-7 ${
                      achievement.highlight ? "text-primary" : "text-primary"
                    }`} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient transition-all duration-300">
                      {achievement.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="card-glass rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 border border-secondary/30 flex items-center justify-center">
                <Medal className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Certifications & Workshops
              </h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={cert}
                  className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/30 transition-colors duration-300">
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm text-foreground font-medium">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
