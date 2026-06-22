import { useState } from "react"
import logo from "../assets/logo.png"
import { motion } from "framer-motion"

export default function WelcomeScreen({ onContinue }) {
  const [agree, setAgree] = useState(false)

  return (
    <div className="fixed inset-0 bg-[#111827] flex flex-col items-center justify-center z-50 px-6 text-center">

      {/* LOGO */}
      <motion.img
        src={logo}
        className="h-24 w-24 rounded-full mb-4 border border-white/20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      />

      {/* TITLE */}
      <h1 className="text-4xl font-bold text-white">
        Beautiq
      </h1>

      {/* TAGLINE */}
      <p className="mt-2 text-gray-300">
        Blend with Beauty ✨
      </p>

      {/* PRIVACY BOX */}
      <div className="mt-8 max-w-md text-sm text-gray-400 leading-6">
        <p>
          Welcome to Beautiq. By continuing, you agree that your data may be used
          to personalize salon recommendations, AI suggestions, and booking experience.
        </p>
      </div>

      {/* CHECKBOX */}
      <div className="mt-6 flex items-center gap-2">
        <input
          type="checkbox"
          checked={agree}
          onChange={() => setAgree(!agree)}
          className="accent-purple-500"
        />
        <span className="text-gray-300 text-sm">
          I agree to Privacy Policy
        </span>
      </div>

      {/* BUTTON */}
      <button
        disabled={!agree}
        onClick={onContinue}
        className={`mt-5 px-6 py-2 rounded-xl font-medium transition
          ${agree
            ? "bg-purple-600 hover:bg-purple-700 text-white"
            : "bg-gray-700 text-gray-400 cursor-not-allowed"
          }`}
      >
        Continue
      </button>
    </div>
  )
}
