import { useState, useEffect } from "react"
import { X } from "lucide-react"

export default function LoginModal({ open, setOpen }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [user, setUser] = useState(null)

  // ✅ Load user once
  useEffect(() => {
    const saved = localStorage.getItem("user")
    if (saved) {
      setUser(JSON.parse(saved))
    }
  }, [])

  // ✅ LOGIN
  const handleLogin = () => {
    if (!email || !password) {
      alert("Enter email and password")
      return
    }

    const userData = { email }

    localStorage.setItem("user", JSON.stringify(userData))
    setUser(userData)

    setOpen(false) // close modal
  }

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
  }

  // ❌ VERY IMPORTANT
  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-2xl w-80 shadow-xl">

        {/* CLOSE BUTTON */}
        <div className="flex justify-end">
          <button onClick={() => setOpen(false)}>
            <X />
          </button>
        </div>

        {user ? (
          <>
            <h2 className="text-lg font-bold mb-3 text-[#1F2937]">
              Welcome
            </h2>

            <p className="mb-4 text-sm text-gray-600">
              {user.email}
            </p>

            <button
              onClick={handleLogout}
              className="w-full bg-red-500 text-white py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <h2 className="text-lg font-bold mb-3 text-[#1F2937]">
              Login
            </h2>

            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-3 px-3 py-2 border rounded-lg outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mb-4 px-3 py-2 border rounded-lg outline-none"
            />

            <button
              onClick={handleLogin}
              className="w-full bg-[#5B21B6] text-white py-2 rounded-lg"
            >
              Login
            </button>
          </>
        )}

      </div>
    </div>
  )
}
