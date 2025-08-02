export const Footer = () => {
  return (
    <footer className="bg-black py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <img
              src="/s_b.png"
              alt="Bloodborne Logo"
              className="h-10 w-auto"
            />
            <p className="mt-4 text-gray-500">
              © 2023 Bloodborne. All rights reserved.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <p className="mb-4 text-gray-400">Developed by FromSoftware</p>
            <p className="mb-4 text-gray-400">
              Published by Sony Computer Entertainment
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-instagram text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <i className="fab fa-youtube text-xl"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>This is an unofficial fan page for demonstration purposes only.</p>
        </div>
      </div>
    </footer>
  );
};
