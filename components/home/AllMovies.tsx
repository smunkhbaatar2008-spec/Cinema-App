import { getNowPlayingMovies } from "@/lib/tmdb";
import { MovieCard } from "./MovieCard";

export const AllMovies = async () => {
  const movies = await getNowPlayingMovies();

  return (
    

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    
  );
};
