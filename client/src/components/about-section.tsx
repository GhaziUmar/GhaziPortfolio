import { Button } from "@/components/ui/button";
import { Download, MapPin, GraduationCap } from "lucide-react";
import resumePdf from "@assets/GhaziOmarRsume(3)_1754128460176.pdf";

export function AboutSection() {
  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Ghazi_Umar_Resume.pdf';
    link.click();
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Data analytics workspace with charts and graphs"
              className="rounded-xl shadow-2xl w-full h-auto"
            />
          </div>

          <div className="animate-slide-up space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Passionate About Data-Driven Solutions
            </h3>

            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              I'm an aspiring Data Analytics Professional with hands-on experience in Python programming,
              data visualization, machine learning, and statistical analysis. I'm passionate about
              transforming raw data into meaningful insights that drive business decisions.
            </p>

            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              My goal is to apply my technical and analytical skills in a growth-oriented environment
              to deliver data-driven business solutions and contribute to organizational success.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">3+</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Projects Completed</div>
              </div>
              <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-500">85%</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Model Accuracy</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-6">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                <span className="text-gray-600 dark:text-gray-300">Prayagraj, UP, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-500" />
                <span className="text-gray-600 dark:text-gray-300">BCA - BBDU</span>
              </div>
            </div>

            <Button
              onClick={handleResumeDownload}
              className="inline-flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
