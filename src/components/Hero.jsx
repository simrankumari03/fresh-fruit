import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/background.jpg')" }}
    >
      
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20"></div>

      <div className="container relative z-10 grid grid-cols-1 md:grid-cols-2 min-h-[650px] text-white">
        
        <motion.div
          className="flex flex-col justify-center py-14 md:py-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="text-center md:text-left space-y-6">
            <motion.h1
              className="text-5xl lg:text-6xl font-bold leading-relaxed"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Healthy <br />
              Fresh <span className="text-orange-400">Fruits!</span>
            </motion.h1>
            <motion.p
              className="text-2xl tracking-wide"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              Order Now For a Fresh & Healthy Life
            </motion.p>
            <motion.p
              className="text-lg"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              We deliver fresh fruits to your doorstep with care and quality.
            </motion.p>
            <motion.button
              className="bg-orange-500 text-white px-8 py-4 rounded-md hover:bg-orange-600 transition duration-300 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Shop Now
            </motion.button>
          </div>
        </motion.div>

        
        <motion.div
          className="hidden md:flex items-center justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img
            src="/assets/fresh-fruit-1.jpg"
            alt="Fresh Fruits"
            className="w-full max-w-md mx-auto mt-8 drop-shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;