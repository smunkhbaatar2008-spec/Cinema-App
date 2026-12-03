import { Search } from "lucide-react";
import { Input } from "../ui/input";

export const MovieSearch = () => {
  return (
    <div className="flex justify-between items-center px-8 pt-12">
      <span className="flex gap-3 text-3xl font-bold items-center">
        Now showing
        <p className="text-sm text-[#737373] font-normal">20 movies</p>
      </span>
      <Input className="max-w-72 w-full h-11" placeholder="Find your next movie…" />
    </div>
  );
};
