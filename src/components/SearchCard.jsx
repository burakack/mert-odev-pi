import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Zap, Lightbulb, Calendar } from 'lucide-react';

export default function SearchCard({ onSearch, isSearching = false }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const value = e.target.value;
    const digitsOnly = value.replace(/[^0-9]/g, '');
    setInputValue(digitsOnly);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) {
      setError('Lütfen en az 1 rakam girin');
      return;
    }
    onSearch(inputValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  const generateRandomExamples = () => {
    const examples = [];
    for (let i = 0; i < 3; i++) {
      examples.push(Math.floor(Math.random() * 900000 + 100000).toString());
    }
    return examples;
  };

  const randomExamples = generateRandomExamples();
  const colors = ['from-cyan-500 to-blue-500', 'from-neon-green to-cyan-400', 'from-neon-pink to-red-500'];

  const quickExamples = randomExamples.map((example, idx) => ({
    label: `Örnek ${idx + 1}`,
    example,
    color: colors[idx]
  }));

  const handleQuickSearch = (value) => {
    setInputValue(value);
    setTimeout(() => onSearch(value), 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="w-full max-w-2xl"
    >
      <div className="glass-effect rounded-2xl p-8 border border-slate-700/50 shadow-2xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 text-center"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-5xl mb-3 inline-block"
          >
            π
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-to-r from-neon-green via-cyan-400 to-neon-pink bg-clip-text text-transparent">
              Pi'de Kendinizi Bulun
            </span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base">
            Sonsuz basamakların arasında saklı olan sayılarınızı keşfedin
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <label className="block text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-neon-green" />
              Aranacak Rakam Dizilimi
            </label>
            <div className="relative group">
              <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="örn: 31415 veya 123456"
                disabled={isSearching}
                className={`w-full px-6 py-4 bg-slate-900/50 border-2 rounded-xl
                  text-slate-100 text-lg font-mono tracking-wider
                  placeholder-slate-500 transition-all duration-300
                  focus:outline-none focus:bg-slate-900
                  ${
                    error
                      ? 'border-red-500/50 focus:border-red-500'
                      : 'border-slate-700/50 focus:border-neon-green/70'
                  }
                  ${isSearching ? 'opacity-50 cursor-not-allowed' : 'hover:border-slate-600/70'}
                `}
              />
              <motion.div
                animate={{ rotate: isSearching ? 360 : 0 }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neon-green opacity-60 w-5 h-5"
              >
                <Zap className="w-5 h-5" />
              </motion.div>
            </div>

            <div className="mt-2 flex justify-between items-center text-xs">
              <span className="text-slate-500 flex items-center gap-1">
                <Lightbulb className="w-3 h-3" />
                Sadece rakamlar (0-9) kabul edilir
              </span>
              <motion.span
                key={inputValue.length}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className={`font-mono font-semibold ${
                  inputValue.length > 20 ? 'text-neon-pink glowing-text-pink' : 'text-slate-400'
                }`}
              >
                {inputValue.length} rakam
              </motion.span>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-sm mt-2 flex items-center gap-1"
              >
                ⚠️ {error}
              </motion.p>
            )}
          </div>

          {!isSearching && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="pt-4 border-t border-slate-700/30"
            >
              <p className="text-xs text-slate-400 mb-3 flex items-center gap-2">
                <Calendar className="w-3 h-3" /> Hızlı Ara:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {quickExamples.map((example, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => handleQuickSearch(example.example)}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-3 rounded-lg bg-gradient-to-r ${example.color} bg-opacity-10 border border-slate-600/50 hover:border-slate-500 transition-all text-left`}
                  >
                    <p className="text-xs text-slate-400 font-medium">{example.label}</p>
                    <p className="text-sm font-mono font-bold text-slate-100 mt-1">{example.example}</p>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={isSearching || !inputValue.trim()}
            whileHover={
              !isSearching && inputValue.trim()
                ? { scale: 1.03, boxShadow: '0 0 30px rgba(57, 255, 20, 0.4)' }
                : { scale: 1 }
            }
            whileTap={
              !isSearching && inputValue.trim()
                ? { scale: 0.97 }
                : { scale: 1 }
            }
            className={`w-full py-4 px-6 rounded-xl font-bold text-lg
              flex items-center justify-center gap-2 transition-all duration-300
              ${
                isSearching || !inputValue.trim()
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-50'
                  : 'bg-gradient-to-r from-neon-green via-cyan-400 to-neon-pink text-slate-900 hover:shadow-lg shadow-neon'
              }
            `}
          >
            {isSearching ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Search className="w-5 h-5" />
                </motion.div>
                <span>Pi'de Aranıyor...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>Pi'de Ara</span>
              </>
            )}
          </motion.button>
        </form>


      </div>
    </motion.div>
  );
}
