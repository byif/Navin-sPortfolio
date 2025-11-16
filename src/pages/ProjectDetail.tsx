import { useParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle2, Brain, FileText, Wallet, ShoppingCart, Shield, ScanFace } from "lucide-react";
import { projects } from "@/data/projects";

const iconMap: { [key: string]: any } = {
  Brain,
  FileText,
  Wallet,
  ShoppingCart,
  Shield,
  ScanFace
};

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link to="/projects">
            <Button>Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  const Icon = iconMap[project.icon] || Brain;

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Link to="/projects">
              <Button variant="outline" className="mb-8 border-primary/50">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Button>
            </Link>

            <div className="glass-card p-8 md:p-12 mb-8 animate-slide-up">
              <div className="flex items-start gap-6 mb-8">
                <div className="glass-card p-4 animate-glow-pulse">
                  <Icon className="h-12 w-12 text-primary" />
                </div>
                <div className="flex-1">
                  <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full inline-block mb-4">
                    {project.category}
                  </span>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
                    {project.title}
                  </h1>
                  <p className="text-xl text-muted-foreground">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">About This Project</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-4">Key Features</h2>
                <div className="grid gap-3">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-muted rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Link to="/projects">
                <Button variant="outline" size="lg" className="border-primary/50">
                  View All Projects
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" className="bg-gradient-primary border-0">
                  Get In Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
