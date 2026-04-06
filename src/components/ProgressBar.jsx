import { motion } from "framer-motion";

export default function ProgressBar({ percent }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm mb-2 text-gray-300">
        <span>Discipline Score</span>
        <span>{percent}%</span>
      </div>

      <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6 }}
          className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
        />
      </div>
    </div>
  );
}