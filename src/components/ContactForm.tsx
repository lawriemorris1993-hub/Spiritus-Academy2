import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, HelpCircle, Check, AlertCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Inquiry on Admissions",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill out all required fields (Name, Email, Message)");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Inquiry on Admissions",
        message: ""
      });
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12" id="contact-inner-grid">
      {/* Left Info Column */}
      <div className="lg:col-span-5 space-y-8">
        <div>
          <span className="font-mono text-xs tracking-widest text-[#B89443] uppercase block mb-2 font-bold">Connect Directly</span>
          <h3 className="font-display font-medium text-3xl text-brand-navy leading-tight">
            We look forward to welcoming you.
          </h3>
          <p className="font-sans text-brand-navy/70 text-xs sm:text-sm mt-3 leading-relaxed font-light">
            Our registration offices are open Monday to Friday, from 8:00 AM to 4:30 PM. Feel free to contact our administrative board through any preferred medium.
          </p>
        </div>

        {/* Contact info cards */}
        <div className="space-y-4">
          <div className="flex gap-4 p-5 bg-white border border-brand-navy/10 hover:border-brand-gold transition-colors rounded-none">
            <div className="w-10 h-10 rounded-none bg-brand-navy flex items-center justify-center text-brand-gold shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-bold text-[10px] tracking-widest uppercase text-brand-navy">Campus Location</p>
              <p className="font-sans text-sm text-brand-navy font-semibold mt-1">Bulawayo, Zimbabwe</p>
              <p className="font-sans text-xs text-brand-navy/60 mt-0.5 font-light">Suburbs District residential block</p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-white border border-brand-navy/10 hover:border-brand-gold transition-colors rounded-none">
            <div className="w-10 h-10 rounded-none bg-brand-navy flex items-center justify-center text-brand-gold shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-bold text-[10px] tracking-widest uppercase text-brand-navy">Admissions Email</p>
              <a 
                href="mailto:info@spicaacademy.co.zw" 
                className="font-sans text-sm text-brand-navy hover:text-brand-gold font-semibold mt-1 block hover:underline transition-colors focus:outline-none"
              >
                info@spicaacademy.co.zw
              </a>
              <p className="font-sans text-xs text-brand-navy/60 mt-0.5 font-mono">Monitored response in 24 hours</p>
            </div>
          </div>

          <div className="flex gap-4 p-5 bg-white border border-brand-navy/10 hover:border-brand-gold transition-colors rounded-none">
            <div className="w-10 h-10 rounded-none bg-brand-navy flex items-center justify-center text-brand-gold shrink-0">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="font-display font-bold text-[10px] tracking-widest uppercase text-brand-navy">Admissions Registry Phones</p>
              <div className="mt-1 space-y-0.5 text-sm font-semibold tracking-wide text-brand-navy">
                <a href="https://wa.me/263775939333" target="_blank" rel="noopener noreferrer" className="block hover:text-brand-gold transition-colors focus:outline-none">
                  +263 775 939 333
                </a>
                <a href="https://wa.me/263778279814" target="_blank" rel="noopener noreferrer" className="block hover:text-brand-gold transition-colors focus:outline-none">
                  +263 778 279 814
                </a>
              </div>
              <p className="font-sans text-xs text-brand-navy/60 mt-0.5 font-light">Click numbers to chat on WhatsApp</p>
            </div>
          </div>
        </div>

        {/* Dynamic customized Vector Campus Map (No clumsy blank iframes) */}
        <div className="border border-brand-gold/30 rounded-none overflow-hidden bg-brand-navy p-6 text-brand-cream relative">
          <div className="absolute top-4 right-4 bg-brand-gold/10 border border-brand-gold/30 rounded-none px-2.5 py-0.5 text-[9px] font-mono tracking-widest text-brand-gold uppercase">
            Campus Map
          </div>
          <h4 className="font-display font-bold text-[10px] tracking-widest uppercase text-[#B89443] mb-1">
            Spiritus Academy Location Schema
          </h4>
          <p className="text-[11px] text-brand-cream/60 font-sans mb-4 font-light">
            Bulawayo Suburban Green belt residential estate
          </p>

          {/* Map Vector Mock */}
          <div className="w-full h-44 bg-brand-navy/60 border border-brand-cream/10 rounded-none relative overflow-hidden flex items-center justify-center bg-[linear-gradient(rgba(247,243,236,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(247,243,236,0.02)_1px,transparent_1px)] bg-[size:16px_16px]">
            {/* Styled roads & locations */}
            <div className="absolute left-0 right-0 top-1/2 h-[3px] bg-brand-cream/10 -translate-y-1/2 transform rotating-12" />
            <div className="absolute top-0 bottom-0 left-1/3 w-[3px] bg-brand-cream/10 -translate-x-1/2" />
            <div className="absolute right-12 top-10 bottom-10 w-24 border border-dashed border-brand-gold/25 rounded-none flex items-center justify-center bg-brand-navy text-[10px] uppercase font-mono tracking-wider italic text-[#B89443]/60">
              Centenary Park
            </div>
            <div className="absolute left-6 bottom-6 w-20 h-10 border border-brand-cream/10 rounded-none flex items-center justify-center bg-brand-navy text-[9px] uppercase font-mono tracking-wide text-brand-cream/40">
              Suburbs Rd
            </div>
            
            {/* School Campus Central Pin */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center group-hover:scale-105 transition-transform duration-300"
            >
              <div className="w-9 h-9 rounded-none bg-brand-gold/20 flex items-center justify-center border border-brand-gold transform rotate-45">
                <div className="w-5 h-5 rounded-none bg-brand-gold flex items-center justify-center text-brand-navy font-bold text-xs -rotate-45">
                  S
                </div>
              </div>
              <div className="mt-2 bg-brand-navy border border-brand-gold text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-none text-brand-gold whitespace-nowrap">
                Spiritus Campus
              </div>
            </motion.div>
          </div>
          
          <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-brand-cream/50 uppercase tracking-widest">
            <span>Lat: -20.1583° S</span>
            <span>Lon: 28.5833° E</span>
          </div>
        </div>
      </div>

      {/* Right Contact Form Column */}
      <div className="lg:col-span-7">
        <div className="bg-white p-6 md:p-8 rounded-none border border-brand-navy/10 relative">
          <div className="absolute top-0 right-12 w-24 h-1 bg-brand-gold" />
          
          <h4 className="font-display font-bold text-base text-brand-navy uppercase tracking-widest mb-1 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#B89443]" /> Send a Direct Inquiry
          </h4>
          <p className="font-sans text-brand-navy/60 text-xs mb-6 font-light">
            Have programmatic questions or need customized scheduling? Message SPICA Academy board.
          </p>

          <form onSubmit={handleFormSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border-l-2 border-red-500 text-red-700 text-xs font-sans rounded-none flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-sans rounded-none flex items-center gap-3 animate-fade-in mb-4">
                <div className="w-8 h-8 rounded-none bg-emerald-500 text-brand-white flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-emerald-950 font-display text-xs uppercase tracking-widest">Message Transmitted Successfully</h5>
                  <p className="text-emerald-800/80 mt-1 text-xs">Thank you, we will contact you via email shortly.</p>
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Full Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="e.g. Rachel Marufu"
                className="w-full px-4 py-3 bg-brand-cream/30 border border-brand-navy/10 rounded-none font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Email Address <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="e.g. rachel@domain.com"
                  className="w-full px-4 py-3 bg-brand-cream/30 border border-brand-navy/10 rounded-none font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  placeholder="e.g. +263 77X XXX XXX"
                  className="w-full px-4 py-3 bg-brand-cream/30 border border-brand-navy/10 rounded-none font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Inquiry Focus / Target Area</label>
              <select
                value={formData.subject}
                onChange={(e) => handleInputChange("subject", e.target.value)}
                className="w-full px-4 py-3 bg-brand-cream/30 border border-brand-navy/10 rounded-none font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold appearance-none"
              >
                <option value="Inquiry on Admissions">Inquiry on Admissions & Entry Requirements</option>
                <option value="Curriculum & Subjects">Curriculum & Subjects (ZIMSEC Focus)</option>
                <option value="Sports & Co-curricular Activities">Sports & Co-curricular Activities</option>
                <option value="Tuition Structure & Bursaries">Tuition Structure & School Fees</option>
                <option value="Other Administration">Other General Administration</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Detailed Message <span className="text-red-500">*</span></label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                placeholder="Kindly type your specific question or request guidance here..."
                className="w-full px-4 py-3 bg-brand-cream/30 border border-brand-navy/10 rounded-none font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 py-3 bg-brand-navy hover:bg-[#B89443] hover:text-white transition-colors duration-300 text-brand-gold text-[10px] font-mono font-bold tracking-widest uppercase rounded-none cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3 h-3 border-2 border-brand-gold border-t-transparent rounded-none animate-spin" />
                  Transmitting...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
