import { motion } from "framer-motion"

const categories = [
  {
    name: "Haircut",
    img: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=800"
  },
  {
    name: "Spa",
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800"
  },
  {
    name: "Makeup",
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800"
  },

  // 💅 Manicure (unchanged)
  {
    name: "Manicure",
    img: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800"
  },

  // ✅ FIXED PEDICURE IMAGE ONLY
  {
    name: "Pedicure",
    img: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800"
  },

  {
    name: "Nails",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800"
  },

  // 🧴 Waxing (unchanged)
  {
    name: "Waxing",
    img: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?w=800"
  }
]

export default function Categories() {
  return (
    <div className="py-14 text-center">

      {/* TITLE */}
      <h2 className="text-2xl md:text-3xl font-bold text-[#2E1A47] mb-10">
        Beauty Essentials
      </h2>

      {/* ROW 1: 3 CARDS */}
      <div className="grid grid-cols-3 gap-4 px-6 mb-5">
        {categories.slice(0, 3).map((cat, i) => (
          <Card key={i} cat={cat} />
        ))}
      </div>

      {/* ROW 2: 3 CARDS */}
      <div className="grid grid-cols-3 gap-4 px-6 mb-5">
        {categories.slice(3, 6).map((cat, i) => (
          <Card key={i} cat={cat} />
        ))}
      </div>

      {/* ROW 3: 1 CARD */}
      <div className="flex justify-center px-6">
        <Card cat={categories[6]} big />
      </div>

    </div>
  )
}

/* CARD COMPONENT */
function Card({ cat, big }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`
        relative rounded-2xl overflow-hidden bg-white shadow-md cursor-pointer
        ${big ? "w-72 h-64" : "w-full h-52"}
      `}
    >

      {/* IMAGE */}
      <img
        src={cat.img}
        alt={cat.name}
        className="w-full h-40 object-cover"
      />

      {/* TEXT */}
      <div className="p-2">
        <p className="text-sm font-medium text-[#2E1A47]">
          {cat.name}
        </p>
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>

    </motion.div>
  )
}
