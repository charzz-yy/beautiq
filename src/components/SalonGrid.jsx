import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import SalonCard from "./SalonCard";

export default function SalonGrid() {
  const [salons, setSalons] = useState([]);

  useEffect(() => {
    const fetchSalons = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "salons"));

        const salonData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setSalons(salonData);
      } catch (error) {
        console.error("Error fetching salons:", error);
      }
    };

    fetchSalons();
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-8 py-16">
      {salons.map((s) => (
        <SalonCard key={s.id} salon={s} />
      ))}
    </div>
  );
}