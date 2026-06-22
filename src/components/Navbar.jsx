import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Mic,
  MapPin,
  Sparkles,
  ScanFace,
  Scissors,
  Heart,
  Settings,
  Info,
  X,
  User,
  Moon,
  Bell,
  Sun,
  Camera,
  RefreshCw
} from "lucide-react"

import logo from "../assets/logo.png"
import LoginModal from "./LoginModal"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)

  // Analyzer States
  const [skinOpen, setSkinOpen] = useState(false)
  const [hairOpen, setHairOpen] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState(null)
  const [cameraError, setCameraError] = useState(false)

  const [location, setLocation] = useState("Mumbai")
  const [query, setQuery] = useState("")
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState(true)

  const videoRef = useRef(null)
  const streamRef = useRef(null)

  // Dark Mode side effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  // Camera handling logic
  const startCamera = async () => {
    setCameraError(false)
    setScanResult(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 400, height: 300, facingMode: "user" }
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (err) {
      console.error("Camera access denied or unavailable", err)
      setCameraError(true)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
    setScanResult(null)
  }

  // Handle open/close side-effects for cameras
  useEffect(() => {
    if (skinOpen || hairOpen) {
      // Small timeout to let the modal animate open before accessing the ref
      setTimeout(() => startCamera(), 100)
    } else {
      stopCamera()
    }
    return () => stopCamera()
  }, [skinOpen, hairOpen])

  // Fake Scan Runner
  const runAnalysis = (type) => {
    setIsScanning(true)
    setScanResult(null)

    setTimeout(() => {
      setIsScanning(false)
      if (type === "skin") {
        const skinOptions = [
          { type: "Oily Skin", details: "Excess sebum detected in the T-Zone area. Pores appear slightly enlarged.", rec: "Salicylic Acid Cleansing & Oil-free Hydrafacial" },
          { type: "Dry Skin", details: "Flaky patches detected near cheek boundaries. Moisture levels are below optimal 30%.", rec: "Deep Hydration Therapy & Ceramide Infusion" },
          { type: "Combination Skin", details: "Localized oily zones on forehead/nose paired with dry, normal cheek textures.", rec: "Balancing Pore Detoxification Treatment" }
        ]
        setScanResult(skinOptions[Math.floor(Math.random() * skinOptions.length)])
      } else {
        const hairOptions = [
          { type: "Curly Hair (Type 3B)", details: "High curl pattern definition. Elevated strands show structural cuticle thirst.", rec: "Shea Moisture Hydration Spa & Curly Trim" },
          { type: "Fine Hair", details: "Low structural hair diameter noted. Prone to flat volume matrix profiles.", rec: "Volumizing Keratin Coating Treatment" },
          { type: "Straight Hair (Type 1A)", details: "High natural sebum distribution along flat structural axes. Low porosity.", rec: "Scalp Clarifying Detox & Silk Press Finish" },
          { type: "Early Signs of Alopecia / Thinning", details: "Follicle density reduction observed near the temporal/crown profiles.", rec: "Laser Hair Regrowth Therapy & Anti-Hairfall Treatment" }
        ]
        setScanResult(hairOptions[Math.floor(Math.random() * hairOptions.length)])
      }
    }, 2500)
  }

  const scrollToSection = (id) => {
    setOpen(false)
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }, 200)
  }

  return (
    <>
      {/* NAVBAR */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#1F2937] dark:bg-black shadow-lg border-b border-gray-800 dark:border-gray-900 transition-colors duration-300">

        {/* LOGO */}
        <div onClick={() => setOpen(true)} className="flex items-center gap-3 cursor-pointer">
          <img src={logo} alt="Beautiq Logo" className="h-11 w-11 rounded-full border-2 border-white dark:border-gray-700" />
          <span className="text-xl font-bold text-white tracking-wide">Beautiq</span>
        </div>

        {/* SEARCH */}
        <div className="flex-1 flex justify-center px-4">
          <div className="w-full max-w-xl flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-2 transition-all focus-within:shadow-md">
            <Search size={18} className="text-gray-500 dark:text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search salons, treatments, or stylists..."
              className="w-full bg-transparent outline-none text-[#1F2937] dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
            <Mic size={18} className="text-gray-500 dark:text-gray-400 cursor-pointer hover:text-blue-500" />
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl transition-colors duration-300">
            <MapPin size={18} className="text-[#1F2937] dark:text-white" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent outline-none text-[#1F2937] dark:text-white font-medium cursor-pointer"
            >
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Hyderabad</option>
            </select>
          </div>

          <button 
            onClick={() => setLoginOpen(true)}
            className="flex items-center gap-2 bg-white dark:bg-gray-800 text-[#1F2937] dark:text-white px-5 py-2 rounded-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 border border-transparent dark:border-gray-700 transition-colors duration-300"
          >
            <User size={18} />
            <span>Login</span>
          </button>
        </div>
      </div>

      {/* SIDEBAR MENU */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.div className="fixed left-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-2xl z-50 p-6 flex flex-col transition-colors duration-300" initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }}>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-[#1F2937] dark:text-white">Menu</h2>
                <button onClick={() => setOpen(false)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500 dark:text-gray-400">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-2 flex-1">
                <MenuItem icon={<Sparkles size={20} />} label="Explore" onClick={() => scrollToSection("salons")} />
                <MenuItem icon={<ScanFace size={20} />} label="Skin Analyzer" onClick={() => { setOpen(false); setSkinOpen(true); }} />
                <MenuItem icon={<Scissors size={20} />} label="Hair Analyzer" onClick={() => { setOpen(false); setHairOpen(true); }} />
                <MenuItem icon={<Heart size={20} />} label="Favorites" onClick={() => scrollToSection("favorites")} />
                
                <hr className="my-4 border-gray-100 dark:border-gray-800" />
                <MenuItem icon={<Settings size={20} />} label="Settings" onClick={() => { setOpen(false); setSettingsOpen(true); }} />
                <MenuItem icon={<User size={20} />} label="Account & Login" onClick={() => { setOpen(false); setLoginOpen(true); }} />
              </div>

              <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800">
                <MenuItem icon={<Info size={20} />} label="About Beautiq" onClick={() => { setOpen(false); setAboutOpen(true); }} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SKIN ANALYZER PANEL */}
      <AnimatePresence>
        {skinOpen && (
          <>
            <motion.div className="fixed inset-0 bg-black/60 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSkinOpen(false)} />
            <motion.div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white dark:bg-gray-900 z-50 p-6 shadow-2xl flex flex-col overflow-y-auto transition-colors duration-300" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-emerald-500">
                  <ScanFace size={24} />
                  <h2 className="text-xl font-bold dark:text-white">AI Skin Diagnostics</h2>
                </div>
                <button onClick={() => setSkinOpen(false)} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full dark:text-white"><X size={18} /></button>
              </div>

              {/* Video Camera Container */}
              <div className="relative w-full aspect-[4/3] bg-gray-900 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                {cameraError ? (
                  <div className="text-center p-4 text-gray-400">
                    <Camera size={40} className="mx-auto mb-2 opacity-50" />
                    <p>Camera hardware blocked or missing.</p>
                    <button onClick={startCamera} className="mt-2 text-sm text-blue-500 font-semibold flex items-center gap-1 mx-auto"><RefreshCw size={14}/> Retry</button>
                  </div>
                ) : (
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
                )}

                {/* Animated Scanner Bar */}
                {isScanning && (
                  <motion.div 
                    className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399]"
                    initial={{ top: "0%" }}
                    animate={{ top: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", repeatType: "reverse" }}
                  />
                )}
              </div>

              <button
                disabled={isScanning || cameraError}
                onClick={() => runAnalysis("skin")}
                className="w-full mt-4 bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors disabled:opacity-50"
              >
                {isScanning ? "Processing Skin Matrices..." : "Run AI Analysis"}
              </button>

              {/* Display Results */}
              {scanResult && (
                <motion.div className="mt-6 p-4 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-2xl" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">AI Analysis Complete</span>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mt-1">{scanResult.type}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">{scanResult.details}</p>
                  <div className="mt-3 pt-3 border-t border-emerald-100 dark:border-emerald-900/60">
                    <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 block">RECOMMENDED REMEDY:</span>
                    <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 mt-0.5">{scanResult.rec}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* HAIR ANALYZER PANEL */}
      <AnimatePresence>
        {hairOpen && (
          <>
            <motion.div className="fixed inset-0 bg-black/60 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setHairOpen(false)} />
            <motion.div className="fixed right-0 top-0 h-full w-full max-w-lg bg-white dark:bg-gray-900 z-50 p-6 shadow-2xl flex flex-col overflow-y-auto transition-colors duration-300" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}>
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2 text-indigo-500">
                  <Scissors size={24} />
                  <h2 className="text-xl font-bold dark:text-white">AI Hair & Scalp Analyzer</h2>
                </div>
                <button onClick={() => setHairOpen(false)} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full dark:text-white"><X size={18} /></button>
              </div>

              {/* Video Camera Container */}
              <div className="relative w-full aspect-[4/3] bg-gray-900 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                {cameraError ? (
                  <div className="text-center p-4 text-gray-400">
                    <Camera size={40} className="mx-auto mb-2 opacity-50" />
                    <p>Camera hardware blocked or missing.</p>
                    <button onClick={startCamera} className="mt-2 text-sm text-blue-500 font-semibold flex items-center gap-1 mx-auto"><RefreshCw size={14}/> Retry</button>
                  </div>
                ) : (
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
                )}

                {/* Animated Scanner Bar */}
                {isScanning && (
                  <motion.div 
                    className="absolute left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-400 to-transparent shadow-[0_0_12px_#818cf8]"
                    initial={{ top: "0%" }}
                    animate={{ top: "100%" }}
                    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", repeatType: "reverse" }}
                  />
                )}
              </div>

              <button
                disabled={isScanning || cameraError}
                onClick={() => runAnalysis("hair")}
                className="w-full mt-4 bg-indigo-500 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 transition-colors disabled:opacity-50"
              >
                {isScanning ? "Evaluating Follicle Tensiles..." : "Run Hair Profile Analysis"}
              </button>

              {/* Display Results */}
              {scanResult && (
                <motion.div className="mt-6 p-4 bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900 rounded-2xl" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Structural Evaluation Ready</span>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mt-1">{scanResult.type}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">{scanResult.details}</p>
                  <div className="mt-3 pt-3 border-t border-indigo-100 dark:border-indigo-900/60">
                    <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 block">RECOMMENDED CARE ROUTINE:</span>
                    <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mt-0.5">{scanResult.rec}</p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* SETTINGS PANEL */}
      <AnimatePresence>
        {settingsOpen && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSettingsOpen(false)} />
            <motion.div className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 z-50 p-8 shadow-2xl overflow-y-auto transition-colors duration-300" initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }}>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-[#1F2937] dark:text-white">App Settings</h1>
                <button onClick={() => setSettingsOpen(false)} className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><X size={20} className="text-[#1F2937] dark:text-white" /></button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                      {darkMode ? <Moon size={20} className="text-white" /> : <Sun size={20} className="text-[#1F2937]" />}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1F2937] dark:text-white">Dark Mode</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Switch to dark theme</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                      <Bell size={20} className="text-[#1F2937] dark:text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1F2937] dark:text-white">Notifications</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Booking updates & alerts</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={notifications} onChange={() => setNotifications(!notifications)} />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <h3 className="font-semibold text-[#1F2937] dark:text-white mb-3">Default Location</h3>
                  <select value={location} onChange={(e) => setLocation(e.target.value)} className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-[#1F2937] dark:text-white outline-none focus:border-gray-400 dark:focus:border-gray-500">
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Hyderabad</option>
                  </select>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* LOGIN MODAL */}
      <LoginModal open={loginOpen} setOpen={setLoginOpen} />

      {/* ABOUT PANEL */}
      <AnimatePresence>
        {aboutOpen && (
          <>
            <motion.div className="fixed inset-0 bg-black/50 dark:bg-black/70 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setAboutOpen(false)} />
            <motion.div className="fixed right-0 top-0 h-full w-full md:w-[60%] lg:w-[40%] bg-white dark:bg-gray-900 z-50 p-8 shadow-2xl overflow-y-auto transition-colors duration-300" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }}>
              <button onClick={() => setAboutOpen(false)} className="mb-8 p-2 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"><X size={20} className="text-[#1F2937] dark:text-white" /></button>
              <h1 className="text-3xl font-bold text-[#1F2937] dark:text-white mb-6">About Beautiq</h1>
              <div className="space-y-6 text-gray-600 dark:text-gray-300 leading-relaxed">
                <p>Beautiq is a next-generation AI-powered beauty platform designed to transform how people discover, explore, and book beauty services.</p>
                <p>What makes Beautiq unique is its intelligent AI integration. Features like skin analysis, hairstyle suggestions, and personalized recommendations help users make confident beauty decisions.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

function MenuItem({ icon, label, onClick }) {
  return (
    <div onClick={onClick} className="flex items-center gap-4 cursor-pointer p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
      <span className="text-gray-500 dark:text-gray-400 group-hover:text-[#1F2937] dark:group-hover:text-white transition-colors">{icon}</span>
      <span className="text-[#1F2937] dark:text-white font-semibold">{label}</span>
    </div>
  )
}