import { ListSortDescending } from "lucide-react";
import { Badge } from "../ui/badge";

export const HallsCategory = () => {
  return (
    <div className="w-full flex gap-2 px-8">
      <ListSortDescending className="w-4 h-4"/>
      <Badge className="border border-[#D6D3D1] cursor-pointer">All halls</Badge>
      <Badge className="border border-[#D6D3D1] cursor-pointer">Hall A</Badge>
      <Badge className="border border-[#D6D3D1] cursor-pointer">Hall B</Badge>
      <Badge className="border border-[#D6D3D1] cursor-pointer">Hall C</Badge>
      <Badge className="border border-[#D6D3D1] cursor-pointer">Hall D</Badge>
      <Badge className="border border-[#D6D3D1] cursor-pointer">Hall E</Badge>
    </div>
  );
};
