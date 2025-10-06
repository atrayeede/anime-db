const AnimeCard = ({ anime }) => {
  return (
    <div className="cursor-pointer rounded-lg bg-slate-800 p-2 text-center shadow-lg transition-transform duration-300 hover:scale-105">
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="h-64 w-full rounded-md object-cover"
      />
      <h3 className="mt-2 h-12 font-semibold text-white">{anime.title}</h3>
    </div>
  );
};

export default AnimeCard;