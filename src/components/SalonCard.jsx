import { motion } from "framer-motion";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebase";

function SalonCard({ salon }) {
  const handleBooking = async () => {
    try {
      await addDoc(collection(db, "bookings"), {
        salonName: salon.name,
        service: "Haircut",
        status: "Pending",
        username: "Guest User",
        date: serverTimestamp(),
      });

      alert(`Booking saved for ${salon.name}`);
    } catch (error) {
      console.error(error);
      alert("Booking failed");
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="
        relative w-72 rounded-2xl overflow-hidden
        shadow-xl cursor-pointer
        group
      "
    >
      <img
        src={salon.image}
        alt={salon.name}
        className="h-52 w-full object-cover"
      />

      <div
        className="
          absolute inset-0
          bg-gradient-to-t from-black/80 via-black/20 to-transparent
        "
      />

      <div className="absolute bottom-0 p-4 text-white">
        <h3 className="text-lg font-semibold">{salon.name}</h3>
        <p className="text-sm opacity-80">{salon.location}</p>

        <button
          onClick={handleBooking}
          className="
            mt-2 px-4 py-1 text-sm rounded-full
            bg-white text-black
            opacity-0 group-hover:opacity-100
            transition
          "
        >
          Book Now
        </button>
      </div>
    </motion.div>
  );
}

export default SalonCard;