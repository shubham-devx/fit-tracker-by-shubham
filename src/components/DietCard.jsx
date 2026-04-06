import { motion } from "framer-motion";

export default function DietCard({ item, checked, onToggle }) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}   // ✅ CLICK ANYWHERE
      className={`cursor-pointer p-4 rounded-xl mb-3 flex justify-between items-center 
      ${checked 
        ? "bg-green-500/20 border border-green-400" 
        : "bg-white/5 border border-white/10"
      }`}
    >
      <div>
        <p className="text-xs text-gray-400">{item.time}</p>
        <p className="text-md font-medium">{item.task}</p>
      </div>

      {/* Visual checkbox (not blocking click) */}
      <div
        className={`w-6 h-6 rounded-md border flex items-center justify-center
        ${checked ? "bg-green-500 border-green-500" : "border-gray-400"}`}
      >
        {checked && "✔"}
      </div>
    </motion.div>
  );
}