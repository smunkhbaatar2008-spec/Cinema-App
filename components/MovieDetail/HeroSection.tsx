import { Button } from "@base-ui/react";
import Image from "next/image";
import { MovieDetail } from "@/lib/tmdb";

type HeroSectionProps = {
  movie: MovieDetail;
};

export const HeroSection = ({ movie }: HeroSectionProps) => {
  return (
    <div className="w-full flex flex-1 flex-col px-8 py-10 gap-8">
      <Button>Back to movies</Button>
      <div className="w-full flex flex-1">
        <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} width={500} height={300} />
      </div>
    </div>
  );
};
