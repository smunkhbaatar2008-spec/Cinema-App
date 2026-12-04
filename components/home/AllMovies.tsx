import { MovieCard } from "./MovieCard";

export const AllMovies = () => {
  return (
    <main className="w-full flex max-h gap-5 px-8 columns-5">
      <MovieCard/>
    </main>
  );
};