import { ListSortDescending } from "lucide-react";
import { Badge } from "../ui/badge";

export const HallsCategory = () => {
  return (
    <div className="w-full flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible scrollbar-none">
      <ListSortDescending className="w-4 h-4 shrink-0" />
      <Badge className="shrink-0 whitespace-nowrap border border-[#D6D3D1] cursor-pointer">All halls</Badge>
      <Badge className="shrink-0 whitespace-nowrap border border-[#D6D3D1] cursor-pointer">Hall A</Badge>
      <Badge className="shrink-0 whitespace-nowrap border border-[#D6D3D1] cursor-pointer">Hall B</Badge>
      <Badge className="shrink-0 whitespace-nowrap border border-[#D6D3D1] cursor-pointer">Hall C</Badge>
      <Badge className="shrink-0 whitespace-nowrap border border-[#D6D3D1] cursor-pointer">Hall D</Badge>
      <Badge className="shrink-0 whitespace-nowrap border border-[#D6D3D1] cursor-pointer">Hall E</Badge>
    </div>
  );
};