import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import { dietPlan } from "../data/dietData";
import {
  saveData,
  getData,
  getTodayKey,
  calculatePercent
} from "../utils/localStorage";

import {
  getData,
  calculatePercent,
} from "../utils/localStorage";

export default function History() {

  const getLast7Days = () => {
    let result = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);

      const key = d.toDateString();
      const saved = getData(key) || {};

      const percent = calculatePercent(saved, dietPlan.length);

      result.push({
        day: d.toLocaleDateString("en-US", { weekday: "short" }),
        percent,
      });
    }

    return result;
  };

  const data = getLast7Days();

  const avg =
    Math.round(
      data.reduce((acc, curr) => acc + curr.percent, 0) / data.length
    ) || 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white pb-20">
      
      <Navbar />

      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">📊 Your Performance</h1>

        {/* 🔥 Weekly Average */}
        <div className="mb-6 bg-green-500/10 border border-green-400 p-4 rounded-xl">
          <p className="text-sm text-gray-400">Weekly Average</p>
          <p className="text-2xl font-bold text-green-400">{avg}%</p>
        </div>

        {/* 🔥 Daily Progress */}
        {data.map((item, i) => (
          <div key={i} className="mb-3">
            <div className="flex justify-between text-sm mb-1">
              <span>{item.day}</span>
              <span>{item.percent}%</span>
            </div>

            <div className="bg-gray-700 h-3 rounded">
              <div
                className="bg-green-500 h-3 rounded"
                style={{ width: `${item.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}