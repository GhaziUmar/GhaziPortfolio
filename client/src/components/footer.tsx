export function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Ghazi Umar</h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Data Analytics Professional passionate about transforming data into actionable business insights.
          </p>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://linkedin.com/in/ghazi-umar-23335726b"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors text-xl"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="mailto:ghaziumar122@gmail.com"
              className="text-gray-400 hover:text-blue-500 transition-colors text-xl"
            >
              <i className="fas fa-envelope"></i>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-500 transition-colors text-xl"
            >
              <i className="fab fa-github"></i>
            </a>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm">
              © 2024 Ghazi Umar. All rights reserved. Built with passion for data analytics.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
