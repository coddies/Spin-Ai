import React, { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './components/Header';
import Wheel from './components/Wheel';
import ItemsList from './components/ItemsList';
import AIPanel from './components/AIPanel';
import WinnerModal from './components/WinnerModal';
import InfoModal from './components/InfoModal';
import RewardedAdModal from './components/RewardedAdModal';
import InterstitialAd from './components/InterstitialAd';
import SEOSection from './components/SEOSection';
import AdSlot from './components/AdSlot';
import { useAIUsage } from './hooks/useAIUsage';
import { fireWinnerConfetti } from './utils/confetti';
import { History, Clock, Copy, Heart, ChevronRight } from 'lucide-react';

const DEFAULT_ITEMS = [
  'Pizza 🍕',
  'Sushi 🍣',
  'Burger 🍔',
  'Tacos 🌮',
  'Pasta 🍝',
  'Ramen 🍜',
];

/**
 * Main App component – orchestrates all SpinWheel AI functionality
 */
function App() {
  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [winnerIndex, setWinnerIndex] = useState(null);
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(null); // 'about' | 'privacy' | 'contact' | null
  const [history, setHistory] = useState([]);

  const [showRewardModal, setShowRewardModal] = useState(false);
  const [showInterstitialAd, setShowInterstitialAd] = useState(false);

  const [hasLoaded, setHasLoaded] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Load items from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('spin-ai-items-v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= 1) {
          setItems(parsed);
        }
      }
    } catch (e) {
      console.error('Failed to load items from localStorage', e);
    } finally {
      setHasLoaded(true);
    }
  }, []);

  // Save items to localStorage whenever they change
  useEffect(() => {
    if (!hasLoaded) return;
    try {
      localStorage.setItem('spin-ai-items-v1', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save items to localStorage', e);
    }
  }, [items, hasLoaded]);

  // Toast automatic dismiss effect
  useEffect(() => {
    if (!toastMsg) return;
    const timer = setTimeout(() => setToastMsg(''), 3000);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const [spinCount, setSpinCount] = useState(0);
  const [adTrigger, setAdTrigger] = useState(0);

  // Interstitial Ad Timer: Trigger after 5 minutes (300,000ms) of active use
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInterstitialAd(true);
    }, 300000); // 5 minutes

    return () => clearTimeout(timer);
  }, [adTrigger]);

  const handleCloseInterstitial = useCallback(() => {
    setShowInterstitialAd(false);
    setSpinCount(0);
    setAdTrigger((prev) => prev + 1);
  }, []);

  const {
    aiLeft, aiUsed, canUseAI, rewardsRemaining, canClaimReward,
    incrementAI, claimReward
  } = useAIUsage();


  // Dynamically update document title for SEO
  useEffect(() => {
    if (winner && showWinnerModal) {
      document.title = `🎉 ${winner} - SpinWheel AI`;
    } else {
      document.title = "SpinWheel AI - Free AI Wheel Spinner & Random Name Picker Online";
    }
  }, [winner, showWinnerModal]);

  /**
   * Called by Wheel before spinning – gate by limits.
   * Returns true if spin is allowed, false otherwise.
   */
  // handleSpinStart — spins are unlimited, no restrictions
  const handleSpinStart = useCallback(() => true, []);

  /**
   * Called by Wheel when spin animation ends and winner determined
   */
  const handleResult = useCallback(
    (winnerName, idx) => {
      setWinner(winnerName);
      setWinnerIndex(idx);
      setShowWinnerModal(true);
      fireWinnerConfetti();

      // Add to history
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setHistory((prev) => [{ name: winnerName, time: timestamp, color: idx }, ...prev].slice(0, 5));

      // Increment spin count
      setSpinCount((prev) => prev + 1);
    },
    []
  );

  /**
   * Dismiss the winner modal and trigger the ad if 5 spins occurred
   */
  const handleWinnerDismiss = useCallback(() => {
    setShowWinnerModal(false);
    setWinner(null);
    if (spinCount >= 5) {
      setShowInterstitialAd(true);
    }
  }, [spinCount]);

  /**
   * Handle "Remove Winner" from winner modal
   */
  const handleRemoveWinner = useCallback((winnerName) => {
    setItems((prevItems) => {
      const updated = prevItems.filter((item) => item !== winnerName);
      return updated;
    });
    setToastMsg(`"${winnerName}" removed from wheel`);
    handleWinnerDismiss();
  }, [handleWinnerDismiss]);

  /**
   * Handle "Spin Again" from winner modal
   */
  const handleSpinAgain = useCallback(() => {
    handleWinnerDismiss();
  }, [handleWinnerDismiss]);

  /**
   * AI items generated – update wheel items
   */
  const handleAIItemsGenerated = useCallback(
    (newItems) => {
      incrementAI();
      setItems(newItems);
    },
    [incrementAI]
  );

  /**
   * Copy history item to clipboard
   */
  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(`🎡 SpinWheel AI picked: ${text}`);
    } catch (e) {
      /* ignore */
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-pink-50 font-poppins">
      {/* Header */}
      <Header aiUsed={aiUsed} aiLeft={aiLeft} />

      {/* Top Ad Banner */}
      <div className="w-full bg-white border-b border-gray-100 py-2 flex justify-center px-4">
        {/* ADSENSE PLACEMENT - Leaderboard 728x90 (desktop) / Mobile Banner 320x50 */}
        <div className="hidden md:block">
          <AdSlot type="leaderboard" />
        </div>
        <div className="md:hidden">
          <AdSlot type="mobile-banner" />
        </div>
      </div>

      {/* Hero Section */}
      <div className="text-center py-6 sm:py-8 px-4 w-full flex flex-col items-center overflow-x-hidden">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-2 w-full max-w-2xl break-words whitespace-normal leading-tight">
          Type Any Topic — AI Fills Your Spin Wheel Instantly
        </h2>
        <p className="text-gray-500 text-sm sm:text-base font-normal max-w-xl mx-auto px-2 break-words">
          Free online spin wheel with built-in AI. No manual typing, no signup required.
        </p>
      </div>

      {/* Main 3-column layout */}
      <main className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-24 overflow-x-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-6 sm:gap-8 items-start justify-center">
          {/* Left: AI Panel + Tips */}
          <div className="flex flex-col gap-5 order-2 lg:order-1">
            <AIPanel
              onItemsGenerated={handleAIItemsGenerated}
              aiLeft={aiLeft}
              canUseAI={canUseAI}
              onLimitReached={() => setShowRewardModal(true)}
            />

            {/* Tips Card */}
            <div className="bg-gradient-to-br from-violet-50 to-pink-50 border border-violet-200 rounded-2xl p-5 mt-2">
              <h3 className="font-bold text-violet-800 mb-3 flex items-center gap-2">
                💡 Tips
              </h3>
              <ul className="flex flex-col gap-2.5">
                {[
                  'Add 4-12 items for best results',
                  'Use AI to generate creative lists',
                  'Click the wheel or the SPIN button',
                  'Shuffle for randomness each time',
                  'Share results with friends!',
                ].map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-violet-700">
                    <ChevronRight size={14} className="mt-0.5 flex-shrink-0 text-pink-500" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center: Wheel */}
          <div className="flex flex-col items-center gap-6 order-1 lg:order-2">
            <div className="w-full flex flex-col items-center">
              <Wheel
                items={items}
                onResult={handleResult}
                isSpinning={isSpinning}
                setIsSpinning={setIsSpinning}
                onSpinStart={handleSpinStart}
              />
            </div>


            {/* History */}
            {history.length > 0 && (
              <div className="w-full bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-lg" id="history">
                <div className="flex items-center gap-2 mb-3">
                  <History size={18} className="text-violet-600" />
                  <h3 className="font-bold text-gray-800 text-base">Recent Results</h3>
                </div>
                <div className="flex flex-col gap-2">
                  {history.map((entry, i) => (
                    <div
                      key={`${entry.name}-${entry.time}-${i}`}
                      className="flex items-center justify-between bg-gray-50 hover:bg-violet-50 rounded-xl px-3 py-2.5 transition-colors group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: ['#7c3aed','#a855f7','#ec4899','#f43f5e','#ef4444','#f97316','#eab308','#06b6d4'][entry.color % 8] }}
                        />
                        <span className="text-sm font-semibold text-gray-800 truncate max-w-[140px]">
                          {entry.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock size={11} />
                          {entry.time}
                        </span>
                        <button
                          onClick={() => copyToClipboard(entry.name)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-violet-100 text-violet-500"
                          aria-label="Copy result"
                        >
                          <Copy size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Manual Items, Ad, How It Works */}
          <div className="flex flex-col gap-5 order-3 lg:order-3">
            
            {/* Manual wheel fill */}
            <ItemsList items={items} setItems={setItems} />
            
            {/* ADSENSE PLACEMENT */}
            <div className="flex justify-center mt-2">
              <AdSlot type="rectangle" />
            </div>

            {/* How it works */}
            <div className="bg-white/70 backdrop-blur-md border border-white/60 rounded-2xl p-5 shadow-md mt-2">
              <h3 className="font-bold text-gray-800 mb-3">🎯 How it works</h3>
              {[
                { step: '1', text: 'Add your items to the wheel' },
                { step: '2', text: 'Or use AI to generate a list' },
                { step: '3', text: 'Hit SPIN and let fate decide!' },
                { step: '4', text: 'Share your result with friends' },
              ].map(({ step, text }) => (
                <div key={step} className="flex items-center gap-3 mb-2.5">
                  <span className="w-6 h-6 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {step}
                  </span>
                  <span className="text-sm text-gray-600">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* SEO & FAQ Section */}
      <SEOSection />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-8 px-4 mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 w-full">
            
            {/* Left: Brand */}
            <div className="flex-1 flex flex-col items-start gap-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎡</span>
                <span className="font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
                  SpinWheel AI
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                SpinWheel AI — The Smartest Free Spin Wheel Online
              </p>
            </div>
            
            {/* Center: Nav Links */}
            <nav className="flex-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-8">
              {[
                { label: 'About', href: '/about', modal: false },
                { label: 'Blog', href: '/blog', modal: false },
                { label: 'FAQ', href: '/faq', modal: false },
                { label: 'Privacy Policy', href: '/privacy-policy', modal: false },
                { label: 'Terms of Service', href: '/terms-of-service', modal: false },
                { label: 'Contact', href: '/contact', modal: false },
              ].map(({ label, type, modal, href }) => (
                modal ? (
                  <button
                    key={label}
                    onClick={() => setInfoModalOpen(type)}
                    className="relative text-sm text-gray-500 font-bold hover:text-gray-900 transition-colors bg-transparent border-none cursor-pointer group pb-1"
                  >
                    {label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-pink-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                  </button>
                ) : (
                  <Link
                    key={label}
                    to={href}
                    className="relative text-sm text-gray-500 font-bold hover:text-gray-900 transition-colors group pb-1"
                  >
                    {label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-pink-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                  </Link>
                )
              ))}
            </nav>
            
            {/* Right: Signature */}
            <div className="flex-1 flex justify-end">
              <p className="text-xs text-gray-400 font-medium text-right">
                © 2026 SpinWheel AI. Free AI Spin Wheel Generator.<br />
                Made with <Heart size={14} className="inline text-red-500 fill-red-500 mx-0.5" /> by <strong className="text-gray-900">Muhammad Burhan</strong>
              </p>
            </div>
            
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex justify-center gap-6">
            <a
              href="https://www.linkedin.com/in/muhammad-burhan-73a81b27b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-blue-600 transition-colors font-medium flex items-center gap-1.5"
            >
              💼 LinkedIn
            </a>
            <a
              href="https://github.com/coddies"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-gray-900 transition-colors font-medium flex items-center gap-1.5"
            >
              💻 GitHub
            </a>
            <a
              href="https://muhammad-burhan.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-400 hover:text-violet-600 transition-colors font-medium flex items-center gap-1.5"
            >
              🌍 Portfolio
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Donate Button */}
      <div className="fixed bottom-6 right-6 z-40 group">
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Keep SpinWheel AI free & running!
        </div>
        {/* Bloom glow */}
        <div
          className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 120%, rgba(168,85,247,0.75) 0%, rgba(236,72,153,0.55) 45%, rgba(249,115,22,0.3) 70%, transparent 100%)',
            transform: 'translateY(8px) scaleX(1.2) scaleY(0.55)',
          }}
        />
        <a
          href="https://ko-fi.com"
          target="_blank"
          rel="noopener noreferrer"
          id="donate-floating-btn"
          className="relative overflow-hidden flex items-center gap-2 px-5 py-3 text-white rounded-full font-bold text-sm hover:scale-105 hover:-translate-y-0.5 transition-all"
          style={{
            background: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 25%, #ec4899 60%, #f97316 100%)',
            backgroundSize: '200% 200%',
            animation: 'btnGradientShift 3s ease infinite',
            boxShadow: '0 4px 20px rgba(124,58,237,0.4), 0 8px 30px rgba(236,72,153,0.25)',
          }}
        >
          <span
            className="absolute inset-0 pointer-events-none rounded-full"
            style={{
              background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)',
              backgroundSize: '200% 100%',
              animation: 'btnShimmer 3s ease-in-out infinite',
            }}
          />
          <span className="relative z-10">☕ Support SpinWheel AI</span>
        </a>
      </div>

      {/* Winner Modal */}
      {showWinnerModal && winner && (
        <WinnerModal
          winner={winner}
          winnerIndex={winnerIndex}
          onClose={handleWinnerDismiss}
          onSpinAgain={handleSpinAgain}
          onRemoveWinner={handleRemoveWinner}
        />
      )}

      {/* Info Pages Modal (About, Privacy, Contact) */}
      {infoModalOpen && (
        <InfoModal 
          type={infoModalOpen} 
          onClose={() => setInfoModalOpen(null)} 
        />
      )}

      {/* Rewarded Ad Modal */}
      {showRewardModal && (
        <RewardedAdModal
          onClose={() => setShowRewardModal(false)}
          onRewardClaimed={claimReward}
          rewardsRemaining={rewardsRemaining}
        />
      )}

      {/* Interstitial Timed Ad */}
      <InterstitialAd
        isOpen={showInterstitialAd}
        onClose={handleCloseInterstitial}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 animate-bounce-in">
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

export default App;
