import { useState } from "react"

export default function PrivacyPage({ onContinue }) {
  const [agree, setAgree] = useState(false)

  return (
    <div className="fixed inset-0 bg-white flex flex-col justify-center items-center px-6 z-50">

      <h1 className="text-2xl font-bold text-[#1F2937] mb-6">
        Privacy & Disclaimer
      </h1>

      <div className="max-w-xl text-sm text-gray-600 space-y-4">
        <p>
          Beautiq is an AI-powered beauty platform that helps users discover salons and services.
          The recommendations provided are based on user preferences and AI models, and may vary.
        </p>

        <p>
          We do not guarantee service quality from third-party salons. Users are advised to verify
          details before booking any service.
        </p>

        <p>
          By continuing, you agree to share basic data for improving recommendations and user experience.
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2">
        <input type="checkbox" onChange={() => setAgree(!agree)} />
        <span className="text-sm">I agree to the Privacy Policy</span>
      </div>

      <button
        disabled={!agree}
        onClick={onContinue}
        className={`mt-4 px-6 py-2 rounded-lg text-white ${
          agree ? "bg-[#5B21B6]" : "bg-gray-400"
        }`}
      >
        Continue
      </button>

    </div>
  )
}
