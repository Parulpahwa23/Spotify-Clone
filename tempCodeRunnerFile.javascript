import React from "react";
import { motion } from "framer-motion";
import { FaHeart, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";

const container = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function WeddingWebsite() {
  return (
    <main className="bg-pink-50 min-h-screen text-gray-800 font-serif">
      <section className="text-center py-20 bg-gradient-to-r from-pink-100 to-rose-200 shadow-xl">
        <motion.div
          initial="hidden"
          animate="show"
          variants={container}
          className="space-y-6"
        >
          <motion.h1 className="text-5xl font-bold text-pink-700" variants={item}>
            Emma & Liam
          </motion.h1>
          <motion.p className="text-xl text-gray-600" variants={item}>
            Together with their families joyfully invite you to their wedding celebration
          </motion.p>
          <motion.div className="text-rose-700 text-2xl" variants={item}>
            <FaCalendarAlt className="inline mr-2" /> June 20, 2025
          </motion.div>
          <motion.div className="text-rose-700 text-2xl" variants={item}>
            <FaMapMarkerAlt className="inline mr-2" /> Rosewood Garden, California
          </motion.div>
          <motion.div variants={item}>
            <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg rounded-full px-6 py-3 mt-6 shadow-md transition duration-300">
              RSVP Now
            </Button>
          </motion.div>
        </motion.div>
      </section>

      <section className="p-10 grid md:grid-cols-2 gap-10 bg-white">
        <motion.div
          className="rounded-2xl overflow-hidden shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src="https://images.unsplash.com/photo-1552439955-2843ac1e1f1a"
            alt="Our Story"
            className="w-full h-80 object-cover"
          />
        </motion.div>

        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl font-bold text-pink-700 mb-4">Our Story</h2>
          <p className="text-lg text-gray-700">
            From serendipitous encounters to unforgettable adventures, Emma and Liam's journey has been filled with laughter, love, and shared dreams. Join us as we celebrate a bond that was meant to be.
          </p>
        </motion.div>
      </section>

      <section className="bg-gradient-to-br from-rose-100 to-white py-20">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl text-pink-700 font-bold mb-6">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((img) => (
              <motion.img
                key={img}
                src={`https://source.unsplash.com/400x400/?wedding,${img}`}
                alt="Gallery"
                className="rounded-xl object-cover w-full h-40 hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
              />
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="bg-pink-100 text-center py-6 mt-10 text-pink-700">
        <p className="text-md">Made with <FaHeart className="inline text-red-500 mx-1 animate-pulse" /> by Emma & Liam • 2025</p>
      </footer>
    </main>
  );
}
