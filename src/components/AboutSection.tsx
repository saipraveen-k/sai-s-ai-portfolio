const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-4">
              About Me
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
              Who I Am
            </h2>
          </div>

          {/* About Content */}
          <div className="space-y-6 text-center">
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am a <span className="text-primary font-semibold">Computer Engineering</span> student 
              with a strong focus on Artificial Intelligence, Machine Learning, and Data Science. 
              My academic journey has equipped me with deep technical skills, while real-world 
              experience through internships has sharpened my practical problem-solving abilities.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              As a <span className="text-primary font-semibold">Hackathon Team Lead</span>, I have 
              successfully guided teams through high-pressure competitions, delivering innovative 
              AI-driven solutions. My internships at <span className="text-primary font-semibold">Millennium 
              Software Solutions</span> and <span className="text-primary font-semibold">Plasmid</span> have 
              given me hands-on experience with ML model development, data preprocessing, and building 
              analytical dashboards.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I am passionate about building intelligent systems and automation tools that create 
              real-world impact. Whether it's predictive modeling, NLP applications, or full-stack 
              development, I approach every project with dedication and a commitment to excellence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
