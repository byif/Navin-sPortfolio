import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
            Education
          </h2>

          <div className="glass-card p-8 md:p-12 hover-glow transition-all">
            <div className="flex items-start gap-6">
              <div className="glass-card p-4 animate-glow-pulse">
                <GraduationCap className="h-10 w-10 text-primary" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Bachelor of Technology</h3>
                <p className="text-xl text-primary mb-4">Computer Science Engineering – AIML</p>
                <p className="text-lg text-muted-foreground mb-4">Malla Reddy University</p>
                
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <span>Graduation Year: 2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Hyderabad, India</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-primary/20">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Current Focus:</span> Artificial Intelligence, 
                    Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, 
                    and Full-Stack Web Development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
