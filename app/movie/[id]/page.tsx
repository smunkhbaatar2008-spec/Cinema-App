import { PageHeader } from "@/components/home/PageHeader";
import { HeroSection } from "@/components/MovieDetail/HeroSection";
import { getMovieById } from "@/lib/tmdb";

type DetailPageProps = {
  params: Promise<{ id: string }>;
};

const DetailPage = async ({ params }: DetailPageProps) => {
  const { id } = await params;
  const movie = await getMovieById(id);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 sm:px-8 sm:gap-8">
      <PageHeader />
      <HeroSection movie={movie} />
    </div>
  );
};

export default DetailPage;