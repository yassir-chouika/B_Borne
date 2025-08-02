import { SectionTitle } from "../UI/SectionTitle";
import { GalleryItem } from "../UI/GalleryItem";
import { galleryData } from "../../assets/data/gallery";

export const Gallery = () => {
  return (
    <section
      id="gallery"
      className="relative py-20 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
    >
      {/* Atmospheric background effects */}
      <div className="absolute inset-0">
        {/* Subtle animated particles */}
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-red-600/20 rounded-full animate-pulse"></div>
        <div
          className="absolute top-1/2 right-1/4 w-1 h-1 bg-orange-500/30 rounded-full animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-red-400/25 rounded-full animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>

        {/* Subtle grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)
            `,
            backgroundSize: "30px 30px",
          }}
        ></div>

        {/* Dark vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced section title area */}
        <div className="text-center mb-16">
          <SectionTitle title="GALLERY" />

          {/* Decorative subtitle */}
          <div className="mt-6">
            <p className="text-gray-400 text-lg italic tracking-wide">
              Witness the <span className="text-red-400">Hunt</span> Through
              Images
            </p>

            {/* Decorative line with blood droplet effect */}
            <div className="flex items-center justify-center mt-4">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-red-800"></div>
              <div className="w-2 h-2 bg-red-600 rounded-full mx-3 animate-pulse"></div>
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-red-800"></div>
            </div>
          </div>
        </div>

        {/* Enhanced gallery grid with staggered animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryData.map((item, index) => (
            <div
              key={index}
              className="group relative transform transition-all duration-500 hover:scale-105"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: "fadeInUp 0.8s ease-out forwards",
              }}
            >
              {/* Glowing border effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600/0 via-red-600/20 to-red-600/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>

              {/* Enhanced gallery item wrapper */}
              <div className="relative bg-gradient-to-br from-gray-900/50 to-black/80 rounded-lg overflow-hidden backdrop-blur-sm border border-gray-800/50 group-hover:border-red-800/30 transition-all duration-300">
                <GalleryItem item={item} />

                {/* Subtle overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-3">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-red-700"></div>
            <div className="text-red-500/60 text-xs font-semibold tracking-[0.2em] uppercase">
              The Hunt Continues
            </div>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-red-700"></div>
          </div>
        </div>
      </div>

      {/* CSS keyframes for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};
