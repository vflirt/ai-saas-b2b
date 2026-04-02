import { motion } from "framer-motion";

export default function Pipeline({ onSelect }: any) {
  return (
    <motion.div whileHover={{ scale: 1.02 }}>
      <div
        onClick={onSelect}
        className="p-6 bg-white/5 border border-red-500/30 rounded-xl cursor-pointer"
      >
        Acme Corp — €4,200 (stuck)
      </div>
    </motion.div>
  );
}