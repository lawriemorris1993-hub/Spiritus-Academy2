import { useState } from "react";
import { MessageSquareCode, Send, X, ExternalLink, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const counselors = [
    {
      name: "Sister Mary Ncube",
      role: "Registrar Director",
      phone: "+263 775 939 333",
      url: "https://wa.me/263775939333?text=Hello%20Spiritus%20Academy%20Registrar%2C%20I%20would%20like%20to%20inquire%20about%20admissions.",
      status: "Available"
    },
    {
      name: "Dr. Arthur Sibanda",
      role: "Principal Administrator",
      phone: "+263 778 279 814",
      url: "https://wa.me/263778279814?text=Hello%20Spiritus%20Academy%20Admissions%2C%20I%20would%20like%20to%20ask%20a%20few%20questions.",
      status: "Immediate Support"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans" id="whatsapp-floating-widget">
      {/* Expanded Consultation Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            className="mb-4 w-80 bg-brand-navy border border-brand-gold/30 rounded-sm shadow-2xl overflow-hidden text-brand-cream"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-navy to-brand-navy/90 p-4 border-b border-brand-gold/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-brand-gold/20 flex items-center justify-center border border-brand-gold/30 text-brand-gold">
                  <MessageSquareCode className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-brand-cream uppercase tracking-wider">
                    SPICA Outreach
                  </h4>
                  <p className="text-[10px] text-brand-gold">
                    Connect instantly with admissions
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-brand-cream/60 hover:text-brand-cream p-1 rounded-sm focus:outline-none cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Counselors List */}
            <div className="p-4 space-y-3 bg-brand-navy/95">
              <p className="text-xs text-brand-cream/70 leading-relaxed mb-3">
                Click a coordinator below to start a live conversation directly on WhatsApp.
              </p>

              {counselors.map((c, idx) => (
                <a
                  key={idx}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-sm border border-brand-cream/10 hover:border-brand-gold bg-brand-white/5 hover:bg-brand-white/10 transition-all group focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    {/* Stylized high-register monogram */}
                    <div className="w-9 h-9 rounded-full bg-brand-gold font-display font-bold text-brand-navy flex items-center justify-center text-xs shrink-0 select-none">
                      {c.name.split(" ").pop()?.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h5 className="font-display font-medium text-xs text-brand-cream group-hover:text-brand-gold transition-colors">
                        {c.name}
                      </h5>
                      <p className="text-[9px] text-brand-cream/60 font-sans tracking-wide">
                        {c.role}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse" />
                        <span className="text-[8px] text-emerald-400 font-mono tracking-wider uppercase">
                          {c.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-brand-cream/40 group-hover:text-brand-gold group-hover:translate-x-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-brand-white/5 px-4 py-2 text-center text-[9px] text-brand-cream/40 font-mono border-t border-brand-cream/10 tracking-widest uppercase">
              Bulawayo • Zimbabwe High School
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pulsing Trigger Button */}
      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group bg-brand-navy hover:bg-brand-navy/95 border border-brand-gold/60 text-brand-gold w-14 h-14 rounded-full shadow-[0_4px_25px_rgba(11,35,70,0.4)] hover:shadow-[0_4px_30px_rgba(184,148,67,0.3)] flex items-center justify-center cursor-pointer transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none"
          aria-label="Direct Admissions Consultation on WhatsApp"
        >
          {/* Pulsing ring indicator */}
          <div className="absolute inset-0 rounded-full bg-brand-gold/20 -z-10 group-hover:scale-125 transition-all duration-1000 animate-ping" />

          {isOpen ? (
            <X className="w-6 h-6 text-brand-gold transition-transform duration-300" />
          ) : (
            <MessageSquareCode className="w-6 h-6 text-brand-gold transition-transform duration-300 group-hover:rotate-6" />
          )}
        </button>
      </div>
    </div>
  );
}
