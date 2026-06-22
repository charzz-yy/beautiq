import { useEffect } from "react"
import logo from "../assets/logo.png"
import { motion } from "framer-motion"

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div className="fixed inset-0 bg-[#111827] flex flex-col items-center justify-center z-50">

      {/* LOGO */}
      <motion.img
        src={logo}
        className="h-28 w-28 rounded-full border border-white/20 mb-5"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* TITLE */}
      <h1 className="text-5xl font-bold text-white">
        Beautiq
      </h1>

      {/* TAGLINE */}
      <p className="mt-3 text-lg text-gray-300">
        Blend with Beauty 
      </p>

    </div>
  )
}
