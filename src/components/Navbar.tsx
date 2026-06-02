import { useState, useEffect } from "react";
import { Menu, X, GraduationCap, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenApplyModal: () => void;
  logoSrc: string;
}

export default function Navbar({ onOpenApplyModal, logoSrc }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Academics", id: "academics" },
    { label: "Student Life", id: "student-life" },
    { label: "Admissions", id: "admissions" },
    { label: "Contact Us", id: "contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active section highlights
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
    }
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FFFFFF] shadow-md py-3 border-b border-brand-navy/10"
            : "bg-brand-cream-light/95 backdrop-blur-sm py-4 border-b border-brand-navy/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* School Logo & Title */}
            <button
              id="brand-logo-btn"
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            >
              <div className="w-10 h-10 bg-brand-navy flex items-center justify-center rounded-xs shrink-0 transition-transform duration-300 group-hover:scale-105">
                <span className="text-brand-gold font-serif text-xl font-bold italic">S</span>
              </div>
              <div className="leading-none">
                <span className="block font-display font-bold text-sm tracking-widest uppercase text-brand-navy">
                  SPIRITUS ACADEMY
                </span>
                <span className="block font-sans font-semibold text-[9px] tracking-widest text-[#B89443] uppercase mt-0.5">
                  BULAWAYO, ZIMBABWE
                </span>
              </div>
            </button>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav" className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-2 font-display text-[11px] uppercase tracking-widest font-semibold cursor-pointer transition-colors duration-200 focus:outline-none ${
                    activeSection === item.id
                      ? "text-brand-gold underline decoration-brand-gold underline-offset-4 decoration-2"
                      : "text-brand-navy/80 hover:text-brand-gold"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Right Action CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <button
                id="apply-nav-btn"
                onClick={onOpenApplyModal}
                className="bg-brand-gold text-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-widest hover:bg-brand-navy transition-colors rounded-none cursor-pointer focus:outline-none"
              >
                Apply Now
              </button>
            </div>

            {/* Mobile Navigation Toggle (Hamburger) */}
            <div className="flex md:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-sm focus:outline-none cursor-pointer ${
                  isScrolled ? "text-brand-cream hover:text-brand-gold" : "text-brand-navy hover:text-brand-gold"
                }`}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] z-40 md:hidden bg-brand-navy border-b border-brand-gold/20 shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center justify-between px-4 py-3 rounded-sm font-display text-sm tracking-wide font-medium cursor-pointer text-left transition-colors duration-200 ${
                      activeSection === item.id
                        ? "bg-brand-gold/10 text-brand-gold border-l-2 border-brand-gold"
                        : "text-brand-cream/80 hover:bg-brand-cream/5 hover:text-brand-cream"
                    }`}
                  >
                    {item.label}
                    <ChevronRight className={`w-4 h-4 transition-transform ${activeSection === item.id ? "rotate-90 text-brand-gold" : "text-brand-cream/30"}`} />
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-brand-cream/10 flex flex-col gap-3">
                <button
                  id="mobile-apply-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenApplyModal();
                  }}
                  className="w-full py-3 bg-brand-gold hover:bg-brand-gold/90 text-brand-navy font-display font-semibold text-center text-xs tracking-widest uppercase rounded-sm cursor-pointer transition-colors duration-200"
                >
                  Apply Online
                </button>
                <div className="text-center text-[10px] text-brand-cream/40 font-mono tracking-wider">
                  BULAWAYO, ZIMBABWE • ROOTED IN FAITH
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
