"use client";
import { motion } from "framer-motion";

type Props = {
  id: string;
  name: string;
  origin: string;
  description: string;
  gradient: string;
  selected: boolean;
  onSelect: () => void;
};

export default function SystemCard({
  name,
  origin,
  description,
  gradient,
  selected,
  onSelect,
}: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onSelect}
      className={`
        cursor-pointer p-6 rounded-3xl border transition-all
        ${selected ? "border-white bg-white/10" : "border-white/10"}
      `}
    >
      <div className={`h-2 w-full rounded-full bg-gradient-to-r ${gradient}`} />

      <h2 className="text-2xl font-bold mt-4">{name}</h2>
      <p className="text-white/60 text-sm">{origin}</p>

      <p className="mt-3 text-white/80">{description}</p>

      {selected && (
        <div className="mt-4 text-green-400 font-semibold">
          ✓ Selected
        </div>
      )}
    </motion.div>
  );
}
