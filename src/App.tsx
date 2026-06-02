import React, { useState, useEffect } from "react";
import { 
  ArrowUpRight, 
  BookOpen, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  Check, 
  MessageSquare,
  Sparkles, 
  Quote, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin,
  Compass,
  GraduationCap,
  ShieldCheck,
  Building,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Navbar from "./components/Navbar";
import AdmissionsWizard from "./components/AdmissionsWizard";
import ContactForm from "./components/ContactForm";
import WhatsAppWidget from "./components/WhatsAppWidget";

import { 
  STATS, 
  DEPARTMENTS, 
  WHY_CHOOSE_US, 
  STUDENT_LIFE_ACTIVITIES, 
  ADMISSION_STEPS, 
  TESTIMONIALS 
} from "./data";

// Exact generated paths from the workspace image-generation tool
const BRAND_LOGO_IMG = "/src/assets/images/spiritus_academy_logo_1780403627621.png";
const HER0_STUDENT_IMG = "/src/assets/images/student_portrait_1780403644935.png";
const CAMPUS_BANNER_IMG = "/src/assets/images/academy_banner_1780403660050.png";

export default function App() {
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isBookVisitOpen, setIsBookVisitOpen] = useState(false);
  const [bookedDetails, setBookedDetails] = useState({ date: "", name: "", email: "" });
  const [bookedSuccess, setBookedSuccess] = useState(false);
  
  // Custom interactive department tab state 
  const [selectedDeptIndex, setSelectedDeptIndex] = useState(0);

  // Auto counter increment stimulation
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0]);

  useEffect(() => {
    // Standard slow dynamic ticker for the premium statistical counters
    const interval = setTimeout(() => {
      setAnimatedStats([100, 100, 100, 100]);
    }, 500);
    return () => clearTimeout(interval);
  }, []);

  const handleBookVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookedDetails.name || !bookedDetails.date || !bookedDetails.email) return;
    setBookedSuccess(true);
    setTimeout(() => {
      setBookedSuccess(false);
      setIsBookVisitOpen(false);
      setBookedDetails({ date: "", name: "", email: "" });
    }, 3000);
  };

  return (
    <div className="bg-brand-cream text-brand-navy min-h-screen relative selection:bg-brand-gold/30 selection:text-brand-navy overflow-hidden">
      
      {/* 1. STICKY DYNAMIC NAVIGATION BAR */}
      <Navbar 
        onOpenApplyModal={() => setIsApplyModalOpen(true)} 
        logoSrc={BRAND_LOGO_IMG} 
      />

      {/* 2. PREMIUM SPLIT-SCREEN HERO SECTION */}
      <section 
        id="home" 
        className="pt-32 pb-16 md:pt-40 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Left: Text Content and Core Branding */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 border border-brand-gold px-3.5 py-1 rounded-full w-fit">
                <span className="w-2 h-2 bg-brand-gold rounded-full"></span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#B89443]">ZIMSEC Curriculum • Form 1 — 6</span>
              </div>
              <div className="text-[11px] font-bold tracking-widest text-brand-navy uppercase">Spiritus Academy Bulawayo</div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif leading-[0.95] tracking-tight italic text-brand-navy">
                Rooted in Faith.<br/><span className="text-brand-gold">Growing in Grace.</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-brand-navy/70 leading-relaxed font-light pr-12">
              A leading Zimbabwean secondary school offering quality academic excellence in a nurturing and disciplined Christian environment.
            </p>

            {/* CTA Buttons - Sharp Editorial Style */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                id="hero-apply-btn"
                onClick={() => setIsApplyModalOpen(true)}
                className="bg-brand-navy text-white px-8 py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 rounded-none transition-all duration-300 hover:bg-brand-gold cursor-pointer"
              >
                Start Application <ArrowUpRight className="w-4 h-4 text-brand-gold" />
              </button>

              <button
                id="hero-book-btn"
                onClick={() => setIsBookVisitOpen(true)}
                className="border border-brand-navy px-8 py-4 text-xs font-bold uppercase tracking-widest rounded-none transition-all duration-300 hover:bg-brand-navy hover:text-white cursor-pointer"
              >
                Book A Visit
              </button>
            </div>

            {/* Bulawayo Accreditation Signature */}
            <div className="pt-6 border-t border-brand-navy/10 flex items-center gap-5 justify-start text-[10px] font-mono text-brand-navy/60 uppercase tracking-wider">
              <div>
                <p className="text-brand-navy font-bold">ZIMSEC CURRICULUM</p>
                <p>Form 1 - Upper Six Roster</p>
              </div>
              <div className="w-[1px] h-8 bg-brand-navy/10" />
              <div>
                <p className="text-brand-navy font-bold">ACCREDITATION</p>
                <p>Independent Secondary School</p>
              </div>
            </div>
          </div>

          {/* Hero Right: Framed Portrait of Student */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Background luxury border and shapes */}
            <div className="absolute inset-4 border border-brand-gold -m-4 z-0 rounded-none translate-x-3 translate-y-3 pointer-events-none" />

            {/* Main Student Image Frame - Sharp & Sophisticated */}
            <div className="relative z-10 w-full aspect-[1122/1402] max-w-sm mx-auto overflow-hidden rounded-none border-2 border-brand-navy group bg-brand-navy p-2">
              <div className="w-full h-full border border-brand-gold/40 relative overflow-hidden">
                <img
                  src={HER0_STUDENT_IMG}
                  alt="Confident Spiritus Academy Secondary Student"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Vintage multiply blend sweep */}
                <div className="absolute inset-0 bg-brand-navy/20 mix-blend-multiply pointer-events-none" />
              </div>
              
              {/* Image floaters - Elegant card with classic editorial quotes */}
              <div className="absolute bottom-6 right-6 left-6 bg-[#F7F3EC] p-6 max-w-[240px] shadow-2xl border border-brand-navy/10">
                <div className="text-[10px] uppercase tracking-widest text-[#B89443] font-bold mb-2">Our Mission</div>
                <p className="text-xs leading-relaxed italic text-brand-navy font-serif">
                  "Forming tomorrow's leaders through excellence, character, and faith."
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. DYNAMIC STATS COUNTER SECTIONS - Editorial Grid bar */}
      <section className="bg-white border-y border-brand-navy/10 py-0 relative">
        <div className="max-w-7xl mx-auto px-0">
          <div className="grid grid-cols-2 lg:grid-cols-4" id="stats-grid">
            {STATS.map((s, idx) => (
              <div 
                key={idx} 
                className="border-b lg:border-b-0 border-r border-brand-navy/10 flex flex-col items-center justify-center p-8 sm:p-10 text-center group hover:bg-[#F7F3EC] transition-colors duration-300"
              >
                <div className="text-3xl sm:text-4xl font-serif italic text-[#B89443]">
                  {animatedStats[idx] > 0 ? s.value : "0"}
                </div>
                <div className="text-[10px] uppercase tracking-widest font-bold mt-2 text-brand-navy">
                  {s.label}
                </div>
                <div className="text-[11px] text-[#0B2346]/60 font-sans mt-1">
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY SPIRITUS? (ABOUT US SECTION) */}
      <section id="about" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs tracking-widest text-brand-gold uppercase block font-semibold">Institutional Values</span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl leading-tight uppercase">
            WHY SPIRITUS ACADEMY?
          </h2>
          <div className="h-[1px] w-20 bg-brand-gold mx-auto my-4" />
          <p className="font-serif italic text-base sm:text-lg text-brand-gold max-w-2xl mx-auto">
            Grounded in faith and committed to outstanding academic execution, SPICA provides a physical and spiritual framework helping secondary students reach their ultimate potential.
          </p>
        </div>

        {/* About detail categories in structured modern clean cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" id="about-cards-row">
          {[
            {
              title: "Academic Excellence",
              text: "Comprehensive focus on the ZIMSEC syllabus preparing Form 1 to Form 6 candidates to consistently register exceptional board exam pass rates.",
              emphasis: "Meticulous exam preparation, qualified department heads, subject mastery track systems."
            },
            {
              title: "Christian Value Orientation",
              text: "Fostering faith, moral rectitude, empathy, and integrity in daily social interactions, aligning with Biblical morals without being a Bible school.",
              emphasis: "Personal responsibility, pastoral support networks, respectful student fellowship structures."
            },
            {
              title: "Future Leadership Focus",
              text: "Comprehensive leadership development equipping students with project governance capability, physical coordination, and rhetorical clarity.",
              emphasis: "Debating councils, mock governance sessions, physical sports, community service programs."
            },
            {
              title: "Character Building & Discipline",
              text: "A structured, calm, and predictable school environment emphasizing high personal presentation standards, self-management, and honor codes.",
              emphasis: "Guided mentoring, structured self-discipline, zero-tolerance guidance protocols."
            },
            {
              title: "Modern Resourceful Infrastructure",
              text: "Clean, clutter-free classrooms supported by technological systems, computing laboratories, and high-quality laboratory resources.",
              emphasis: "Optimized libraries, ICT suites, secure physical laboratories."
            },
            {
              title: "Comprehensive Career Guidance",
              text: "Personalized support helping each child determine vocational directions, O-Level options, and tertiary university pathways.",
              emphasis: "Professional assessments, university entry advice, regular professional mentorship workshops."
            }
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-none border border-brand-navy/10 hover:border-brand-gold transition-colors duration-300 flex flex-col justify-between group cursor-default"
            >
              <div className="space-y-4">
                <div className="font-mono text-xs tracking-widest font-bold text-brand-gold text-left">0{idx + 1} • VALUE</div>
                <h3 className="font-display font-bold text-base text-brand-navy uppercase tracking-wider group-hover:text-brand-navy/90 transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-brand-navy/70 text-xs leading-relaxed font-light">
                  {item.text}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-brand-navy/5 text-[11px] font-serif italic text-brand-gold/90">
                "{item.emphasis}"
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. BRAND SCHOOL BANNER (2 of exactly 3 permitted images) */}
      <section className="relative w-full overflow-hidden border-t border-b border-brand-gold/30">
        <div className="h-96 md:h-[450px] relative w-full bg-brand-navy flex items-center justify-center">
          <img 
            src={CAMPUS_BANNER_IMG} 
            alt="Spiritus Academy campus entrance in Bulawayo, Zimbabwe" 
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-35" 
          />
          {/* Transparent gold backdrop sweep overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-brand-navy/90" />
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
            <h3 className="font-display font-bold text-2xl sm:text-4xl text-brand-cream uppercase tracking-widest leading-tight">
              A LEGACY OF ACADEMIC HONOR AND DISCIPLINED ACCOMPLISHMENT
            </h3>
            <p className="font-serif italic text-base sm:text-lg text-brand-gold max-w-2xl mx-auto">
              Our campus provides an environment where spiritual depth and highly rigorous analytical skills walk hand in hand.
            </p>
            <div className="pt-2">
              <button
                id="banner-apply-btn"
                onClick={() => setIsApplyModalOpen(true)}
                className="px-6 py-3 bg-brand-gold hover:bg-brand-gold/90 text-brand-navy text-xs font-display font-bold tracking-wider uppercase rounded-sm cursor-pointer transition-all duration-300 hover:shadow-[0_4px_20px_rgba(184,148,67,0.3)]"
              >
                Inquire on Enrollments
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ACADEMICS & ZIMSEC SECTIONS with premium interactive tabs */}
      <section id="academics" className="py-20 md:py-28 bg-brand-white border-b border-brand-gold/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Head */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
            <div className="text-left space-y-2 lg:max-w-2xl">
              <span className="font-mono text-xs tracking-widest text-brand-gold uppercase block font-semibold">ZIMSEC Learning Areas</span>
              <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl uppercase text-brand-navy leading-none">
                ACADEMIC CURRICULUMS
              </h2>
              <div className="h-0.5 w-16 bg-brand-gold my-2" />
              <p className="font-sans text-brand-navy/70 text-sm">
                Focusing on full academic breadth from lower Forms to A-Level. Select a department tab below to explore subjects and details.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="text-xs font-mono text-brand-navy/50">Form 1 – Upper 6 Syllabus</span>
            </div>
          </div>

          {/* Department Interactive Tab Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Nav Tabs */}
            <div className="lg:col-span-4 flex flex-col gap-2" id="academics-tabs">
              {DEPARTMENTS.map((dept, idx) => {
                const TabIcon = dept.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDeptIndex(idx)}
                    className={`flex items-center gap-4 px-5 py-4 text-left border rounded-none transition-all cursor-pointer focus:outline-none ${
                      selectedDeptIndex === idx
                        ? "bg-brand-navy text-brand-gold border-brand-navy"
                        : "bg-[#FFFFFF] text-brand-navy border-brand-navy/10 hover:bg-brand-cream/40"
                    }`}
                  >
                    <div className={`p-2 rounded-none ${selectedDeptIndex === idx ? "bg-brand-gold text-brand-navy" : "bg-brand-navy/5 text-brand-navy"}`}>
                      <TabIcon className="w-4 h-4 shrink-0" />
                    </div>
                    <div>
                      <span className="block font-mono text-[10px] tracking-widest font-bold text-brand-gold">0{idx + 1}</span>
                      <span className="block font-display font-bold text-xs uppercase tracking-wider">{dept.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Tab Content Container */}
            <div className="lg:col-span-8 bg-[#FFFFFF] border border-brand-navy/10 p-6 md:p-8 rounded-none text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDeptIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-brand-gold rounded-none" />
                    <h3 className="font-display font-bold text-lg uppercase tracking-wider text-brand-navy">
                      {DEPARTMENTS[selectedDeptIndex].title} Overview
                    </h3>
                  </div>

                  <p className="font-sans text-brand-navy/70 text-xs sm:text-sm leading-relaxed font-light">
                    {DEPARTMENTS[selectedDeptIndex].description}
                  </p>

                  <div className="pt-4 border-t border-brand-navy/10 space-y-4">
                    <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-brand-gold mb-3">
                      Syllabus Learning Modules
                    </h4>

                    {/* Subject Subcards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {DEPARTMENTS[selectedDeptIndex].subjects.map((sub, sIdx) => (
                        <div key={sIdx} className="p-5 bg-brand-cream/20 border border-brand-navy/10 hover:border-brand-gold transition-colors duration-300 rounded-none text-left">
                          <h5 className="font-display font-bold text-xs text-brand-navy uppercase tracking-wider flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-brand-gold rounded-none" /> {sub.name}
                          </h5>
                          <p className="font-sans text-xs text-brand-navy/70 mt-1.5 leading-relaxed font-light">
                            {sub.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* 7. WHY CHOOSE US (ICON GRID) */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs tracking-widest text-brand-gold uppercase block font-semibold">Institutional Credentials</span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight text-brand-navy">
            OUR BRAND COMMITMENTS
          </h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto my-2" />
          <p className="font-sans text-brand-navy/70 text-sm">
            What defines the student experience at Spiritus Academy? A structured baseline of academic and character integrity benchmarks.
          </p>
        </div>

        {/* Feature Grid with Hover Animations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8" id="why-choose-grid">
          {WHY_CHOOSE_US.map((feat, idx) => {
            const FeaturedIcon = feat.icon;
            return (
              <div 
                key={idx} 
                className="bg-white p-8 border border-brand-navy/10 hover:border-brand-gold transition-colors duration-300 rounded-none relative group text-left flex flex-col justify-between cursor-default"
              >
                <div>
                  <div className="w-11 h-11 bg-brand-navy text-brand-gold rounded-none flex items-center justify-center mb-6 shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <FeaturedIcon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-xs text-brand-navy uppercase tracking-widest mb-2 leading-snug">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-brand-navy/70 text-xs leading-relaxed font-light mt-1">
                    {feat.subtitle}
                  </p>
                </div>
                {/* Micro accent corner bar */}
                <div className="absolute top-3 right-3 flex items-center justify-center font-serif text-xs text-brand-gold font-bold">
                  S
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. STUDENT LIFE SECTION (Minimal imagery, robust styled copy) */}
      <section id="student-life" className="py-20 md:py-28 bg-brand-navy text-brand-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-xs tracking-widest text-brand-gold uppercase block">Co-Curriculars</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight text-brand-cream">
              STUDENT LIFE & CLUBS
            </h2>
            <div className="h-0.5 w-16 bg-brand-gold mx-auto my-2" />
            <p className="font-sans text-brand-cream/70 text-sm">
              We complement technical classroom learning with diverse co-curricular, service-oriented clubs, and leadership councils.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 text-left" id="student-life-cats">
            {STUDENT_LIFE_ACTIVITIES.map((act, idx) => {
              const ActionIcon = act.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-brand-white/5 border border-brand-gold/20 hover:border-brand-gold transition-colors duration-300 p-8 rounded-none flex flex-col justify-between cursor-default"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-none bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                      <ActionIcon className="w-4 h-4 font-semibold" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-brand-cream uppercase tracking-widest">
                      {act.title}
                    </h3>
                    <p className="font-sans text-brand-cream/80 text-xs leading-relaxed font-light">
                      {act.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-brand-gold/10 text-[9px] font-mono tracking-widest uppercase text-brand-gold">
                    Independent Roster Co-Curricular
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. ADMISSIONS SECTION (Timeline style) */}
      <section id="admissions" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="font-mono text-xs tracking-widest text-brand-gold uppercase block font-semibold">Join Our Registry</span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight text-brand-navy">
            ADMISSIONS PIPELINE
          </h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto my-2" />
          <p className="font-sans text-brand-navy/70 text-sm">
            Learn the straightforward enrollment procedure designed to align candidate aspirations with school capacity.
          </p>
        </div>

        {/* Chronological Vertical/Horizontal Timeline */}
        <div className="relative mb-16" id="admission-steps-pipeline">
          {/* Central line for md-screens */}
          <div className="hidden lg:block absolute left-0 right-0 top-1/2 h-[2px] bg-brand-navy/10 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {ADMISSION_STEPS.map((s, idx) => {
              const StepIcon = s.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white p-8 border border-brand-navy/10 rounded-none text-left transition-colors duration-300 hover:border-brand-gold select-none flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-none bg-brand-navy text-brand-gold flex items-center justify-center shrink-0">
                        <StepIcon className="w-5 h-5" />
                      </div>
                      <span className="font-display font-bold text-2xl text-brand-gold/40">{s.step}</span>
                    </div>
                    <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-brand-navy">
                      {s.title}
                    </h3>
                    <p className="font-sans text-brand-navy/70 text-xs leading-relaxed font-light">
                      {s.description}
                    </p>
                  </div>
                  <div className="mt-5 text-[10px] uppercase font-mono tracking-widest text-[#B89443] font-semibold">
                    {s.duration}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline Large Action Block */}
        <div className="bg-brand-navy text-brand-cream p-8 md:p-12 rounded-none text-center space-y-6 max-w-4xl mx-auto relative border border-brand-gold/30">
          <div className="absolute top-0 left-12 w-20 h-1 bg-brand-gold" />
          <h3 className="font-display font-bold text-lg md:text-xl uppercase tracking-widest">
            Ready to Begin the Admission Process?
          </h3>
          <p className="font-sans text-brand-cream/80 text-xs leading-relaxed max-w-2xl mx-auto font-light">
            Register your Form 1-6 student into our provisional evaluation database. Get a custom placement tracking code instantly in just 3 steps.
          </p>
          <div className="pt-2">
            <button
              id="begin-admission-cta"
              onClick={() => setIsApplyModalOpen(true)}
              className="px-8 py-3.5 bg-brand-gold hover:bg-white hover:text-brand-navy text-brand-navy text-xs font-display font-bold tracking-widest uppercase rounded-none cursor-pointer transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              <GraduationCap className="w-4 h-4" /> Begin Admission Process
            </button>
          </div>
        </div>
      </section>

      {/* 10. TESTIMONIALS SECTION (Elegant Typographic Layout) */}
      <section className="py-20 md:py-28 bg-brand-cream border-t border-b border-brand-navy/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="font-mono text-xs tracking-widest text-[#B89443] uppercase block font-bold">Academic Alignment Testimonials</span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl lg:text-5xl uppercase leading-tight text-brand-navy">
              COMMUNITY VOICE TESTIMONY
            </h2>
            <div className="h-[1px] w-20 bg-brand-gold mx-auto my-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" id="testimonials-grid">
            {TESTIMONIALS.map((t, idx) => (
              <div 
                key={idx} 
                className="bg-white p-8 border border-brand-navy/10 hover:border-brand-gold transition-colors duration-300 rounded-none relative flex flex-col justify-between text-left cursor-default"
              >
                <div className="space-y-4">
                  <span className="text-[#B89443] block"><Quote className="w-8 h-8 opacity-40 shrink-0" /></span>
                  <p className="font-serif italic text-sm text-brand-navy/85 leading-7">
                    "{t.quote}"
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-brand-navy/10">
                  <h4 className="font-display font-bold text-xs text-brand-navy uppercase tracking-widest">
                    {t.author}
                  </h4>
                  <div className="flex justify-between items-center text-[10px] text-brand-navy/60 font-mono mt-1 uppercase tracking-wider">
                    <span>{t.role}</span>
                    <span className="text-[#B89443]">{t.year}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 11. CONTACT US SECTION */}
      <section id="contact" className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ContactForm />
      </section>

      {/* 12. WHATSAPP FLOATING WIDGET (Pulsating, smooth toggleable counseling chats) */}
      <WhatsAppWidget />

      {/* 13. ADMISSION ONLINE PORTAL WIZARD MODAL */}
      <AdmissionsWizard 
        isOpen={isApplyModalOpen} 
        onClose={() => setIsApplyModalOpen(false)} 
        logoSrc={BRAND_LOGO_IMG} 
      />

      {/* 14. BOOK A VISIT MODAL (Secondary interactive utility) */}
      <AnimatePresence>
        {isBookVisitOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto" id="book-visit-modal-backdrop">
            <div className="fixed inset-0 bg-brand-navy/70 backdrop-blur-sm" onClick={() => setIsBookVisitOpen(false)} />
            
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-brand-cream border border-brand-gold/30 p-6 md:p-8 rounded-sm shadow-2xl w-full max-w-md text-left overflow-hidden text-brand-navy"
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold" />
                
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-display font-medium text-lg uppercase tracking-wider text-brand-navy flex items-center gap-2">
                    <Building className="w-5 h-5 text-brand-gold" /> Book a Campus Visit
                  </h3>
                  <button onClick={() => setIsBookVisitOpen(false)} className="text-brand-navy/60 hover:text-brand-navy p-1 focus:outline-none cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <p className="text-xs text-brand-navy/70 font-sans leading-relaxed mb-4">
                  Join our registrars for a guided tour around our majestic estate block in Bulawayo, view modern learning halls, and discuss syllabus goals.
                </p>

                {bookedSuccess ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-150 text-emerald-800 text-xs font-sans rounded-sm text-center space-y-2 animate-fade-in">
                    <Check className="w-8 h-8 text-emerald-600 mx-auto" />
                    <h4 className="font-bold font-display text-sm">Visit Request Received</h4>
                    <p>A coordinator will contact you at <strong>{bookedDetails.email}</strong> to specify matching schedules shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleBookVisitSubmit} className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] font-display font-semibold uppercase tracking-wider mb-1 text-brand-navy">Your Guardian Name *</label>
                      <input 
                        type="text" 
                        required
                        value={bookedDetails.name}
                        onChange={(e) => setBookedDetails(prev=>({...prev, name: e.target.value}))}
                        placeholder="e.g. Victor Ndlovu" 
                        className="w-full px-3 py-2 bg-brand-white border border-brand-navy/15 rounded-sm font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-display font-semibold uppercase tracking-wider mb-1 text-brand-navy">Guardian Contact Email *</label>
                      <input 
                        type="email" 
                        required
                        value={bookedDetails.email}
                        onChange={(e) => setBookedDetails(prev=>({...prev, email: e.target.value}))}
                        placeholder="e.g. victor@domain.com" 
                        className="w-full px-3 py-2 bg-brand-white border border-brand-navy/15 rounded-sm font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-display font-semibold uppercase tracking-wider mb-1 text-brand-navy">Target Appointment Date *</label>
                      <input 
                        type="date"
                        required
                        value={bookedDetails.date}
                        onChange={(e) => setBookedDetails(prev=>({...prev, date: e.target.value}))}
                        className="w-full px-3 py-2 bg-brand-white border border-brand-navy/15 rounded-sm font-sans text-xs text-brand-navy focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-2.5 bg-brand-navy hover:bg-brand-navy/95 text-brand-gold text-xs font-display font-bold tracking-widest uppercase rounded-sm cursor-pointer transition-colors"
                      >
                        Confirm Visit Schedule
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 15. BRAND FOOTER */}
      <footer className="bg-brand-navy text-brand-cream pt-16 pb-8 border-t border-brand-gold/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-brand-cream/10 text-left">
            
            {/* Logo and brief intro */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src={BRAND_LOGO_IMG} 
                  alt="Spiritus Academy Logo Head" 
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 object-cover rounded-full border border-brand-gold/40 bg-brand-navy p-0.5" 
                />
                <div>
                  <span className="block font-display font-bold text-lg tracking-wider leading-none text-brand-cream">
                    SPIRITUS ACADEMY
                  </span>
                  <span className="block font-sans font-medium text-xs tracking-widest text-brand-gold uppercase">
                    Bulawayo, Zimbabwe
                  </span>
                </div>
              </div>
              <p className="font-sans text-xs text-brand-cream/70 leading-relaxed max-w-sm">
                A leading private Zimbabwean secondary institution bringing academic excellence and Christian principles together to form highly disciplined, future-ready leaders.
              </p>
              
              {/* Social links */}
              <div className="flex gap-3 pt-2">
                {[Facebook, Twitter, Instagram, Linkedin].map((SocialIco, idx) => (
                  <a 
                    key={idx} 
                    href="#" 
                    onClick={(e) => e.preventDefault()}
                    className="w-8 h-8 rounded-full border border-brand-cream/10 hover:border-brand-gold text-brand-cream hover:text-brand-gold transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <SocialIco className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="md:col-span-2.5 space-y-4">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold">
                Quick Links
              </h4>
              <ul className="space-y-2 text-xs font-sans text-brand-cream/80 font-medium">
                <li><a href="#home" className="hover:text-brand-gold transition-colors block">Home Portal</a></li>
                <li><a href="#about" className="hover:text-brand-gold transition-colors block">About SPICA</a></li>
                <li><a href="#academics" className="hover:text-brand-gold transition-colors block">ZIMSEC Curriculum</a></li>
                <li><a href="#student-life" className="hover:text-brand-gold transition-colors block">Student Community</a></li>
              </ul>
            </div>

            {/* Admissions */}
            <div className="md:col-span-2.5 space-y-4">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold">
                Admissions
              </h4>
              <ul className="space-y-2 text-xs font-sans text-brand-cream/80 font-medium">
                <li>
                  <button onClick={() => setIsApplyModalOpen(true)} className="hover:text-brand-gold transition-colors block cursor-pointer focus:outline-none">
                    Online Application
                  </button>
                </li>
                <li><a href="#admissions" className="hover:text-brand-gold transition-colors block">Placement Pipeline</a></li>
                <li>
                  <button onClick={() => setIsBookVisitOpen(true)} className="hover:text-brand-gold transition-colors block cursor-pointer focus:outline-none">
                    Book Campus Tour
                  </button>
                </li>
                <li><a href="#contact" className="hover:text-brand-gold transition-colors block">Contact Registrar</a></li>
              </ul>
            </div>

            {/* Key info */}
            <div className="md:col-span-2.5 space-y-4">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-brand-gold">
                Registry Details
              </h4>
              <p className="font-sans text-xs text-brand-cream/70 leading-relaxed">
                Bulawayo Suburbs Block,<br />
                Matabeleland, Zimbabwe<br />
                <span className="block mt-2 font-mono text-[10px] text-brand-gold">info@spicaacademy.co.zw</span>
              </p>
            </div>

          </div>

          {/* Copyrights row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-brand-cream/40" id="footer-copyright-block">
            <p>© {new Date().getFullYear()} Spiritus Academy (SPICA). All ZIMSEC academic parameters reserved.</p>
            <p className="tracking-wider uppercase">Rooted in Faith • Growing in Grace</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
