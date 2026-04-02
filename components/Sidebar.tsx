import { motion } from "framer-motion";

export default function Sidebar() {
  return (
    <motion.div
      initial={{ x: -50 }}
      animate={{ x: 0 }}
      className="w-64 bg-white/5 border-r border-white/10 p-6"
    >
      <h2 className="text-xl font-bold mb-6">AI CRM</h2>
      <div className="space-y-2">
        <div className="hover:bg-white/10 p-2 rounded">Pipeline</div>
        <div className="hover:bg-white/10 p-2 rounded">Deals</div>
      </div>
    </motion.div>
  );
}