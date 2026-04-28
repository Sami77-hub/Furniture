import React from "react";
import { motion } from "framer-motion";

export default function Button({ children, variant = "primary", onClick }) {
  const base = "px-6 py-3 text-sm tracking-wide transition-all duration-300 font-body";
  const styles = {
    primary: "bg-charcoal text-white hover:bg-black",
    ghost: "border border-charcoal hover:bg-charcoal hover:text-white",
    gold: "bg-[#C6A97E] text-white hover:opacity-90"
  };
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </motion.button>
  );
}