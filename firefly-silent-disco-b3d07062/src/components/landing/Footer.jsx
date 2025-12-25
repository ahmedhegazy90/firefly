import React from 'react';
import { Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 px-6 bg-slate-950 border-t border-slate-900">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-extralight text-white mb-2">
              <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                Firefly
              </span>
            </h3>
            <p className="text-slate-500 text-sm font-light">
              A silent disco experience
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:border-amber-500 hover:text-amber-400 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="mailto:hello@firefly.events"
              className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:border-amber-500 hover:text-amber-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 text-center">
          <p className="text-slate-600 text-sm font-light">
            © {new Date().getFullYear()} Firefly. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}