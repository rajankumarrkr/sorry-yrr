import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Send } from 'lucide-react';

function App() {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const containerRef = useRef(null);

  const moveNoButton = () => {
    // Generate a random position within a reasonable range
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    setNoPosition({ x, y });
    // Make the No button slightly smaller each time it's "clicked" or hovered
    setNoScale(prev => Math.max(prev - 0.1, 0.5));
  };

  const floatingHearts = Array.from({ length: 15 }).map((_, i) => (
    <motion.div
      key={i}
      className="absolute text-pink-400 opacity-20 pointer-events-none"
      initial={{ 
        x: Math.random() * window.innerWidth, 
        y: window.innerHeight + 100,
        scale: Math.random() * 0.5 + 0.5
      }}
      animate={{ 
        y: -100,
        rotate: 360
      }}
      transition={{ 
        duration: Math.random() * 10 + 10, 
        repeat: Infinity,
        ease: "linear",
        delay: Math.random() * 10
      }}
    >
      <Heart fill="currentColor" size={Math.random() * 20 + 10} />
    </motion.div>
  ));

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 flex items-center justify-center p-4 relative overflow-hidden"
    >
      {floatingHearts}

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="ask"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, y: -20 }}
            className="glass-morphism p-8 md:p-12 rounded-[2.5rem] shadow-2xl max-w-md w-full text-center relative z-10"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block mb-6"
            >
              <img 
                src="/sad.png" 
                alt="Sad cute character" 
                className="w-56 h-56 object-cover rounded-3xl shadow-2xl border-4 border-white"
              />
            </motion.div>

            <h1 className="text-3xl md:text-4xl font-bold text-rose-600 mb-2">
              Sorry Babu! 🥺🙏
            </h1>
            <p className="text-slate-600 text-lg mb-8 font-medium">
              Mujhe maaf kar do please... 😔 <br /> I promise main phir kabhi aisa nahi karunga. 🤝
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 relative h-16">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsAccepted(true)}
                className="px-8 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-full shadow-lg hover:shadow-rose-200 transition-all flex items-center gap-2"
              >
                Yes, Maaf Kiya 🥰 <Heart size={18} fill="white" />
              </motion.button>

              <motion.button
                animate={{ 
                  x: noPosition.x, 
                  y: noPosition.y,
                  scale: noScale
                }}
                onHoverStart={moveNoButton}
                onClick={moveNoButton}
                className="px-8 py-3 bg-white text-rose-500 border-2 border-rose-100 font-bold rounded-full shadow-sm flex items-center gap-2"
              >
                No 😤
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-morphism p-8 md:p-12 rounded-[2.5rem] shadow-2xl max-w-md w-full text-center relative z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
              className="mb-6 flex justify-center"
            >
              <div className="relative">
                <img 
                  src="/happy.png" 
                  alt="Happy character" 
                  className="w-56 h-56 object-cover rounded-3xl shadow-2xl border-4 border-white"
                />
                <motion.div 
                  className="absolute -top-4 -right-4 bg-yellow-400 p-2 rounded-full shadow-lg"
                  animate={{ rotate: [0, 20, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  <Sparkles size={24} className="text-white" />
                </motion.div>
              </div>
            </motion.div>

            <h2 className="text-3xl font-extrabold text-rose-600 mb-4">
              I Knew It! 🥰✨
            </h2>
            <div className="space-y-4">
              <p className="text-slate-700 text-xl font-semibold">
                You're the best babu in the whole world! 🌍❤️
              </p>
              <p className="text-slate-600 italic">
                "Ab hum dono hamesha khush rahenge. I Love You so much! 💖"
              </p>
              
              <motion.div 
                className="pt-6 flex justify-center gap-2 text-rose-500"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <Heart fill="currentColor" />
                <Heart fill="currentColor" />
                <Heart fill="currentColor" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-4 left-0 right-0 text-center opacity-30 text-xs font-mono">
        Made with ❤️ for someone special
      </div>
    </div>
  );
}

export default App;
