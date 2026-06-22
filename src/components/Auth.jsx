import { useState } from "react"
import { motion } from "framer-motion"
import { User, Mail, Lock } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { auth, db } from "../firebase/firebase"

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth"

import {
  doc,
  setDoc,
  serverTimestamp
} from "firebase/firestore"

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true)
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        )

        alert("Login Successful")
      } else {
        const userCredential =
          await createUserWithEmailAndPassword(
            auth,
            email,
            password
          )

        await setDoc(
          doc(db, "users", userCredential.user.uid),
          {
            uid: userCredential.user.uid,
            fullName,
            email,
            createdAt: serverTimestamp()
          }
        )

        alert("Account Created Successfully")
      }

      navigate("/")
    } catch (error) {
      console.error(error)
      alert(error.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F8F5FF] via-[#EEE8FF] to-[#D8C8FF] relative overflow-hidden">

      <div className="absolute w-72 h-72 bg-[#A78BFA] blur-[140px] opacity-30 rounded-full top-10 left-10" />
      <div className="absolute w-72 h-72 bg-[#C4B5FD] blur-[140px] opacity-30 rounded-full bottom-10 right-10" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          w-[90%] max-w-md
          bg-white/30 backdrop-blur-2xl
          border border-white/40
          shadow-2xl
          rounded-3xl
          p-8
        "
      >

        <h2 className="text-3xl font-bold text-center text-[#2E1A47]">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h2>

        <p className="text-center text-sm text-[#6B5A7A] mt-2">
          {isLogin
            ? "Login to continue your beauty journey"
            : "Sign up to get personalized recommendations"}
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          {!isLogin && (
            <div className="flex items-center gap-2 bg-white/60 p-3 rounded-xl">
              <User size={18} />
              <input
                type="text"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-transparent outline-none"
                required
              />
            </div>
          )}

          <div className="flex items-center gap-2 bg-white/60 p-3 rounded-xl">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent outline-none"
              required
            />
          </div>

          <div className="flex items-center gap-2 bg-white/60 p-3 rounded-xl">
            <Lock size={18} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="
              w-full mt-4 py-3 rounded-xl
              bg-gradient-to-r from-[#A78BFA] to-[#8B5CF6]
              text-white font-medium
              hover:scale-105 transition
              shadow-lg
            "
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-[#6B5A7A] mt-6">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}
        </p>

        <button
          onClick={() => setIsLogin(!isLogin)}
          className="w-full mt-2 text-[#7C3AED] font-medium hover:underline"
        >
          {isLogin ? "Create Account" : "Login instead"}
        </button>

      </motion.div>
    </div>
  )
}