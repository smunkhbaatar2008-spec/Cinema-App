import { Clapperboard, ScanSquare, Moon } from "lucide-react";
import { Button } from "../ui/button";

export const PageHeader = () => {
  return (
    <header className="w-full h-16.25 pb-px border-b flex items-center justify-between border-[#D6D3D1] px-20">
      <span className="flex gap-1.5 items-center">
        <Clapperboard className="w-9.5 h-9.5 bg-[#9F0712] rounded-xl p-2 text-white" />
        <h1 className="font-black text-2xl">Box</h1>
        <h1 className="font-black text-2xl">Office</h1>
      </span>
      <div className="flex gap-4 items-center">
        <span className="text-sm">Now showing</span>
        <Button className={"w-8 h-8 cursor-pointer hover:bg-gray-100"}>
          <ScanSquare className="w-4 h-4" />
        </Button>
        <Button className={"w-8 h-8 cursor-pointer hover:bg-gray-100"}>
          <Moon className="w-4 h-4" />
        </Button>
      </div>
    </header>
  );
};
