import { FeaturedMovie } from "./FeaturedMovie";
import { MovieSearch } from "./MovieSearch";
import { HallsCategory } from "./HallsCategory";
import { AllMovies } from "./AllMovies";

export const PageMain = () => {
  return (
    <main className="flex flex-col px-20 ">
      <FeaturedMovie />
      <div className="flex flex-col gap-8">
        <MovieSearch />
        <HallsCategory />
        <AllMovies />
      </div>
    </main>
  );
};
