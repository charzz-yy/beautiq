import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageCircle, X, Send } from "lucide-react"

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hi 💜 I am Beautiq AI. How can I help you today?" }
  ])

  const getReply = (msg) => {
    const text = msg.toLowerCase()

    if (text.includes("hair")) return "💇 I suggest booking a haircut or hair spa near you!"
    if (text.includes("skin")) return "✨ Try our skin analysis feature for better recommendations!"
    if (text.includes("nail")) return "💅 Nail art & manicure salons are trending near you!"
    if (text.includes("spa")) return "🧖 Spa sessions are perfect for relaxation!"
    if (text.includes("book")) return "📅 You can book directly from the salon section!"
    
    return "💜 I can help with hair, skin, spa, nails & bookings!"
  }

  const sendMessage = () => {
    if (!input.trim()) return

    const userMsg = { from: "user", text: input }
    const botMsg = { from: "bot", text: getReply(input) }

    setMessages([...messages, userMsg, botMsg])
    setInput("")
  }

  return (
    <>
      {/* FLOATING BUTTON (ONLY COLOR CHANGED) */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-6 right-6
          bg-[#1F2937]   /* 🖤 DARK GREY */
          text-white p-4 rounded-full
          shadow-xl hover:scale-110 transition
        "
      >
        <MessageCircle />
      </button>

      {/* CHAT WINDOW */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="
              fixed bottom-20 right-6
              w-80 h-[420px]
              bg-white/90 backdrop-blur-2xl
              shadow-2xl rounded-2xl
              flex flex-col overflow-hidden
              border border-[#E9D5FF]
            "
          >
            {/* HEADER */}
            <div className="flex justify-between items-center p-3 bg-[#F3E8FF]">
              <span className="font-bold text-[#2E1A47]">Beautiq AI</span>

              <button onClick={() => setOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* MESSAGES */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`text-sm p-2 rounded-xl max-w-[80%] ${
                    m.from === "user"
                      ? "ml-auto bg-[#A78BFA] text-white"
                      : "bg-gray-100 text-[#2E1A47]"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            {/* INPUT */}
            <div className="flex border-t border-[#E9D5FF] p-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Beautiq AI..."
                className="flex-1 p-2 outline-none bg-transparent"
              />

              <button
                onClick={sendMessage}
                className="text-[#7C3AED] px-2"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
