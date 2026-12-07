import { FeaturedMovie } from "./FeaturedMovie";
import { MovieSearch } from "./MovieSearch";
import { HallsCategory } from "./HallsCategory";
import { AllMovies } from "./AllMovies";

export const PageMain = () => {
  return (
    <main className="flex flex-col gap-6 px-4 sm:px-8 sm:gap-8 lg:px-20 ">
      <FeaturedMovie />
      <MovieSearch />
      <HallsCategory />
      <AllMovies />
    </main>
  );
};
