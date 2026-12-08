import { getNowPlayingMovies } from "@/lib/tmdb";
import { MovieCard } from "./MovieCard";

type AllMoviesProps = {
  q?: string;
  hall?: string;
};

export const AllMovies = async ({ q, hall }: AllMoviesProps) => {
  const movies = await getNowPlayingMovies();

  const filteredMovies = movies.filter((movie) => {
    const matchesQuery = q ? movie.title.toLowerCase().includes(q.toLowerCase()) : true;
    return matchesQuery;
  });

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {filteredMovies.length === 0 ? <p className="col-span-full text-[#737373]">Kino oldsongui.</p> : filteredMovies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
    </div>
  );
};
