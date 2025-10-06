import AnimeCard from './AnimeCard';

const AnimeGrid = ({ animeList }) => {
  return (
    <div className="mt-8 grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {animeList.map((anime) => (
        <AnimeCard key={anime.mal_id} anime={anime} />
      ))}
    </div>
  );
};

export default AnimeGrid;