import { SectionTitle } from "../UI/SectionTitle";

export const Lore = () => {
  return (
    <section
      id="lore"
      className="py-20 parallax bg-fixed relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images8.alphacoders.com/670/670181.jpg')",
      }}
    >
      {/* Enhanced overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black/90"></div>

      {/* Subtle animated particles effect */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <div
          className="absolute top-3/4 right-1/3 w-1 h-1 bg-orange-400 rounded-full animate-ping"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-red-400 rounded-full animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="THE LORE OF YHARNAM" />

        <div className="relative group">
          {/* Main content card with enhanced styling */}
          <div className="bg-gradient-to-br from-gray-900/90 via-black/90 to-gray-900/90 p-8 rounded-2xl shadow-2xl border border-gray-700 hover:border-red-800/50 transition-all duration-500 backdrop-blur-sm">
            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-red-800/30 rounded-tl-2xl"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-red-800/30 rounded-br-2xl"></div>

            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/5 to-orange-900/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl"></div>

            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="w-1 h-8 bg-gradient-to-b from-red-600 to-red-900 rounded-full mr-4"></div>
                <h3 className="text-3xl font-bold cinzel bg-gradient-to-r from-red-200 via-red-100 to-orange-200 bg-clip-text text-transparent">
                  A City Consumed by Blood
                </h3>
              </div>

              <div className="space-y-6 text-gray-200">
                <div className="relative pl-6">
                  <div className="absolute left-0 top-2 w-2 h-2 bg-red-600 rounded-full opacity-60"></div>
                  <p className="leading-relaxed text-base">
                    Yharnam, the gothic city where Bloodborne takes place, is
                    renowned for its medical advance in blood ministration. The{" "}
                    <span className="text-red-300 font-medium">
                      Healing Church
                    </span>
                    , the governing body in Bloodborne, distributes the "holy
                    medium" which is blood taken from the Chalice Dungeons. This
                    blood is said to have miraculous healing properties but
                    comes at a terrible cost.
                  </p>
                </div>

                <div className="relative pl-6">
                  <div className="absolute left-0 top-2 w-2 h-2 bg-red-600 rounded-full opacity-60"></div>
                  <p className="leading-relaxed text-base">
                    Consumers of the blood can become afflicted with a disease
                    known as the{" "}
                    <span className="text-orange-300 font-medium">
                      Ashen Blood illness
                    </span>
                    , which transforms them into horrific, bloodthirsty beasts.
                    The Healing Church formed the{" "}
                    <span className="text-red-300 font-medium">
                      Hunter's Workshop
                    </span>
                    {" "}to deal with the growing scourge of beasts, but their
                    methods were horrific and their secrets even darker.
                  </p>
                </div>

                <div className="relative pl-6">
                  <div className="absolute left-0 top-2 w-2 h-2 bg-red-600 rounded-full opacity-60"></div>
                  <p className="leading-relaxed text-base">
                    As the night of the hunt progresses, the thin veil between
                    reality and nightmare begins to tear, revealing{" "}
                    <span className="text-purple-300 font-medium">
                      cosmic horrors
                    </span>{" "}
                    beyond human comprehension that have manipulated Yharnam's
                    fate from behind the scenes.
                  </p>
                </div>
              </div>

              {/* Enhanced blockquote */}
              <div className="relative mt-10 mb-4">
                <div className="absolute -left-2 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 via-red-700 to-red-900 rounded-full"></div>
                <div className="bg-gradient-to-r from-red-950/30 to-transparent p-6 rounded-r-lg border-l-4 border-red-700">
                  <div className="flex items-start">
                    <div className="text-6xl text-red-600/30 font-serif leading-none mr-4">
                      "
                    </div>
                    <div>
                      <p className="text-xl italic text-red-100 leading-relaxed">
                        The blood makes us human, makes us more than human,
                        makes us human no more.
                      </p>
                      <div className="flex justify-end mt-3">
                        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-red-600"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle shadow effect */}
          <div className="absolute inset-0 bg-black/20 rounded-2xl transform translate-x-1 translate-y-1 -z-10"></div>
        </div>
      </div>
    </section>
  );
};
