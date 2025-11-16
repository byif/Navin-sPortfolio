import { Link } from "react-router-dom";
import { ArrowRight, Brain, FileText, Wallet, ShoppingCart, Shield, ScanFace } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  icon: string;
}

const iconMap: { [key: string]: any } = {
  Brain,
  FileText,
  Wallet,
  ShoppingCart,
  Shield,
  ScanFace
};

const ProjectCard = ({ id, title, description, technologies, category, icon }: ProjectCardProps) => {
  const Icon = iconMap[icon] || Brain;

  return (
    <div className="glass-card p-6 hover-glow transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="glass-card p-3 group-hover:animate-glow-pulse">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <span className="px-3 py-1 bg-primary/20 text-primary text-xs font-medium rounded-full">
          {category}
        </span>
      </div>

      <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
        {title}
      </h3>
      <p className="text-muted-foreground mb-4 line-clamp-2">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {technologies.slice(0, 3).map((tech, index) => (
          <span key={index} className="px-2 py-1 bg-muted text-xs rounded">
            {tech}
          </span>
        ))}
        {technologies.length > 3 && (
          <span className="px-2 py-1 bg-muted text-xs rounded">
            +{technologies.length - 3} more
          </span>
        )}
      </div>

      <Link to={`/project/${id}`}>
        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground border-primary/50">
          View Details
          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </Link>
    </div>
  );
};

export default ProjectCard;
