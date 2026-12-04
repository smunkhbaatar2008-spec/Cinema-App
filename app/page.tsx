import { PageFooter } from "@/components/home/PageFooter";
import { PageHeader } from "@/components/home/PageHeader";
import { PageMain } from "@/components/home/PageMain";
import { getNowPlayingMovies, requestMovieData } from "@/lib/tmdb";

const HomePage = async () => {
  const movies = await getNowPlayingMovies;

  return (
    <main className="w-screen flex flex-col">
      <PageHeader />
      <PageMain />
      <PageFooter />
    </main>
  );
};
export default HomePage;
