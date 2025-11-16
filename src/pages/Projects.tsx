import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const Projects = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h1 className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
                My Projects
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Explore my portfolio of AI, Machine Learning, and Full-Stack Development projects
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProjectCard
                    id={project.id}
                    title={project.title}
                    description={project.shortDescription}
                    technologies={project.technologies}
                    category={project.category}
                    icon={project.icon}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
