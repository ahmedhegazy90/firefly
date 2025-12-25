import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Headphones, Users, Music } from 'lucide-react';

const details = [
  {
    icon: Calendar,
    label: "Date",
    value: "Saturday, January 10, 2026",
  },
  {
    icon: Clock,
    label: "Time",
    value: "5:00 PM - 8:00 PM",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Secret Location (revealed upon registration)",
  },
];

const features = [
  {
    icon: Headphones,
    title: "Silent Disco",
    description: "Premium wireless headsets for high quality listening",
  },
  {
    icon: Music,
    title: "Open Mic",
    description: "Any guest is welcome to come up and perform",
  },
  {
    icon: Users,
    title: "Intimate Gathering",
    description: "Limited to 30 guests for a connected experience",
  },
];

export default function EventDetails() {
  return (
    <section className="py-32 px-6 bg-slate-950 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/5 via-transparent to-transparent" />
      
      <div className="max-w-5xl mx-auto relative">
        {/* Event Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-24 max-w-md md:max-w-none mx-auto">
          {details.map((detail, index) => (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-amber-500/30 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              <div className="relative">
                <detail.icon className="w-6 h-6 text-amber-400 mb-4" />
                <p className="text-slate-500 text-sm uppercase tracking-wider mb-2">{detail.label}</p>
                <p className="text-white text-lg font-light">{detail.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-amber-400" />
              </div>
              <h3 className="text-xl font-light text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 font-light leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}