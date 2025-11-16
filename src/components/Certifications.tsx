import { Award, Calendar, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Certifications = () => {
  const certifications = [
    {
      title: "Oracle DataScience Certificate",
      issuer: "Oracle University",
      date: "2025",
      description: "Comprehensive course covering DataScience and Ml,best practices in Data Science.",
      credential: "/certificates/oracle datascience.jpg"
    },
    {
      title: "Oracle Cloud Certificate",
      issuer: "Oracle University",
      date: "2025",
      description: "Comprehensive course covering Cloud and their foundations",
      credential: "/certificates/oracle ai.jpg"
    },
    {
      title: "SmartED ML Coures Completion Certificate",
      issuer: "SmartED",
      date: "2024",
      description: "Machine Learning fundamentals with focus on Supervised Learning and Unsupervised Learning.",
      credential: "/certificates/smartedcourse.jpg"
    },
    {
      title: "SmartED Internship Completion Certificate",
      issuer: "SmartED",
      date: "2024",
      description: "Complete 3 months of of trainig and internship in machnie learning with smarted",
      credential: "/certificates/smartedinternship.jpg"
    },
  ];

  const achievements = [
    {
      title: "",
      event: "",
      description: ""
    },
    {
      title: "",
      event: "",
      description: ""
    },
    {
      title: "",
      event: "",
      description: ""
    }
  ];

  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 gradient-text">
            Certifications & Achievements
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Continuous learning and recognition of my skills through certifications and achievements
          </p>

          <div className="mb-20">
            <h3 className="text-3xl font-bold mb-8 gradient-text">Certifications</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="glass-card p-6 hover-glow transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <Award className="h-10 w-10 text-primary flex-shrink-0" />
                    <span className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="text-xl font-semibold mb-2">{cert.title}</h4>
                  <p className="text-sm text-primary mb-3">{cert.issuer}</p>
                  <p className="text-sm text-muted-foreground mb-4">{cert.description}</p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => window.open(cert.credential, '_blank')}
                  >
                    View Credential
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-3xl font-bold mb-8 gradient-text">Achievements</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="glass-card p-6 text-center hover-glow transition-all animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary mb-4">
                    <Award className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2">{achievement.title}</h4>
                  <p className="text-sm text-primary mb-2">{achievement.event}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
