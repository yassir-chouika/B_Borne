export const CharacterCard = ({ character }) => {
  return (
    <div className="group relative bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 border border-gray-700 hover:border-red-800 hover:shadow-red-900/30">
      {/* Ambient glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/20 via-transparent to-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      {/* Corner decorative elements */}
      <div className="absolute top-0 left-0 w-12 h-12 bg-gradient-to-br from-red-800/40 to-transparent rounded-xl"></div>
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-orange-800/30 to-transparent"></div>

      <div className="relative z-10">
        {/* Image container with overlay effects */}
        <div className="relative overflow-hidden">
          <img
            src={character.image}
            alt={character.name}
            className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

          {/* Character name overlay on image */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-bold cinzel bg-gradient-to-r from-red-200 via-white to-orange-200 bg-clip-text text-transparent drop-shadow-lg">
              {character.name}
            </h3>
          </div>

          {/* Subtle border effect */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-red-800/50 transition-colors duration-300"></div>
        </div>

        {/* Content section */}
        <div className="p-6 space-y-4">
          {/* Quote section with enhanced styling */}
          <div className="relative">
            <div className="absolute -left-2 top-0 w-1 h-full bg-gradient-to-b from-red-600 to-orange-600 rounded-full opacity-60"></div>
            <blockquote className="pl-4 italic text-gray-300 text-sm md:text-base leading-relaxed border-l-0">
              "{character.quote}"
            </blockquote>
          </div>

          {/* Description with improved typography */}
          <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-600 group-hover:border-red-800/50 transition-colors duration-300">
            <p className="text-gray-200 leading-relaxed text-sm md:text-base">
              {character.description}
            </p>
          </div>
        </div>
      </div>

      {/* Subtle inner glow */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-900/5 to-orange-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
};
