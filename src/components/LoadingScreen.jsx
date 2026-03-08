import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function LoadingScreen({ progress = 0 }) {
  const piSymbol = 'π';
  const piFacts = [
    'π dairenin çevresinin çapına oranıdır',
    '1 milyon basamak yükleniyor...',
    'π keşfi 2000+ yıl önce başladı',
    'Bilgisayarlar π\'nin milyarlarca basamağını hesaplayabilir',
    'π hem rasyonel hem irrasyonel değildir',
    'Her daire π\'yi içerir'
  ];

  const [currentFact, setCurrentFact] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFact((prev) => (prev + 1) % piFacts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center z-50"
    >
      <div className="text-center max-w-md mx-auto px-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="mb-12 flex justify-center relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-green/20 to-neon-pink/20 rounded-full blur-2xl" />
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-9xl font-bold glowing-text relative z-10"
          >
            {piSymbol}
          </motion.div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-bold mb-6 bg-gradient-to-r from-neon-green to-neon-pink bg-clip-text text-transparent"
        >
          Pi Yükleniyor...
        </motion.h2>

        <motion.div
          key={currentFact}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
          className="mb-8 h-12 flex items-center justify-center"
        >
          <p className="text-slate-300 italic flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-green" />
            {piFacts[currentFact]}
          </p>
        </motion.div>

        <motion.p
          key={Math.floor(progress)}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl font-bold text-neon-green mb-6 glowing-text"
        >
          %{Math.round(progress)}
        </motion.p>

        <div className="relative w-full mb-8">
          <div className="w-full h-3 bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-neon-green via-cyan-400 to-neon-pink rounded-full shadow-neon relative"
            >
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center gap-1"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.2 }}
              className="text-slate-400"
            >
              ●
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
