import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  categoryColor: string;
}

function ProjectCard({ title, description, image, category, tags, categoryColor }: ProjectCardProps) {
  return (
    <div className="project-card bg-slate-50 dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg">
      <img
        src={image}
        alt={`${title} visualization`}
        className="w-full h-48 object-cover"
      />

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h3>
          <Badge
            variant="secondary"
            className={`bg-${categoryColor}-100 dark:bg-${categoryColor}-900 text-${categoryColor}-600 dark:text-${categoryColor}-500`}
          >
            {category}
          </Badge>
        </div>

        <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <Button
            variant="ghost"
            className="text-blue-600 dark:text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 font-medium p-0"
          >
            View Details
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300">
            <Github className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      title: "Sales Data Analysis",
      description: "Comprehensive analysis of sales trends using Python libraries including Pandas for data manipulation and Matplotlib/Seaborn for creating insightful visualizations.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      category: "Python",
      categoryColor: "blue",
      tags: ["Pandas", "Matplotlib", "Seaborn"],
    },
    {
      title: "Customer Segmentation",
      description: "Implemented K-means clustering algorithm using Scikit-learn to identify distinct customer behavior patterns and optimize marketing strategies.",
      image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      category: "ML",
      categoryColor: "green",
      tags: ["Scikit-learn", "K-means", "Clustering"],
    },
    {
      title: "Predictive Analytics Model",
      description: "Developed advanced regression models using machine learning algorithms to forecast key business metrics with 85% accuracy rate.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      category: "Regression",
      categoryColor: "purple",
      tags: ["Regression", "85% Accuracy", "Forecasting"],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            Real-world data analytics projects showcasing problem-solving skills and technical expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            className="inline-flex items-center space-x-2 border-2 border-blue-600 text-blue-600 dark:text-blue-500 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
