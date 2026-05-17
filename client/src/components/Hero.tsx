import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80')" }}
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="container relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block font-medium">Willkommen bei</span>
          <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
            Roasters Coffee <br /> <span className="text-gold italic">Berlin</span>
          </h1>
          <p className="max-w-2xl mx-auto text-sm md:text-base font-light tracking-wide opacity-90 mb-10">
            Specialty Coffee, frisch geröstet in Berlin. Entdecke unsere Bohnen und genieße jeden Schluck in entspannter Atmosphäre.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="btn-primary border border-primary">Speisekarte</button>
            <button className="border border-white text-white px-8 py-3 uppercase text-xs tracking-widest hover:bg-white hover:text-teal transition-all">Kontakt</button>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-[1px] h-12 bg-white/30 mx-auto" />
      </motion.div>
    </section>
  );
};

export default Hero;
