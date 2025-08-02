import { SectionTitle } from "../UI/SectionTitle";

export const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
    >
      {/* Background texture/pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-transparent"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="ABOUT THE HUNT" />

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image Section */}
          <div className="md:w-1/2 relative group">
            <div className="relative overflow-hidden rounded-2xl border border-gray-700 group-hover:border-red-800 transition-all duration-500">
              <img
                src="/Hunter_standing_in_Yharnam.jpg"
                alt="Hunter standing in Yharnam"
                className="w-full h-auto transform group-hover:scale-110 transition-all duration-700 cursor-pointer"
              />
              {/* Image overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Decorative corner elements */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Subtle glow effect behind image */}
            <div className="absolute inset-0 bg-red-900/20 rounded-2xl blur-xl scale-105 opacity-0 group-hover:opacity-50 transition-opacity duration-700 -z-10"></div>
          </div>

          {/* Content Section */}
          <div className="md:w-1/2 space-y-6">
            <div className="border-l-4 border-red-600 pl-6">
              <h3 className="text-3xl font-bold mb-4 cinzel bg-gradient-to-r from-red-200 via-red-100 to-orange-200 bg-clip-text text-transparent">
                Face Your Fears
              </h3>
            </div>

            <div className="space-y-4 text-gray-300">
              <p className="leading-relaxed text-lg hover:text-white transition-colors duration-300">
                Bloodborne is a 2015 action role-playing game developed by
                FromSoftware and published by Sony Computer Entertainment for
                the PlayStation 4.
              </p>
              <p className="leading-relaxed hover:text-white transition-colors duration-300">
                Set in the Gothic, nightmarish world of Yharnam, you play as a
                Hunter seeking the source of a spreading scourge of beasts that
                has engulfed the city. The cure? Blood ministration—however
                nothing in Yharnam is as it seems.
              </p>
              <p className="leading-relaxed hover:text-white transition-colors duration-300">
                Armed with a variety of unique Trick Weapons and guns, you must
                navigate the perilous streets of Yharnam and uncover its darkest
                secrets to survive.
              </p>
            </div>

            {/* Enhanced features grid */}
            <div className="mt-8 p-6 bg-gray-900/50 rounded-xl border border-gray-700 hover:border-red-800 transition-colors duration-500">
              <h4 className="text-lg font-semibold mb-4 text-red-300 cinzel">
                Game Features
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="group flex items-center p-3 rounded-lg bg-black/40 hover:bg-red-900/20 transition-all duration-300">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-600/20 group-hover:bg-red-600/40 transition-colors duration-300 mr-3">
                    <i className="fas fa-skull text-red-400 text-sm"></i>
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    Intense Combat
                  </span>
                </div>

                <div className="group flex items-center p-3 rounded-lg bg-black/40 hover:bg-red-900/20 transition-all duration-300">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-600/20 group-hover:bg-red-600/40 transition-colors duration-300 mr-3">
                    <i className="fas fa-moon text-red-400 text-sm"></i>
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    Atmospheric World
                  </span>
                </div>

                <div className="group flex items-center p-3 rounded-lg bg-black/40 hover:bg-red-900/20 transition-all duration-300">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-600/20 group-hover:bg-red-600/40 transition-colors duration-300 mr-3">
                    <i className="fas fa-khanda text-red-400 text-sm"></i>
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    Trick Weapons
                  </span>
                </div>

                <div className="group flex items-center p-3 rounded-lg bg-black/40 hover:bg-red-900/20 transition-all duration-300">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-600/20 group-hover:bg-red-600/40 transition-colors duration-300 mr-3">
                    <i className="fas fa-book-dead text-red-400 text-sm"></i>
                  </div>
                  <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                    Deep Lore
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
