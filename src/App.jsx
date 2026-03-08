import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchCard from './components/SearchCard';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingScreen from './components/LoadingScreen';
import { getPiDigitsData, getPiContext } from './api/piService';

export default function App() {
  const [piDigits, setPiDigits] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState('');

  // Load Pi digits on mount
  useEffect(() => {
    try {
      // Simulate progress animation (0-100%)
      const progressInterval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 95) return 95;
          return prev + Math.random() * 20;
        });
      }, 200);

      // Load Pi digits synchronously
      const digits = getPiDigitsData();
      
      if (!digits || digits.length === 0) {
        throw new Error('Pi digits are empty');
      }

      clearInterval(progressInterval);
      setPiDigits(digits);
      setLoadingProgress(100);

      console.log(`✅ Loaded ${digits.length.toLocaleString()} Pi digits`);

      // Fade out loading screen after short delay
      setTimeout(() => {
        setIsLoading(false);
      }, 800);
    } catch (err) {
      console.error('Failed to load Pi digits:', err);
      setError('Pi sayılarını yüklemede hata oluştu. Lütfen piDigits.js dosyasını kontrol edin.');
      setIsLoading(false);
    }
  }, []);

  const handleSearch = async (searchTerm) => {
    if (!searchTerm || !piDigits) return;

    setIsSearching(true);
    setSearchResults(null);

    // Simulate search delay for better UX
    setTimeout(() => {
      const foundIndex = piDigits.indexOf(searchTerm);

      // Count how many times the searchTerm appears in Pi
      const countOccurrences = (str, term) => {
        let count = 0;
        let pos = 0;
        while ((pos = str.indexOf(term, pos)) !== -1) {
          count++;
          pos += term.length;
        }
        return count;
      };

      if (foundIndex !== -1) {
        const context = getPiContext(piDigits, foundIndex);
        const occurrences = countOccurrences(piDigits, searchTerm);
        setSearchResults({
          searchTerm,
          foundIndex,
          context,
          totalDigits: piDigits.length,
          occurrences,
          found: true,
        });
      } else {
        setSearchResults({
          searchTerm,
          foundIndex: -1,
          context: '',
          totalDigits: piDigits.length,
          occurrences: 0,
          found: false,
        });
      }

      setIsSearching(false);
    }, 1500);
  };

  const handleBackToSearch = () => {
    setSearchResults(null);
    setIsSearching(false);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-4">Hata</h1>
          <p className="text-slate-300 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-gradient-to-r from-neon-green to-neon-pink text-slate-900 font-bold rounded-lg hover:shadow-lg shadow-neon transition-all"
          >
            Sayfayı Yenile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Animated background stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              opacity: [0.3, 0.8, 0.3],
              y: [0, -window.innerHeight - 100, 0],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute w-1 h-1 bg-neon-green rounded-full shadow-neon"
          />
        ))}
      </div>

      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && <LoadingScreen progress={loadingProgress} />}
      </AnimatePresence>

      {/* Main Content */}
      {!isLoading && (
        <>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-12 text-center z-10"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-2">
              <span className="text-7xl glowing-text">π</span>
            </h1>
            <p className="text-slate-400 text-lg">
              Pi Günü Özel: Sonsuz Basamaklarda Kendinizi Arayın
            </p>
          </motion.div>

          {/* Content Container */}
          <div className="w-full flex items-center justify-center z-10">
            <AnimatePresence mode="wait">
              {searchResults === null ? (
                <SearchCard
                  key="search"
                  onSearch={handleSearch}
                  isSearching={isSearching}
                />
              ) : (
                <ResultsDisplay
                  key="results"
                  searchTerm={searchResults.searchTerm}
                  foundIndex={searchResults.foundIndex}
                  context={searchResults.context}
                  totalDigits={searchResults.totalDigits}
                  occurrences={searchResults.occurrences}
                  onBackToSearch={handleBackToSearch}
                />
              )}
            </AnimatePresence>
          </div>

        </>
      )}
    </div>
  );
}
