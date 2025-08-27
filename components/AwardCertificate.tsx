"use client";
import { motion } from "framer-motion";

const certificates = [
  { name: "Halal Certificate", img: "/certificates/halal.jpg" },
  { name: "MSME Certificate", img: "/certificates/msme.jpg" },
  { name: "FSSAI Certificate", img: "/certificates/fssai.jpg" },
  { name: "IEC Certificate", img: "/certificates/iec.jpg" },
  { name: "APEDA Certificate", img: "/certificates/apeda.jpg" },
];

export default function AwardCertificate() {
  return (
    <section className="py-12 sm:py-16 bg-emerald-600">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10 text-white">
          Our Certifications
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {certificates.map((cert, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <img
                src={cert.img}
                alt={cert.name}
                className="h-20 w-20 object-contain mb-3"
              />
              <p className="text-sm font-medium text-gray-700">{cert.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
