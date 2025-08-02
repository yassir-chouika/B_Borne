export const WeaponCard = ({ weapon }) => {
  return (
    <div className="group relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-red-800 hover:shadow-2xl hover:shadow-red-900/20 transition-all duration-500 transform hover:-translate-y-1">
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 to-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-red-800/30 to-transparent rounded-xl"></div>

      <div className="relative z-10 flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3">
          <div className="relative overflow-hidden rounded-lg border border-gray-600 hover:border-red-700 transition-colors duration-300">
            <img
              src={weapon.image}
              alt={weapon.name}
              className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </div>

        <div className="md:w-2/3 space-y-4">
          <div className="border-b border-gray-700 pb-3">
            <h3 className="text-3xl font-bold mb-2 cinzel bg-gradient-to-r from-red-200 via-red-100 to-orange-200 bg-clip-text text-transparent">
              {weapon.name}
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
              {weapon.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-600 hover:border-red-800 transition-colors duration-300">
              <span className="block text-xs font-semibold uppercase tracking-wider blood-text mb-1">
                Type
              </span>
              <span className="text-white font-medium">{weapon.type}</span>
            </div>

            <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-600 hover:border-red-800 transition-colors duration-300">
              <span className="block text-xs font-semibold uppercase tracking-wider blood-text mb-1">
                Scaling
              </span>
              <span className="text-white font-medium">{weapon.scaling}</span>
            </div>

            <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-600 hover:border-red-800 transition-colors duration-300">
              <span className="block text-xs font-semibold uppercase tracking-wider blood-text mb-1">
                Unique Trait
              </span>
              <span className="text-white font-medium">{weapon.trait}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
