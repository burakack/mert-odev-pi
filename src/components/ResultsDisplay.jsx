import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, ArrowUp, Hash, Gauge } from 'lucide-react';

export default function ResultsDisplay({
  searchTerm,
  foundIndex,
  context,
  totalDigits,
  occurrences = 0,
  onBackToSearch,
}) {

  if (foundIndex === -1) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="w-full max-w-3xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-effect rounded-2xl p-8 border border-neon-pink/30"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, -15, 15, -15, 0], y: [0, -10, 0] }}
              transition={{ duration: 0.8 }}
              className="flex justify-center mb-6"
            >
              <AlertCircle className="w-20 h-20 text-neon-pink" />
            </motion.div>

            <h2 className="text-3xl font-bold bg-gradient-to-r from-neon-pink to-cyan-400 bg-clip-text text-transparent mb-4">
              Bulunamadı
            </h2>
            <p className="text-slate-300 mb-4 text-lg">
              "<span className="font-mono font-bold text-neon-pink">{searchTerm}</span>" sayı dizilimi mevcut basamaklar arasında bulunamadı.
            </p>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Belki daha derinlerde saklıdır! Pi'nin{' '}
              <span className="glowing-text font-bold">{totalDigits.toLocaleString('tr-TR')}</span>{' '}
              basamağından fazlasında mevcut olabilir.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700"
            >
              <p className="text-sm text-slate-400 mb-2">💡 İpucu:</p>
              <p className="text-xs text-slate-300">
                Daha kısa sayı dizileri ile deneyebilir veya farklı sayılar araştırabilirsiniz.
              </p>
            </motion.div>

            <motion.button
              onClick={onBackToSearch}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-neon-green to-neon-pink text-slate-900 font-bold rounded-lg hover:shadow-lg shadow-neon transition-all"
            >
              <ArrowUp className="w-4 h-4" />
              Yeni Arama
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-3xl"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-effect rounded-2xl p-6 border border-neon-green/50 bg-gradient-to-r from-neon-green/5 to-cyan-400/5"
        >
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1], rotate: 360 }}
              transition={{ duration: 0.8 }}
            >
              <CheckCircle className="w-12 h-12 text-neon-green flex-shrink-0" />
            </motion.div>
            <div>
              <p className="text-sm text-slate-400 font-medium">Bulundu! 🎉</p>
              <p className="text-2xl font-bold text-neon-green glowing-text">
                #{(foundIndex + 1).toLocaleString('tr-TR')}. Basamak
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-effect rounded-lg p-4 border border-slate-700 hover:border-neon-pink/50 transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <Hash className="w-4 h-4 text-neon-pink" />
              <p className="text-xs text-slate-400">Arama Terimi</p>
            </div>
            <p className="text-lg font-mono font-bold text-neon-pink glowing-text-pink">
              {searchTerm}
            </p>
            <p className="text-xs text-slate-500 mt-1">{searchTerm.length} basamak</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-effect rounded-lg p-4 border border-slate-700 hover:border-neon-green/50 transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="w-4 h-4 text-neon-green" />
              <p className="text-xs text-slate-400">Kesin Konum</p>
            </div>
            <p className="text-lg font-bold text-neon-green glowing-text">
              {(foundIndex + 1).toLocaleString('tr-TR')}
            </p>
            <p className="text-xs text-slate-500 mt-1">basamak</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-lg p-4 border border-slate-700 hover:border-cyan-400/50 transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <Hash className="w-4 h-4 text-cyan-400" />
              <p className="text-xs text-slate-400">Pi'de Bulunma Sayısı</p>
            </div>
            <p className="text-lg font-bold text-cyan-400">
              {occurrences}
            </p>
            <p className="text-xs text-slate-500 mt-1">kere ({totalDigits.toLocaleString('tr-TR')} basamakta)</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="glass-effect rounded-lg p-6 border border-slate-700"
        >
          <label className="block text-sm font-bold text-slate-300 mb-4">
            🔍 Pi'deki Konumu (±30 basamak):
          </label>
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-600 overflow-auto max-h-48">
            <HighlightedText
              text={context}
              searchTerm={searchTerm}
              foundIndex={foundIndex}
            />
          </div>
        </motion.div>

        <motion.button
          onClick={onBackToSearch}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="w-full py-3 px-4 bg-gradient-to-r from-neon-green to-neon-pink text-slate-900 font-bold rounded-lg hover:shadow-lg shadow-neon transition-all hover:scale-105"
        >
          <ArrowUp className="w-4 h-4 inline mr-2" />
          Yeni Arama
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

function HighlightedText({ text, searchTerm, foundIndex }) {
  const contextLength = 30;
  const startOfContext = Math.max(0, foundIndex - contextLength);
  const searchTermStartInContext = foundIndex - startOfContext;

  const beforeMatch = text.substring(0, searchTermStartInContext);
  const match = text.substring(
    searchTermStartInContext,
    searchTermStartInContext + searchTerm.length
  );
  const afterMatch = text.substring(
    searchTermStartInContext + searchTerm.length
  );

  return (
    <p className="font-mono text-sm leading-relaxed break-all text-slate-200">
      <span className="text-slate-400">{beforeMatch}</span>
      <motion.span
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          textShadow: [
            '0 0 10px rgba(255, 16, 240, 0.5)',
            '0 0 20px rgba(255, 16, 240, 0.8)',
            '0 0 10px rgba(255, 16, 240, 0.5)',
          ],
        }}
        transition={{
          duration: 0.8,
          delay: 0.2,
          ease: 'easeInOut',
        }}
        className="text-2xl font-bold text-neon-pink glowing-text-pink bg-gradient-to-r from-neon-pink/20 to-neon-green/20 px-2 py-1 rounded"
      >
        {match}
      </motion.span>
      <span className="text-slate-400">{afterMatch}</span>
    </p>
  );
}
