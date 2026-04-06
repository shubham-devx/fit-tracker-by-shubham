import { Home, BarChart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BottomNav() {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-0 w-full bg-black/80 backdrop-blur-md border-t border-white/10 flex justify-around py-3">
      
      <button
        onClick={() => navigate("/")}
        className="flex flex-col items-center text-green-400"
      >
        <Home size={20} />
        <span className="text-xs">Home</span>
      </button>

      <button
        onClick={() => navigate("/stats")}
        className="flex flex-col items-center text-gray-400"
      >
        <BarChart size={20} />
        <span className="text-xs">Stats</span>
      </button>
    </div>
  );
}