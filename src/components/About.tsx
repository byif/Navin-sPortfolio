import { Code, Brain, Rocket, Target } from "lucide-react";

const About = () => {
  const interests = [
    { icon: Brain, title: "AI & Machine Learning", description: "Deep Learning, NLP, Computer Vision" },
    { icon: Code, title: "Full-Stack Development", description: "React, Flask, JavaScript, Python" },
    { icon: Rocket, title: "Problem Solving", description: "Algorithms, Data Structures, System Design" },
    { icon: Target, title: "Innovation", description: "Creating intelligent solutions for real-world problems" },
  ];

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "Java", "C", "SQL", "JavaScript"]
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap", "React", "Angular"]
    },
    {
      title: "Backend",
      skills: ["Django", "Flask", "Express", "Node.js"]
    },
    {
      title: "Data Science & ML",
      skills: ["Scikit-learn", "NumPy", "Pandas", "Matplotlib", "TensorFlow"]
    },
    {
      title: "Development Tools",
      skills: ["VS Code", "PyCharm", "STS", "GitHub", "Postman"]
    },
    {
      title: "Databases",
      skills: ["SQL", "MongoDB", "PostgreSQL"]
    }
  ];

  const skillLevels = [
    { name: "AI/ML Development", level: 85 },
    { name: "Data Analysis & Visualization", level: 80 },
    { name: "Web Development", level: 75 },
    { name: "Problem Solving", level: 90 },
    { name: "Database Management", level: 70 }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
            About Me
          </h2>
         <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto leading-relaxed text-lg">
  I am <span className="font-semibold text-primary">Naveen</span>, a passionate AI & Machine Learning developer currently 
  pursuing my BTech in Computer Science (AIML). I specialize in building intelligent systems that solve real-world problems 
  through modern machine learning, deep learning, and full-stack development. I love transforming ideas into scalable 
  applications with clean UI, optimized ML models, and efficient backend architecture.
  <br /><br />
  I have hands-on experience working on AI-powered applications including resume screening systems, career prediction 
  platforms, face-recognition-based intruder detection systems, interview monitoring tools, and smart automated dashboards. 
  My approach blends elegant frontend design with powerful machine learning pipelines, ensuring smooth, end-to-end, 
  production-ready functionality.
</p>

          <div className="mb-20">
            <h3 className="text-3xl font-bold mb-8 gradient-text text-center">What I'm Interested In</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {interests.map((item, index) => (
                <div
                  key={index}
                  className="glass-card p-6 hover-glow transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <item.icon className="h-10 w-10 text-primary mb-3" />
                  <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 mb-12">
            <h3 className="text-3xl font-bold mb-4 gradient-text text-center">Skills</h3>
            <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
              I've developed expertise in various technologies and tools throughout my academic and project journey.
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {skillCategories.map((category, idx) => (
                <div key={idx} className="space-y-4">
                  <h4 className="text-xl font-semibold text-primary">{category.title}</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-muted rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16">
              <h4 className="text-2xl font-bold mb-8 gradient-text text-center">Skill Level</h4>
              <div className="space-y-6 max-w-4xl mx-auto">
                {skillLevels.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm font-bold text-primary">{skill.level}%</span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out animate-slide-up"
                        style={{ 
                          width: `${skill.level}%`,
                          animationDelay: `${index * 0.2}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
