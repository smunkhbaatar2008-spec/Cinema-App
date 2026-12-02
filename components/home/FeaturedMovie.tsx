import { ArrowRight, CalendarDays, Star, TicketSlash } from "lucide-react";
import { Button } from "../ui/button";

export const FeaturedMovie = () => {
  return (
    <div className="flex flex-col w-full h-124 rounded-3xl bg-black text-white px-20 justify-center gap-7">
      <span className="flex font-semibold text-sm"> FEATURED SCREENING</span>
      <h1 className="font-black text-7xl">Resident Evil</h1>
      <div className="flex gap-3 items-center">
        <Star className="w-3 h-3 " />
        <span className="font-semibold text-sm">7.5</span>
        <h1>|</h1>
        <p className="text-[#D4D4D8]">Horror · Sci-Fi · Adventure</p>
      </div>
      <span className="text-sm text-[#D4D4D8]">Medical courier Bryan unwittingly finds himself fighting for survival as one fateful, horrifying night collapses around him in chaos.</span>
      <div className="flex gap-3">
        <Button className={"w-43.5 h-12 rounded-xl bg-[#82181A] cursor-pointer"}>
          <TicketSlash />
          Get tickets
          <ArrowRight />
        </Button>
        <Button className={"w-34 h-11 rounded-xl border border-white"}>
          <CalendarDays />
          Browse lineup
        </Button>
      </div>
    </div>
  );
};
