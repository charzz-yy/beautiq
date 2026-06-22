import { useState } from "react"

import SplashScreen from "../components/SplashScreen"
import PrivacyPage from "../components/PrivacyPage"

import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Categories from "../components/Categories"
import SalonGrid from "../components/SalonGrid"
import AIChatbot from "../components/AIChatbot"

export default function HomePage() {
  const [step, setStep] = useState("splash")

  // 🟣 STEP 1: SPLASH SCREEN
  if (step === "splash") {
    return (
      <SplashScreen onFinish={() => setStep("privacy")} />
    )
  }

  // 🟣 STEP 2: PRIVACY PAGE
  if (step === "privacy") {
    return (
      <PrivacyPage onContinue={() => setStep("home")} />
    )
  }

  // 🟣 STEP 3: MAIN HOME PAGE
  return (
    <div className="bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#DDD6FE] min-h-screen">

      <Navbar />

      <Hero />

      <Categories />

      {/* TITLE */}
      <div className="text-center mt-10">
        <h2 className="text-3xl font-bold text-[#2E1A47]">
          Top Salons Near You
        </h2>
      </div>

      <div id="salons">
  <SalonGrid />
</div>

      <AIChatbot />

    </div>
  )
}
