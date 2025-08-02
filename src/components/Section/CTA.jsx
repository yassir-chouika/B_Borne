export const CTA = () => {
  return (
    <section
      className="py-20 parallax bg-fixed"
      style={{
        backgroundImage:
          "url('https://images7.alphacoders.com/617/617037.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 cinzel gradient-text">
          BEGIN YOUR HUNT
        </h2>
        <p className="text-xl mb-12 max-w-2xl mx-auto">
          "The night is long and full of terrors. Find your worth in the waking
          world."
        </p>
        <a
          href="https://www.playstation.com/en-us/games/bloodborne/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-10 py-4 bg-red-900 hover:bg-red-800 text-white font-bold rounded-md text-lg transition duration-300 transform hover:scale-105"
        >
          Purchase on PlayStation Store
        </a>
      </div>
    </section>
  );
};
