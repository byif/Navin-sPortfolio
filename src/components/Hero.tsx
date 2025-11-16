import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary/20 rounded-full blur-3xl -top-48 -left-48 animate-float" />
        <div className="absolute w-96 h-96 bg-secondary/20 rounded-full blur-3xl -bottom-48 -right-48 animate-float" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-slide-up">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 gradient-text">
              D Naveen
            </h1>
            <p className="text-2xl md:text-3xl font-semibold mb-8 glow-text animate-pulse">
              AI & ML Enthusiast
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <Link to="/projects">
                <Button size="lg" className="bg-gradient-primary border-0 hover-glow">
                  View Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
             
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Contact Me
                </Button>
              </Link>
            </div>

            <div className="flex gap-6 justify-center">
              <a
                href="https://github.com/byif"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-3 hover-glow transition-all"
              >
                <Github className="h-6 w-6 text-foreground" />
              </a>
              <a
                href="https://www.linkedin.com/in/d-naveen-61310727a/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-3 hover-glow transition-all"
              >
                <Linkedin className="h-6 w-6 text-foreground" />
              </a>
              <a
                href="mailto:navinladdu803@gail.com"
                className="glass-card p-3 hover-glow transition-all"
              >
                <Mail className="h-6 w-6 text-foreground" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
