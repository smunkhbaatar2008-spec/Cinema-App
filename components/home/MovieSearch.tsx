import { Search } from "lucide-react";
import { Input } from "../ui/input";

export const MovieSearch = () => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
      <span className="flex items-baseline gap-3 text-2xl sm:text-3xl font-bold">
        Now showing
        <p className="text-sm text-[#737373] font-normal whitespace-nowrap">20 movies</p>
      </span>
      <Input
        className="w-full sm:max-w-72 h-11"
        placeholder="Find your next movie…"
      />
    </div>
  );
};