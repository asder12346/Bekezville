import React from "react";
import { motion } from "motion/react";

export function Sell() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-zinc-900 mb-6">Sell With Us</h1>
          <p className="text-lg text-zinc-600 mb-12">
            Let Bekezville Resources Ltd handle the sale of your property. We offer top-notch real estate marketing and sales expertise.
          </p>
          <div className="bg-zinc-50 p-8 rounded-2xl text-left border border-zinc-100">
            <h2 className="text-2xl font-serif text-zinc-900 mb-6">Contact us to list your property</h2>
            <p className="text-zinc-600 mb-4"><strong>Phone:</strong> +234 803-666-3555</p>
            <p className="text-zinc-600"><strong>Email:</strong> contact@bekezville.com</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
