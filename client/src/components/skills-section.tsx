import { useEffect, useRef, useState } from "react";
import { Code, BarChart3, Brain } from "lucide-react";

interface SkillBarProps {
  skill: string;
  percentage: number;
  color: string;
  isVisible: boolean;
}

function SkillBar({ skill, percentage, color, isVisible }: SkillBarProps) {
  return (
    <div className="skill-item">
      <div className="flex justify-between mb-2">
        <span className="text-gray-700 dark:text-gray-300">{skill}</span>
        <span className={`text-${color}-600 dark:text-${color}-500`}>{percentage}%</span>
      </div>
      <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`skill-bar bg-${color}-600 h-2 rounded-full`}
          style={{
            width: isVisible ? `${percentage}%` : "0%",
          }}
        ></div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const programmingSkills = [
    { skill: "Python", percentage: 90, color: "blue" },
    { skill: "Pandas & NumPy", percentage: 85, color: "blue" },
    { skill: "Scikit-learn", percentage: 80, color: "blue" },
    { skill: "SQL", percentage: 75, color: "blue" },
  ];

  const visualizationSkills = [
    { skill: "Matplotlib & Seaborn", percentage: 85, color: "green" },
    { skill: "Power BI", percentage: 80, color: "green" },
    { skill: "Tableau", percentage: 75, color: "green" },
    { skill: "Excel", percentage: 90, color: "green" },
  ];

  const coreSkills = [
    { skill: "Statistical Analysis", percentage: 85, color: "purple" },
    { skill: "Predictive Modeling", percentage: 80, color: "purple" },
    { skill: "Data Cleaning & ETL", percentage: 90, color: "purple" },
    { skill: "Business Intelligence", percentage: 75, color: "purple" },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-800" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
            Proficient in modern data analytics tools and technologies
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Programming & Analytics */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
            <div className="text-center mb-6">
              <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="text-blue-600 dark:text-blue-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Programming & Analytics
              </h3>
            </div>

            <div className="space-y-4">
              {programmingSkills.map((skill, index) => (
                <SkillBar
                  key={index}
                  skill={skill.skill}
                  percentage={skill.percentage}
                  color={skill.color}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>

          {/* Visualization Tools */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
            <div className="text-center mb-6">
              <div className="bg-green-100 dark:bg-green-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-green-600 dark:text-green-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Visualization Tools
              </h3>
            </div>

            <div className="space-y-4">
              {visualizationSkills.map((skill, index) => (
                <SkillBar
                  key={index}
                  skill={skill.skill}
                  percentage={skill.percentage}
                  color={skill.color}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg">
            <div className="text-center mb-6">
              <div className="bg-purple-100 dark:bg-purple-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="text-purple-600 dark:text-purple-500 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Core Competencies
              </h3>
            </div>

            <div className="space-y-4">
              {coreSkills.map((skill, index) => (
                <SkillBar
                  key={index}
                  skill={skill.skill}
                  percentage={skill.percentage}
                  color={skill.color}
                  isVisible={isVisible}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
