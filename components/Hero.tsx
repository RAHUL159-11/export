"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/image/chantal-garnier-910GanwBoew-unsplash.jpg",
  "/image/fruitss.jpg",
  "/image/spicess.jpg",
  "/image/rices.jpg",
  "/image/tea.jpg",

]; // ✅ put your real images inside /public/image/

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // change every 4 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      {/* Background slideshow */}
      <AnimatePresence>
        <motion.img
          key={images[current]}
          src={images[current]}
          alt="Hero background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold drop-shadow-lg">
          Premium Agricultural Exports
        </h1>
        <p className="mt-4 text-base sm:text-lg lg:text-xl max-w-2xl drop-shadow-md">
          Your trusted partner for high-quality Fruits, Vegetables, Spices, Rice, and Tea.
        </p>
        <div className="mt-6 flex space-x-4">
          <a
            href="#products"
            className="px-6 py-3 bg-emerald-600 rounded-full shadow-lg hover:scale-105 transition"
          >
            View Products
          </a>
          <a
            href="#contact"
            className="px-6 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/30 rounded-full shadow-lg hover:bg-white/30 transition"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
