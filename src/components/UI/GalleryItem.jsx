export const GalleryItem = ({ item }) => {
  return (
    <div className="group relative overflow-hidden rounded-lg">
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
      />
      <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
        <p className="text-white font-bold text-xl">{item.title}</p>
      </div>
    </div>
  );
};
