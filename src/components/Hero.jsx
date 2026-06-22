import { motion } from "framer-motion"
import logo from "../assets/logo.png"

export default function Hero() {
  return (
    <div className="text-center py-20 relative">

      {/* 🔥 BLURRED BACKGROUND GLOW BEHIND LOGO */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-[#A78BFA] opacity-30 blur-[120px] rounded-full"></div>

      {/* LOGO (ONLY BORDER ADDED) */}
      <motion.img
        src={logo}
        alt="Beautiq Logo"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="
          mx-auto mb-6
          w-40 h-40 md:w-52 md:h-52
          object-cover
          rounded-full
          shadow-2xl
          mix-blend-multiply
          opacity-90
          blur-[0.3px]
          border-4 border-[#1F2937]
        "
      />

      {/* TEXT */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-[#2E1A47]"
      >
        Your glow-up booked instantly
      </motion.h1>

      <p className="mt-3 text-lg md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#EC4899] to-[#8B5CF6] tracking-wide">
        “Let AI design your perfect glow"
      </p>

    </div>
  )
}
