import { useState } from "react";
import { dietPlan } from "../data/dietData";
import DietCard from "../components/DietCard";
import ProgressBar from "../components/ProgressBar";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import {
  saveData,
  getData,
  getTodayKey,
  calculatePercent
} from "../utils/localStorage";

import {
  saveData,
  getData,
  getTodayKey,
  calculatePercent,
} from "../utils/localStorage";

export default function Dashboard() {
  const todayKey = getTodayKey();

  const [data, setData] = useState(getData(todayKey) || {});

  const toggle = (index) => {
    const updated = { ...data, [index]: !data[index] };
    setData(updated);
    saveData(todayKey, updated);
  };

  const percent = calculatePercent(data, dietPlan.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white pb-20">
      
      <Navbar />

      <div className="p-4">
        <ProgressBar percent={percent} />

        {dietPlan.map((item, index) => (
          <DietCard
            key={index}
            item={item}
            checked={data[index] || false}
            onToggle={() => toggle(index)}
          />
        ))}
      </div>

      <BottomNav />
    </div>
  );
}