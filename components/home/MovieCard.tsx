import { Badge } from "../ui/badge";
import { Clock, Star } from "lucide-react";

export const MovieCard = () => {
  return (
    <div className="max-w-56.75 w-full h-111.25 border border-[#D6D3D1] overflow-hidden flex-col rounded-xl">
      <div className="w-full h-85 flex-col flex justify-between bg-black rounded-xl text-white p-3 mb-4">
        <Badge className="border border-[#FFFFFF33] bg-[#00000099]">Hall A</Badge>
        <span className="flex items-center gap-1">
          <Star className="w-3 h-3" />
          <p className="text-sm">7.5</p>
        </span>
      </div>
      <div className="px-3 flex flex-col">
        <span className="font-semibold">Resident Evil</span>
        <span className="text-[#737373] text-[12px] mb-3">Horror · Sci-Fi</span>
        <span className="text-[11px] text-[#737373] flex items-center gap-1.5">
          <Clock className="w-3 h-3" />
          Daily · 10:00
        </span>
      </div>
    </div>
  );
};
