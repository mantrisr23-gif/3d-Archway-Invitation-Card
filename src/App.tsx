import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CanvasScene } from './three/CanvasScene';

// ==========================================
// 1. DYNAMIC COUNTDOWN (Phase 1)
// ==========================================
const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    // Target date: Dec 18, 2027 at 7:00 PM
    const targetDate = new Date('2027-12-18T19:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        mins: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        secs: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center justify-center gap-6 md:gap-12 pb-24 border-b border-[#1E1E1E]/5 max-w-lg mx-auto mb-20">
      <div className="flex flex-col items-center gap-2 w-16">
        <span className="font-serif text-4xl md:text-5xl font-light text-[#1E1E1E]/90">{timeLeft.days}</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#1E1E1E]/40">Days</span>
      </div>
      <div className="flex flex-col items-center gap-2 w-16">
        <span className="font-serif text-4xl md:text-5xl font-light text-[#1E1E1E]/90">{timeLeft.hours}</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#1E1E1E]/40">Hours</span>
      </div>
      <div className="flex flex-col items-center gap-2 w-16">
        <span className="font-serif text-4xl md:text-5xl font-light text-[#1E1E1E]/90">{timeLeft.mins}</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#1E1E1E]/40">Mins</span>
      </div>
      <div className="flex flex-col items-center gap-2 w-16">
        <span className="font-serif text-4xl md:text-5xl font-light text-[#1E1E1E]/90">{timeLeft.secs}</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-[#1E1E1E]/40">Secs</span>
      </div>
    </div>
  );
};

// ==========================================
// 2. THE RSVP EVENT EXPERIENCE
// ==========================================
const RsvpExperience = ({ audioRef }: { audioRef: React.RefObject<HTMLAudioElement | null> }) => {
  const [step, setStep] = useState<'intro' | 'choices' | 'attending' | 'declining' | 'complete'>('intro');
  const [guestCount, setGuestCount] = useState(1);
  const [meal, setMeal] = useState('');
  const [isAttending, setIsAttending] = useState(true);

  // Audio Fade Out Logic
  useEffect(() => {
    if (step === 'complete' && audioRef.current) {
      const fadeInterval = setInterval(() => {
        if (audioRef.current!.volume > 0.05) {
          audioRef.current!.volume -= 0.05;
        } else {
          audioRef.current!.pause();
          audioRef.current!.currentTime = 0;
          clearInterval(fadeInterval);
        }
      }, 200);
    }
  }, [step, audioRef]);

  const triggerConfetti = () => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 50 * (timeLeft / duration);
      
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#C8A96B', '#F6F3EE', '#FFFFFF']
      }));
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#C8A96B', '#F6F3EE', '#FFFFFF']
      }));
    }, 250);
  };

  const handleAttend = () => {
    setIsAttending(true);
    setStep('attending');
    triggerConfetti();
  };

  const handleDecline = () => {
    setIsAttending(false);
    setStep('declining');
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto min-h-[60vh] flex flex-col items-center justify-center">
      <AnimatePresence mode="wait">
        
        {step === 'intro' && (
          <motion.div 
            key="intro"
            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center space-y-16 w-full"
          >
            <div className="space-y-6 max-w-md mx-auto">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#1E1E1E]/40">Dress Code</h4>
              <p className="font-serif italic text-xl text-[#1E1E1E]/80">Ivory • Champagne • Pastel Hues</p>
              <p className="text-sm font-light text-[#1E1E1E]/50">An evening of understated elegance.</p>
            </div>

            <div className="space-y-6 max-w-lg mx-auto pb-8">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#1E1E1E]/40">A Note from the Couple</h4>
              <p className="font-serif italic text-2xl text-[#1E1E1E]/80 leading-relaxed">
                We have dreamt of this celebration for many seasons. Having you with us would mean more than words could ever express.
              </p>
            </div>

            <button 
              onClick={() => setStep('choices')}
              className="px-10 py-5 rounded-full bg-[#1E1E1E] text-[#F6F3EE] text-xs uppercase tracking-[0.2em] transition-all duration-700 ease-out hover:scale-[1.03] hover:shadow-2xl hover:bg-black"
            >
              Open the Final Chapter
            </button>
          </motion.div>
        )}

        {step === 'choices' && (
          <motion.div 
            key="choices"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center space-y-8 w-full"
          >
            <p className="text-xs uppercase tracking-[0.4em] text-[#1E1E1E]/40 font-medium mb-4">RSVP</p>
            <button 
              onClick={handleAttend}
              className="w-full md:w-auto px-12 py-5 rounded-sm bg-[#1E1E1E] text-[#F6F3EE] text-sm uppercase tracking-[0.2em] transition-transform duration-700 ease-out hover:scale-[1.03]"
            >
              With Joy, We Will Attend
            </button>
            <button 
              onClick={handleDecline}
              className="w-full md:w-auto px-12 py-5 rounded-sm bg-transparent border border-[#1E1E1E]/20 text-[#1E1E1E]/60 text-sm uppercase tracking-[0.2em] transition-all duration-700 ease-out hover:border-[#1E1E1E]/50 hover:text-[#1E1E1E] hover:scale-[1.03]"
            >
              Sending Love From Afar
            </button>
          </motion.div>
        )}

        {step === 'attending' && (
          <motion.div 
            key="attending"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center w-full space-y-12"
          >
            <div className="space-y-4">
              <h3 className="text-3xl md:text-5xl font-serif italic text-[#1E1E1E]/90">Wonderful.</h3>
              <p className="text-[#1E1E1E]/60 font-light tracking-wide">A place at our table awaits you.</p>
            </div>

            <div className="w-full space-y-8 text-left">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 ml-4">Guest Name(s)</label>
                <input type="text" placeholder="Your full name" className="w-full bg-transparent border-b border-[#1E1E1E]/20 px-4 py-3 text-[#1E1E1E] font-serif text-xl focus:outline-none focus:border-[#C8A96B] transition-colors placeholder:text-[#1E1E1E]/20" />
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 ml-4 md:ml-0">Number of Guests</label>
                <div className="flex items-center gap-6 bg-[#1E1E1E]/5 rounded-full px-6 py-2 w-max">
                  <button onClick={() => setGuestCount(Math.max(1, guestCount - 1))} className="text-xl text-[#1E1E1E]/60 hover:text-[#1E1E1E] transition-colors">−</button>
                  <span className="font-serif text-xl w-4 text-center">{guestCount}</span>
                  <button onClick={() => setGuestCount(guestCount + 1)} className="text-xl text-[#1E1E1E]/60 hover:text-[#1E1E1E] transition-colors">+</button>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 ml-4">Meal Preference</label>
                <div className="flex flex-wrap gap-3">
                  {['Vegetarian', 'Non-Vegetarian', 'No Preference'].map((opt) => (
                    <button key={opt} onClick={() => setMeal(opt)} className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest border transition-all duration-500 ${meal === opt ? 'border-[#C8A96B] bg-[#C8A96B]/10 text-[#1E1E1E]' : 'border-[#1E1E1E]/10 text-[#1E1E1E]/50 hover:border-[#1E1E1E]/30'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <label className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 ml-4">One song that belongs on the dance floor?</label>
                <input type="text" placeholder="Tell us what absolutely must be played..." className="w-full bg-transparent border-b border-[#1E1E1E]/20 px-4 py-3 text-[#1E1E1E] font-serif text-xl focus:outline-none focus:border-[#C8A96B] transition-colors placeholder:text-[#1E1E1E]/20" />
              </div>
            </div>

            <button onClick={() => setStep('complete')} className="w-full py-5 rounded-sm bg-[#1E1E1E] text-[#F6F3EE] text-xs uppercase tracking-[0.2em] transition-transform duration-700 ease-out hover:scale-[1.02]">
              Reserve Our Place
            </button>
          </motion.div>
        )}

        {step === 'declining' && (
          <motion.div 
            key="declining"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center w-full space-y-12"
          >
            <div className="space-y-6 max-w-md">
              <p className="font-serif italic text-3xl text-[#1E1E1E]/80 leading-relaxed">
                Though distance keeps us apart, your blessings remain close to our hearts.
              </p>
            </div>
            <button onClick={() => setStep('complete')} className="w-full py-5 rounded-sm bg-[#1E1E1E] text-[#F6F3EE] text-xs uppercase tracking-[0.2em] transition-transform duration-700 ease-out hover:scale-[1.02]">
              Send Love
            </button>
          </motion.div>
        )}

        {step === 'complete' && (
          <motion.div 
            key="complete"
            initial={{ opacity: 0, scale: 0.95, filter: "blur(5px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center text-center space-y-12 py-20"
          >
            <div className="w-8 h-8 rounded-full border border-[#C8A96B]/50 flex items-center justify-center mb-4">
              <span className="text-[10px] text-[#C8A96B]">✧</span>
            </div>
            
            {isAttending ? (
              <div className="space-y-6">
                <p className="font-serif italic text-3xl md:text-4xl text-[#1E1E1E]/90 leading-relaxed">
                  How lovely.
                </p>
                <p className="text-lg font-light text-[#1E1E1E]/60 tracking-wide">
                  Thank you for becoming part of this chapter.
                </p>
                <p className="font-serif italic text-2xl text-[#1E1E1E]/80 pt-6">
                  We'll save you a dance.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="font-serif italic text-3xl md:text-4xl text-[#1E1E1E]/90 leading-relaxed">
                  Until then,
                </p>
                <p className="text-lg font-light text-[#1E1E1E]/60 tracking-wide">
                  we await this celebration with grateful hearts.
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ==========================================
// 3. MAIN APP & COVER PAGE OVERLAY
// ==========================================
export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isAnimatingEntrance, setIsAnimatingEntrance] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { scrollY } = useScroll();
  const audioOpacity = useTransform(scrollY, [0, 800], [1, 0]);

  useEffect(() => {
    audioRef.current = new Audio('/palace-ambience.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
  }, []);

  const handleEnterInvitation = () => {
    setIsAnimatingEntrance(true);
    
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log(e));
      setIsAudioPlaying(true);
    }

    setTimeout(() => {
      setHasEntered(true);
    }, 2200); // Wait for the Arch Reveal to complete
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isAudioPlaying) audioRef.current.pause();
    else audioRef.current.play().catch(e => console.log(e));
    setIsAudioPlaying(!isAudioPlaying);
  };

  return (
    <main className={`w-full text-[#1E1E1E] selection:bg-[#1E1E1E] selection:text-[#F6F3EE] relative ${!hasEntered ? 'h-screen overflow-hidden' : ''}`}>
      
      {/* 3D Canvas sits behind everything */}
      <CanvasScene />

      {/* ==========================================
          ACT I: THE COVER PAGE & ENVELOPE
          ========================================== */}
      <AnimatePresence>
        {!hasEntered && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
            
            {/* The Solid Background */}
            <motion.div 
              animate={{ opacity: isAnimatingEntrance ? 0 : 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 bg-[#F6F3EE] pointer-events-auto"
            />

            {/* The Arch Reveal Transition Effect */}
            {isAnimatingEntrance && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 6, opacity: [0, 1, 0] }}
                transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute m-auto w-[300px] h-[400px] border-[1px] border-[#1E1E1E]/20 rounded-t-[45%] pointer-events-none"
              />
            )}

            {/* The Framed Typography Content */}
            <motion.div 
              animate={{ opacity: isAnimatingEntrance ? 0 : 1, y: isAnimatingEntrance ? -20 : 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center justify-between text-center w-[90vw] md:w-[50vw] max-w-md h-[85vh] max-h-[800px] px-6 py-10 md:py-16 pointer-events-auto border border-[#1E1E1E]/15 bg-[#F6F3EE]/40 backdrop-blur-[2px]"
            >
              {/* Inner Luxury Corners */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#1E1E1E]/30" />
              <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#1E1E1E]/30" />
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#1E1E1E]/30" />
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#1E1E1E]/30" />

              {/* Header Section */}
              <div className="space-y-6 md:space-y-8 mt-4">
                <p className="text-[9px] md:text-[10px] tracking-[0.4em] uppercase text-[#1E1E1E]/50">
                  You Are Invited
                </p>
                <h1 className="text-5xl md:text-7xl font-serif font-light text-[#1E1E1E] leading-none">
                  Aarav <br/> 
                  <span className="text-3xl italic text-[#1E1E1E]/40 font-serif my-3 block">&</span> 
                  Saanvi
                </h1>
                <p className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#1E1E1E]/80">
                  18 · 19 December · 2027
                </p>
              </div>

              {/* Body Section */}
              <div className="space-y-8 my-auto">
                <p className="text-xs md:text-sm font-light text-[#1E1E1E]/70 leading-loose max-w-[280px] mx-auto">
                  Together with their families,<br/>
                  request the pleasure of your company<br/>
                  as they celebrate the beginning<br/>
                  of their forever.
                </p>
                <p className="text-[8px] md:text-[9px] tracking-[0.3em] uppercase text-[#1E1E1E]/60 flex items-center justify-center gap-3">
                  The Sharma Family <span className="text-[#C8A96B] text-[8px]">✦</span> The Mehta Family
                </p>
              </div>

              {/* Action Section */}
              <div className="space-y-6 w-full flex flex-col items-center pb-2">
                <button 
                  onClick={handleEnterInvitation} 
                  className="px-8 py-3 bg-transparent border border-[#1E1E1E]/20 text-[#1E1E1E] text-xs uppercase tracking-[0.2em] transition-all hover:-translate-y-[2px] hover:bg-[#1E1E1E] hover:text-[#F6F3EE] duration-500 w-max"
                >
                  Enter Invitation
                </button>
                <div className="space-y-1">
                  <p className="text-[8px] md:text-[9px] tracking-[0.2em] uppercase text-[#1E1E1E]/40">The Celebration Awaits</p>
                  <p className="text-[8px] tracking-[0.3em] uppercase text-[#1E1E1E]/60">Jaipur · India</p>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==========================================
          ACT II - VI: THE EXPERIENCE
          ========================================== */}
      {/* Audio Toggle blends away on scroll */}
      <motion.button 
        style={{ opacity: audioOpacity }}
        onClick={toggleAudio}
        className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-2 rounded-full mix-blend-difference text-[#F6F3EE] hover:opacity-70 transition-opacity"
      >
        <span className="text-xs">♪</span>
        <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Palace Strings</span>
      </motion.button>

      <div className="relative z-10 w-full flex flex-col items-center overflow-hidden">
        
        {/* HERO */}
        <section className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-40 min-h-screen flex flex-col justify-center items-center text-center">
          <div className="max-w-3xl space-y-8">
            <h2 className="text-sm uppercase tracking-[0.3em] text-[#1E1E1E]/40 font-light">You are invited</h2>
            <h1 className="text-6xl md:text-9xl font-serif font-light tracking-tighter leading-none text-[#1E1E1E]/90">
              The Grand <br className="hidden md:block"/> Archway
            </h1>
            <p className="text-lg md:text-xl text-[#1E1E1E]/60 font-light max-w-xl mx-auto leading-relaxed">
              Moving through spaces that reveal meaning. A cinematic journey through thresholds of love.
            </p>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-56 min-h-screen flex flex-col justify-center bg-transparent">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
            <div className="lg:col-span-7 space-y-20 text-left">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.4em] text-[#1E1E1E]/40 font-medium">Chapter II</p>
                <h2 className="text-6xl md:text-[clamp(5rem,8vw,8rem)] font-serif italic font-light tracking-tight text-[#1E1E1E]/90 leading-none">
                  Our Story
                </h2>
              </div>
              <p className="font-serif text-3xl md:text-4xl font-light text-[#1E1E1E]/80 tracking-wide max-w-2xl leading-[1.4]!">
                Two paths crossed, <br />not in haste, <br />but with the quiet certainty <br />that some souls are meant <br />to recognize each other.
              </p>
              <p className="text-base md:text-lg font-light text-[#1E1E1E]/60 leading-[1.9] max-w-135">
                It began in the quiet spaces between shared realities—a gradual alignment of worlds that felt entirely natural yet utterly inevitable. We realized that the most profound journeys don't require an engineered map; they unfold quietly when two people simply begin walking in the exact same direction.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pt-32 flex justify-end">
              <div className="relative w-[55vw] max-w-[420px] aspect-[3/4] overflow-hidden rounded-t-[45%] rounded-b-sm group">
                <div className="absolute inset-0 z-10 border border-[#F6F3EE]/40 rounded-t-[45%] rounded-b-sm pointer-events-none mix-blend-overlay" />
                <img 
                  src="/images/gallery1.jpg" 
                  alt="Aarav and Saanvi" 
                  className="object-cover w-full h-full grayscale-80 contrast-125 sepia-[.1] opacity-90 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* THE COUPLE */}
        <section className="w-full h-[50vh] bg-transparent flex flex-col justify-center items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <h3 className="text-5xl md:text-7xl font-serif font-light tracking-widest text-[#1E1E1E]/90">
              Aarav <span className="italic text-[#1E1E1E]/40 mx-4">&</span> Saanvi
            </h3>
            <p className="text-sm uppercase tracking-[0.4em] text-[#1E1E1E]/40">December 2027</p>
          </motion.div>
        </section>

        {/* EDITORIAL 1: THE BEGINNING (bg-transparent so 3D shows behind) */}
        <section className="w-full min-h-screen flex items-center justify-center py-24 bg-transparent relative z-20">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, filter: 'grayscale(100%)' }}
              whileInView={{ opacity: 1, filter: 'grayscale(30%) sepia(20%)' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[65vw] md:w-[50vw] max-w-[540px] aspect-[4/5] mx-auto overflow-hidden rounded-t-[45%] rounded-b-sm order-1"
            >
              <img 
                src="/images/gallery2.jpg" 
                alt="The Beginning" 
                className="w-full h-full object-cover contrast-125"
              />
              <div className="absolute inset-2 border border-[#F6F3EE]/50 rounded-t-[45%] rounded-b-sm pointer-events-none mix-blend-overlay" />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 order-2 text-center md:text-left"
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#1E1E1E]/40">01 — The Beginning</p>
              <h2 className="text-4xl md:text-6xl font-serif italic font-light text-[#1E1E1E]/90">
                The Beginning
              </h2>
              <p className="text-lg md:text-xl font-light text-[#1E1E1E]/60 leading-relaxed max-w-sm mx-auto md:mx-0">
                Some meetings feel less like introductions, and more like remembering.
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 pt-4">New Delhi • Winter 2025</p>
            </motion.div>
          </div>
        </section>

        {/* EDITORIAL 2: THE FAMILIARITY (bg-transparent so 3D shows behind) */}
        <section className="w-full min-h-screen flex items-center justify-center py-24 bg-transparent relative z-20">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 order-2 md:order-1 text-center md:text-right"
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#1E1E1E]/40">02 — The Familiarity</p>
              <h2 className="text-4xl md:text-6xl font-serif italic font-light text-[#1E1E1E]/90">
                The Familiarity
              </h2>
              <p className="text-lg md:text-xl font-light text-[#1E1E1E]/60 leading-relaxed max-w-sm mx-auto md:ml-auto md:mr-0">
                We built our story slowly, one ordinary day at a time.
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 pt-4">Countless cups of coffee. <br/> Endless conversations.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, borderColor: "rgba(246, 243, 238, 0)" }}
              whileInView={{ opacity: 1, borderColor: "rgba(246, 243, 238, 0.4)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="relative w-[65vw] md:w-[50vw] max-w-[540px] aspect-[4/5] mx-auto overflow-hidden rounded-t-[45%] rounded-b-sm order-1 md:order-2 border-[4px]"
            >
              <img 
                src="/images/gallery3.jpg" 
                alt="The Familiarity" 
                className="w-full h-full object-cover grayscale sepia-[.1] contrast-125"
              />
            </motion.div>
          </div>
        </section>

        {/* EDITORIAL 3: FOREVER (bg-transparent so 3D shows behind) */}
        <section className="w-full min-h-screen flex items-center justify-center py-24 bg-transparent relative z-20">
          <div className="max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col items-center text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 mb-16 z-10"
            >
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#1E1E1E]/40">03 — Forever</p>
              <h2 className="text-4xl md:text-6xl font-serif italic font-light text-[#1E1E1E]/90">
                Forever
              </h2>
              <p className="text-lg md:text-xl font-light text-[#1E1E1E]/60 leading-relaxed max-w-md mx-auto">
                Now, with grateful hearts, we invite you to witness the next chapter.
              </p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/40 pt-4">A promise beneath palace lights.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="relative w-[75vw] md:w-[55vw] max-w-[600px] aspect-[3/2] overflow-hidden rounded-sm"
            >
              <motion.img 
                animate={{ scale: [0.98, 1, 0.98] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop" 
                alt="Forever Begins" 
                className="w-full h-full object-cover grayscale sepia-[.1] contrast-125 object-top"
              />
              <div className="absolute inset-4 border border-[#F6F3EE]/30 pointer-events-none mix-blend-overlay" />
            </motion.div>
          </div>
        </section>

        {/* CHAPTER III: THE CELEBRATION */}
        <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-32 min-h-screen flex flex-col justify-center items-center text-center bg-transparent">
          <div className="max-w-3xl w-full">
            <p className="text-xs uppercase tracking-[0.4em] text-[#1E1E1E]/40 font-medium mb-6">Chapter III</p>
            <h2 className="text-5xl md:text-8xl font-serif font-light tracking-tight text-[#1E1E1E]/90 mb-16">
              The Celebration
            </h2>
            
            <Countdown />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-2xl mx-auto text-center md:text-left">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 flex flex-col items-center md:items-start"
              >
                <h4 className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#1E1E1E]/40 font-semibold">
                  <span>The Marriage</span> <span className="text-[10px] text-[#C8A96B]/60">✧</span>
                </h4>
                <p className="font-serif text-xl text-[#1E1E1E]/80">Saturday, 18 December 2027</p>
                <p className="text-sm text-[#1E1E1E]/50 font-light leading-relaxed">The Palace Pavilion <br/> 7:00 PM</p>
                <a href="#" className="inline-block mt-4 text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/60 border-b border-[#1E1E1E]/20 pb-1 hover:text-[#1E1E1E] hover:border-[#1E1E1E] transition-all">
                  [ View Directions ]
                </a>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                className="space-y-4 flex flex-col items-center md:items-start"
              >
                <h4 className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#1E1E1E]/40 font-semibold">
                  <span>The Reception</span> <span className="text-[10px] text-[#C8A96B]/60">✧</span>
                </h4>
                <p className="font-serif text-xl text-[#1E1E1E]/80">Sunday, 19 December 2027</p>
                <p className="text-sm text-[#1E1E1E]/50 font-light leading-relaxed">The Grand Ballroom <br/> 8:00 PM</p>
                <a href="#" className="inline-block mt-4 text-[10px] uppercase tracking-[0.2em] text-[#1E1E1E]/60 border-b border-[#1E1E1E]/20 pb-1 hover:text-[#1E1E1E] hover:border-[#1E1E1E] transition-all">
                  [ View Directions ]
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CHAPTER IV: PRESENCE & RSVP */}
        <section className="w-full max-w-4xl mx-auto px-6 md:px-12 py-40 min-h-screen flex flex-col justify-center items-center text-center bg-transparent relative z-20">
          <RsvpExperience audioRef={audioRef} />

          {/* TINY FOOTER AUDIO ICON & SIGNATURE */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.5 }}
            className="pt-40 space-y-8 flex flex-col items-center"
          >
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#1E1E1E]/30 font-medium">With love</p>
              <h3 className="text-3xl md:text-4xl font-serif italic font-light text-[#1E1E1E]/70">
                Aarav & Saanvi
              </h3>
            </div>
            
            <button onClick={toggleAudio} className="text-[#1E1E1E]/30 hover:text-[#1E1E1E] transition-colors mt-12 flex flex-col items-center gap-2 group">
               <span className="text-lg">♪</span>
               <span className="text-[8px] uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">Music</span>
            </button>
          </motion.div>
        </section>

      </div>
    </main>
  );
}