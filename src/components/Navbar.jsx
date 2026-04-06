import { Flame } from "lucide-react";

export default function Navbar() {
  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/10">
      <div className="flex justify-between items-center p-4 text-white">
        <h1 className="text-lg font-bold flex items-center gap-2">
          <Flame className="text-green-400" />
          ShubhamFit
        </h1>

        <p className="text-sm text-gray-300">
          Stay Consistent 🚀
        </p>
      </div>
    </div>
  );
}