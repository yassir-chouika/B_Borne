export const Hero = () => {
  return (
    <header
      className="relative pt-16 h-screen flex items-center justify-center parallax overflow-hidden"
      id="hero"
    >
      {/* Background image using img tag */}
      <img
        src="/hero_bg.png"
        alt="Bloodborne background"
        className="absolute inset-0 w-full h-full object-cover z-25 opacity-75"
      />

      {/* Animated background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90 z-10"></div>

      {/* Subtle moving particles effect */}
      <div className="absolute inset-0 z-20">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-red-400 rounded-full opacity-30 animate-pulse"></div>
        <div
          className="absolute top-1/3 right-1/3 w-1 h-1 bg-orange-400 rounded-full opacity-40 animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-1/2 left-1/2 w-1 h-1 bg-red-300 rounded-full opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-2/3 right-1/4 w-1 h-1 bg-yellow-400 rounded-full opacity-30 animate-pulse"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/50 z-30"></div>

      <div className="relative z-30 text-center px-4 max-w-5xl mx-auto">
        {/* Enhanced title with better animation */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 cinzel bg-gradient-to-r from-red-200 via-orange-200 to-red-300 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
            BLOODBORNE
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent mx-auto opacity-60"></div>
        </div>

        {/* Enhanced subtitle */}
        <div className="relative mb-12">
          <p className="text-xl md:text-3xl lg:text-4xl font-light text-gray-200 italic tracking-wide leading-relaxed">
            <span className="text-red-300">"</span>
            Fear the Old Blood
            <span className="text-red-300">"</span>
          </p>
          <div className="absolute -top-2 -left-4 text-6xl text-red-800/20 font-serif">
            "
          </div>
          <div className="absolute -bottom-4 -right-4 text-6xl text-red-800/20 font-serif rotate-180">
            "
          </div>
        </div>

        {/* Enhanced buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="#about"
            className="group relative px-10 py-4 bg-gradient-to-r from-red-900 to-red-800 hover:from-red-800 hover:to-red-700 text-white font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-900/50 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            <span className="relative flex items-center justify-center gap-2">
              Begin the Hunt
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
          </a>

          <a
            href="https://www.playstation.com/en-us/games/bloodborne/"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-4 border-2 border-red-800 text-red-300 hover:bg-red-900 hover:text-white hover:border-red-700 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-900/30 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/0 to-red-900/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative flex items-center justify-center gap-2">
              Purchase Now
              <svg
                className="w-5 h-5 transform group-hover:rotate-12 transition-transform duration-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      {/* Enhanced bottom gradient with animated blood drip effect */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-20"></div>
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-red-900/30 to-transparent z-20"></div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-30">
        <div className="w-6 h-10 border-2 border-red-400/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-red-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </header>
  );
};
