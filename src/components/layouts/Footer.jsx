export default function Footer() {
  return (
    <footer className="mt-20 bg-white/30 backdrop-blur-xl border-t border-white/40">
      
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-[#7C3AED]">
            Beautiq 💜
          </h1>
          <p className="mt-3 text-sm text-[#6B5A7A]">
            AI-powered beauty marketplace helping you discover salons, 
            book appointments, and glow instantly ✨
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="font-semibold text-[#2E1A47] mb-3">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm text-[#6B5A7A]">
            <li>Home</li>
            <li>Services</li>
            <li>Salons</li>
            <li>Offers</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-semibold text-[#2E1A47] mb-3">
            Contact
          </h2>
          <p className="text-sm text-[#6B5A7A]">
            Vijayawada, Andhra Pradesh
          </p>
          <p className="text-sm text-[#6B5A7A] mt-2">
            support@beautiq.com
          </p>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="text-center py-4 text-xs text-[#6B5A7A] border-t border-white/30">
        © {new Date().getFullYear()} Beautiq. All rights reserved.
      </div>

    </footer>
  )
}
