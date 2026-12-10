import { PageHeader } from "@/components/home/PageHeader";
import { PageFooter } from "@/components/home/PageFooter";
import { HeroSection } from "@/components/MovieDetail/HeroSection";
import { BookingSection } from "@/components/MovieDetail/BookingSection";
import { getMovieById } from "@/lib/tmdb";

type DetailPageProps = {
  params: Promise<{ id: string }>;
};

const DetailPage = async ({ params }: DetailPageProps) => {
  const { id } = await params;
  const movie = await getMovieById(id);

  return (
    <div className="flex w-full flex-col">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <PageHeader />
      </div>
      <HeroSection movie={movie} />
      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-8">
        <BookingSection movieId={movie.id} hall={movie.hall ? `Hall ${movie.hall}` : "Hall"} times={movie.time ? [movie.time] : []} />
      </div>
      <PageFooter/>
    </div>
  );
};

export default DetailPage;
