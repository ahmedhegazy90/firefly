import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694bed47af6f8bd6b3d07062/7030c0892_tempImageYUvWVH.jpg"
          alt="Firefly gathering"
          className="w-full h-full object-cover object-center opacity-60"
          style={{ minWidth: '100%', minHeight: '100%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-900/50 to-slate-950/60" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
      
      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-extralight text-white mb-6">
            What is <span className="text-amber-400">Firefly</span>?
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mb-12" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8 text-center"
        >
          <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed">
            Imagine a cozy room with good-natured people, connected through wireless headphones, 
            watching their peers perform their art to the room.
          </p>

          <p className="text-lg text-slate-400 font-light leading-relaxed">
            Firefly brings together music lovers in an intimate house setting for a unique 
            silent disco experience. No booming speakers, no shouting over music—just pure, 
            studio-quality, immersive sound delivered directly to you, creating a surreal 
            experience where everyone shares the moment yet experiences it uniquely.
          </p>

          <p className="text-lg text-slate-400 font-light leading-relaxed">
            When you take off your headphones, you'll find new friends, unexpected 
            conversations, and the magic of a newly shared experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/20"
        >
          <p className="text-center text-amber-200/90 text-lg font-light italic">
            "Poems are rough notations for the music we are" - Rumi
          </p>
        </motion.div>
      </div>
    </section>
  );
}