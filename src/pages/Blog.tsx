import React from "react";
import { motion } from "motion/react";

export function Blog() {
  return (
    <div className="py-24 bg-zinc-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-zinc-900 mb-6">Blog</h1>
          <p className="text-lg text-zinc-600 mb-12">
            Stay updated with the latest real estate investment news, tips, and trends in Nigeria.
          </p>
          <div className="py-20 text-zinc-400">
            No blog posts available at the moment. Please check back later.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
