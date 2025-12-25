import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function HeroSection({ onScrollToRegister }) {
  const [videoUrl, setVideoUrl] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = React.useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const fetchVideoUrl = async () => {
      const settings = await base44.entities.Settings.list();
      if (settings.length > 0 && settings[0].hero_video_url) {
        setVideoUrl(settings[0].hero_video_url);
      }
    };
    fetchVideoUrl();
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay was prevented, user needs to interact first
      });
    }
  }, [videoUrl]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Video Background */}
      {isMobile && videoUrl ? (
        videoUrl.endsWith('.gif') ? (
          <img
            src={videoUrl}
            alt="Background"
            className="absolute w-full h-full object-cover"
            style={{
              minWidth: '100%',
              minHeight: '100%',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute w-full h-full object-cover"
            style={{
              minWidth: '100%',
              minHeight: '100%',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        )
      ) : (
        <iframe
          className="absolute pointer-events-none"
          style={{
            width: '177.77vh',
            height: '100vh',
            minWidth: '100vw',
            minHeight: '100vh',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)'
          }}
          src="https://www.youtube.com/embed/dQ6qfoBGD3U?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=dQ6qfoBGD3U&playsinline=1&enablejsapi=1"
          title="Background video"
          frameBorder="0"
          allow="autoplay; encrypted-media; fullscreen"
          playsInline />
      )}


      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-slate-950/30" />

      {/* Animated firefly particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-amber-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0.5],
            x: [0, Math.random() * 100 - 50],
            y: [0, Math.random() * 100 - 50]
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }} />

        )}
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}>

          <p className="text-amber-400/80 uppercase tracking-[0.3em] text-sm mb-6 font-light">
            An Intimate Experience
          </p>
          
          <h1 className="text-7xl md:text-9xl font-extralight text-white mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              Firefly
            </span>
          </h1>
          
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-8" />
          
          <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">A silent disco gathering where strangers become friends through music


          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16">

          <button
            onClick={onScrollToRegister}
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25">

            <span className="relative z-10">Reserve Your Spot</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2">

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>

            <ChevronDown className="w-6 h-6 text-amber-400/50" />
          </motion.div>
        </motion.div>
      </div>
    </section>);

}