import Image from "next/image";
import { Badge } from "../ui/badge";
import { Clock, Star } from "lucide-react";

type MovieCardProps = {
  movie: Movie & { hall: string; time: string };
};

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <div className="max-w-56.75 w-full h-111.25 border border-[#D6D3D1] overflow-hidden flex-col rounded-xl cursor-pointer group">
      <div className="relative w-full h-85 flex flex-col justify-between bg-black rounded-xl text-white p-3 mb-4 overflow-hidden">
        {movie.poster_path && (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            sizes="227px"
            className="object-cover rounded-xl transition-transform duration-500 ease-in-out group-hover:scale-110"
          />
        )}

        <Badge className="relative z-10 border border-[#FFFFFF33] bg-[#00000099]">
          Hall {movie.hall}
        </Badge>

        <span className="relative z-10 flex items-center gap-1">
          <Star className="w-3 h-3" />
          <p className="text-sm">{movie.vote_average.toFixed(1)}</p>
        </span>
      </div>

      <div className="px-3 flex flex-col">
        <span className="font-semibold truncate">{movie.title}</span>
        <span className="text-[#737373] text-[12px] mb-3">{movie.release_date?.slice(0, 4)}</span>
        <span className="text-[11px] text-[#737373] flex items-center gap-1.5">
          <Clock className="w-3 h-3" />
          Daily · {movie.time}
        </span>
      </div>
    </div>
  );
};