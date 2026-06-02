import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Award, 
  Calendar, 
  BookOpen, 
  GraduationCap, 
  CheckCircle, 
  Printer, 
  Bookmark, 
  AlertCircle,
  FileCheck2,
  Mail,
  UserCheck
} from "lucide-react";

interface AdmissionsWizardProps {
  isOpen: boolean;
  onClose: () => void;
  logoSrc: string;
}

export default function AdmissionsWizard({ isOpen, onClose, logoSrc }: AdmissionsWizardProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "Male",
    dob: "2012-06-01",
    targetForm: "Form 1",
    currentSchool: "",
    aggregateGrade: "", // e.g. Grade 7 Units 
    primarySubjectInterest: "Sciences",
    christanAligment: true,
    
    parentTitle: "Mr.",
    parentFirstName: "",
    parentLastName: "",
    parentEmail: "",
    parentPhone: "",
    parentAddress: "Bulawayo, Zimbabwe",
    termsAccepted: false
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionComplete, setSubmissionComplete] = useState(false);
  const [trackingId, setTrackingId] = useState("");

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors(prev => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateStep = (currentStep: number) => {
    const errors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.firstName.trim()) errors.firstName = "First name is required";
      if (!formData.lastName.trim()) errors.lastName = "Last name is required";
      if (!formData.dob) errors.dob = "Date of birth is required";
      if (!formData.currentSchool.trim()) errors.currentSchool = "Current school is required";
    } else if (currentStep === 2) {
      if (formData.targetForm === "Form 5" || formData.targetForm === "Form 6") {
        if (!formData.aggregateGrade.trim()) errors.aggregateGrade = "ZIMSEC O-Level results must be specified";
      } else {
        if (!formData.aggregateGrade.trim()) errors.aggregateGrade = "Primary grade or ZIMSEC units are required";
      }
    } else if (currentStep === 3) {
      if (!formData.parentFirstName.trim()) errors.parentFirstName = "Parent's physical first name is required";
      if (!formData.parentLastName.trim()) errors.parentLastName = "Parent's physical last name is required";
      if (!formData.parentEmail.trim()) {
        errors.parentEmail = "Contact email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.parentEmail)) {
        errors.parentEmail = "Please enter a valid email address";
      }
      if (!formData.parentPhone.trim()) errors.parentPhone = "Contact phone digits are required";
      if (!formData.termsAccepted) errors.termsAccepted = "You must agree to the academic honor policy code";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    // Simulate premium verification & placement generation
    setTimeout(() => {
      const generatedId = `SPICA-${Math.floor(100000 + Math.random() * 900000)}`;
      setTrackingId(generatedId);
      setIsSubmitting(false);
      setSubmissionComplete(true);
    }, 1500);
  };

  const calculateEstimateAssessment = () => {
    // Generate a beautiful simulated eligibility check based on entries
    if (formData.targetForm.includes("Form 5") || formData.targetForm.includes("Form 6")) {
      return "Candidates are prioritized based on O-Level Subject Grades of A/B in chosen commercial or science options.";
    }
    return "Eligible for standard Grade 7 Entry Diagnostic Evaluations. Scheduled intakes held quarterly.";
  };

  const triggerPrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" id="admissions-wizard-overlay">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-brand-navy/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <motion.div
          id="admissions-wizard-container"
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 15 }}
          className="relative transform overflow-hidden rounded-none bg-brand-cream border border-brand-gold/30 text-left shadow-2xl transition-all w-full max-w-3xl"
        >
          {/* Header */}
          <div className="bg-brand-navy px-6 py-5 border-b border-brand-gold/20 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img 
                src={logoSrc} 
                alt="SPICA Logo" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain rounded-none border border-brand-gold/40 bg-brand-navy p-0.5" 
              />
              <div>
                <h2 className="font-display text-base font-bold uppercase tracking-wider text-brand-cream">
                  Admissions Portal
                </h2>
                <p className="text-[10px] text-brand-gold font-mono uppercase tracking-widest font-bold">
                  Spiritus Academy Online Enrollment Registrar
                </p>
              </div>
            </div>
            {!submissionComplete && (
              <button
                onClick={onClose}
                className="text-brand-cream/80 hover:text-brand-gold transition-colors p-1.5 hover:bg-white/5 rounded-none cursor-pointer focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Form Content */}
          <div className="px-6 py-6 md:px-8 md:py-8 max-h-[80vh] overflow-y-auto">
            {!submissionComplete ? (
              <form onSubmit={handleSubmit}>
                {/* Progress Indicators */}
                <div className="mb-8" id="wizard-progress-bar">
                  <div className="flex items-center justify-between">
                    {[
                      { step: 1, title: "Candidate Profile" },
                      { step: 2, title: "Academics" },
                      { step: 3, title: "Guardian Details" }
                    ].map((s) => (
                      <div key={s.step} className="flex items-center flex-1 last:flex-none">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-none flex items-center justify-center font-display text-xs font-bold border transition-colors ${
                            step === s.step
                              ? "bg-brand-navy text-brand-gold border-brand-navy"
                              : step > s.step
                              ? "bg-brand-gold text-brand-navy border-brand-gold"
                              : "bg-white text-brand-navy/40 border-brand-navy/10"
                          }`}>
                            0{s.step}
                          </div>
                          <span className={`hidden sm:block text-[10px] font-mono tracking-wider uppercase font-bold leading-none ${
                            step === s.step ? "text-brand-navy" : "text-brand-navy/40"
                          }`}>
                            {s.title}
                          </span>
                        </div>
                        {s.step < 3 && (
                          <div className={`h-[1px] flex-1 mx-4 transition-colors ${
                            step > s.step ? "bg-brand-gold" : "bg-brand-navy/10"
                          }`} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {/* STEP 1: Student Profile */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-5 text-left"
                    >
                      <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-brand-navy border-b border-brand-navy/10 pb-2">
                        Student Personal Profile
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">First Name <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                            placeholder="e.g. Tendai"
                            className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          />
                          {formErrors.firstName && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.firstName}</p>}
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Last Name / Surname <span className="text-red-500">*</span></label>
                          <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                            placeholder="e.g. Khumalo"
                            className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          />
                          {formErrors.lastName && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.lastName}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Gender <span className="text-red-500">*</span></label>
                          <select
                            value={formData.gender}
                            onChange={(e) => handleInputChange("gender", e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Date of Birth <span className="text-red-500">*</span></label>
                          <input
                            type="date"
                            value={formData.dob}
                            onChange={(e) => handleInputChange("dob", e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          />
                          {formErrors.dob && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.dob}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Current/Previous School <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={formData.currentSchool}
                          onChange={(e) => handleInputChange("currentSchool", e.target.value)}
                          placeholder="e.g. Centenary Primary School"
                          className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                        />
                        {formErrors.currentSchool && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.currentSchool}</p>}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Academics */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-5 text-left"
                    >
                      <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-brand-navy border-b border-brand-navy/10 pb-2">
                        Academic Placement Setup
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Target Grade Level <span className="text-red-500">*</span></label>
                          <select
                            value={formData.targetForm}
                            onChange={(e) => handleInputChange("targetForm", e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          >
                            <option value="Form 1">Form 1 (Entry level)</option>
                            <option value="Form 2">Form 2</option>
                            <option value="Form 3">Form 3</option>
                            <option value="Form 4">Form 4</option>
                            <option value="Form 5">Form 5 (Lower Six)</option>
                            <option value="Form 6">Form 6 (Upper Six)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Primary Subject Stream Interest</label>
                          <select
                            value={formData.primarySubjectInterest}
                            onChange={(e) => handleInputChange("primarySubjectInterest", e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          >
                            <option value="Sciences">Sciences (Maths, Physics, Biology, Chemistry)</option>
                            <option value="Commercials">Commercials (Accounts, Economics, Business)</option>
                            <option value="Arts & Humanities">Arts (History, Literature, Heritage)</option>
                            <option value="ICT & Computer Science">ICT & Technology Engineering</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">
                          {formData.targetForm === "Form 5" || formData.targetForm === "Form 6" 
                            ? "ZIMSEC O-Level Results (Subjects/Grades) *" 
                            : "Grade 7 Exam Units / Grade Average Summary *"}
                        </label>
                        <textarea
                          rows={3}
                          value={formData.aggregateGrade}
                          onChange={(e) => handleInputChange("aggregateGrade", e.target.value)}
                          placeholder={formData.targetForm === "Form 5" || formData.targetForm === "Form 6"
                            ? "e.g. Mathematics: A, English: A, Science: B, Accounting: A..."
                            : "e.g. Aggregate 6 Units or 1st Class pass average in final exams..."}
                          className="w-full px-3.5 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                        />
                        {formErrors.aggregateGrade && (
                          <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {formErrors.aggregateGrade}
                          </p>
                        )}
                      </div>

                      <div className="p-5 bg-[#F7F3EC] border border-brand-navy/10 rounded-none">
                        <h4 className="font-display font-medium text-xs uppercase tracking-wide text-brand-navy mb-1.5 flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4 text-[#B89443] shrink-0" /> ZIMSEC Placement Insight
                        </h4>
                        <p className="text-xs text-brand-navy/80 font-sans leading-relaxed font-light">
                          {calculateEstimateAssessment()}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Parent & Legal Guardian Details */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-4 text-left"
                    >
                      <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-brand-navy border-b border-brand-navy/10 pb-2">
                        Parent & Legal Guardian Detail
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1">Salutation</label>
                          <select
                            value={formData.parentTitle}
                            onChange={(e) => handleInputChange("parentTitle", e.target.value)}
                            className="w-full px-3 py-2 bg-white border border-brand-navy/15 rounded-none font-sans text-xs text-brand-navy"
                          >
                            <option value="Mr.">Mr.</option>
                            <option value="Mrs.">Mrs.</option>
                            <option value="Dr.">Dr.</option>
                            <option value="Prof.">Prof.</option>
                            <option value="Ms.">Ms.</option>
                          </select>
                        </div>
                        
                        <div className="md:col-span-2">
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1">Guardian Names <span className="text-red-500">*</span></label>
                          <div className="flex gap-2">
                            <div className="flex-1">
                              <input
                                type="text"
                                value={formData.parentFirstName}
                                onChange={(e) => handleInputChange("parentFirstName", e.target.value)}
                                placeholder="First Name"
                                className="w-full px-3 py-2 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                              />
                            </div>
                            <div className="flex-1">
                              <input
                                type="text"
                                value={formData.parentLastName}
                                onChange={(e) => handleInputChange("parentLastName", e.target.value)}
                                placeholder="Surname"
                                className="w-full px-3 py-2 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                              />
                            </div>
                          </div>
                          {(formErrors.parentFirstName || formErrors.parentLastName) && (
                            <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> Guardian names are required
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Contact Email Address <span className="text-red-500">*</span></label>
                          <input
                            type="email"
                            value={formData.parentEmail}
                            onChange={(e) => handleInputChange("parentEmail", e.target.value)}
                            placeholder="parent@domain.co.zw"
                            className="w-full px-3 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          />
                          {formErrors.parentEmail && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.parentEmail}</p>}
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Active WhatsApp / Phone <span className="text-red-500">*</span></label>
                          <input
                            type="tel"
                            value={formData.parentPhone}
                            onChange={(e) => handleInputChange("parentPhone", e.target.value)}
                            placeholder="+263 775 939 333"
                            className="w-full px-3 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                          />
                          {formErrors.parentPhone && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {formErrors.parentPhone}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#B89443] mb-1.5">Physical Home Address</label>
                        <input
                          type="text"
                          value={formData.parentAddress}
                          onChange={(e) => handleInputChange("parentAddress", e.target.value)}
                          placeholder="e.g. Suburbs, Bulawayo, Zimbabwe"
                          className="w-full px-3 py-2.5 bg-white border border-brand-navy/15 rounded-none font-sans text-xs focus:outline-none focus:border-brand-gold text-brand-navy"
                        />
                      </div>

                      <div className="space-y-2 pt-2 border-t border-brand-navy/10">
                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.christanAligment}
                            onChange={(e) => handleInputChange("christanAligment", e.target.checked)}
                            className="mt-1 h-4 w-4 rounded-none border-brand-navy/20 accent-[#B89443]"
                          />
                          <span className="text-xs text-brand-navy/80 font-sans leading-normal font-light">
                            I align and partner with the <strong>Christian values, character development guidelines, and discipline models</strong> of Spiritus Academy.
                          </span>
                        </label>

                        <label className="flex items-start gap-2.5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.termsAccepted}
                            onChange={(e) => handleInputChange("termsAccepted", e.target.checked)}
                            className="mt-1 h-4 w-4 rounded-none border-brand-navy/20 accent-[#B89443]"
                          />
                          <span className="text-xs text-brand-navy/80 font-sans leading-normal font-light">
                            I verify that all candidate profile information and aggregate academic records submitted are correct. <span className="text-red-500">*</span>
                          </span>
                        </label>
                        {formErrors.termsAccepted && <p className="text-red-600 font-sans text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Certification is required</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer Controls */}
                <div className="mt-8 pt-5 border-t border-brand-navy/10 flex justify-between items-center bg-brand-cream" id="wizard-controls">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`flex items-center gap-1 px-4 py-2 text-xs font-display font-semibold uppercase text-brand-navy rounded-none cursor-pointer transition-colors ${
                      step === 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-brand-navy/5"
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex items-center gap-1 px-6 py-2.5 bg-brand-navy hover:bg-[#B89443] hover:text-white text-brand-gold text-xs uppercase tracking-widest font-display font-bold rounded-none cursor-pointer transition-all"
                    >
                      Continue <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex items-center gap-2 px-6 py-2.5 bg-brand-gold hover:bg-white hover:text-brand-navy text-brand-navy text-xs uppercase tracking-widest font-display font-bold rounded-none cursor-pointer transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-brand-navy border-t-transparent rounded-none animate-spin" />
                          Processing Application...
                        </>
                      ) : (
                        <>Submit Admission Request</>
                      )}
                    </button>
                  )}
                </div>
              </form>
            ) : (
              /* SUCCESS PROVISIONAL ADMISSION LETTER template */
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
                id="printable-acceptance-letter"
              >
                {/* Official Letterhead */}
                <div className="p-6 md:p-8 bg-white border border-brand-navy/10 rounded-none relative text-brand-navy bg-[radial-gradient(#F7F3EC_1px,transparent_1px)] bg-[size:16px_16px]">
                  {/* Decorative corner elements */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-brand-gold" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-gold" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-brand-gold" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-brand-gold" />

                  <div className="text-center pb-5 border-b border-brand-navy/10 mb-5">
                    <img 
                      src={logoSrc} 
                      alt="SPICA Academy Seal" 
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 object-contain rounded-none border border-brand-gold/30 mx-auto bg-brand-navy p-1 mb-2.5" 
                    />
                    <h1 className="font-display font-bold text-lg tracking-widest text-brand-navy">
                      SPIRITUS ACADEMY
                    </h1>
                    <p className="font-serif italic text-xs text-brand-gold tracking-widest uppercase mt-0.5 font-bold">
                      Rooted in Faith. Growing in Grace.
                    </p>
                    <p className="font-mono text-[9px] text-brand-navy/50 tracking-widest uppercase mt-1">
                      Registrar Office • Bulawayo, Zimbabwe
                    </p>
                  </div>

                  <div className="flex justify-between items-start text-xs font-mono mb-6 text-brand-navy/70">
                    <div>
                      <p><strong>Tracking Registry:</strong> {trackingId}</p>
                      <p><strong>Initial Class:</strong> {formData.targetForm} Placement</p>
                    </div>
                    <div className="text-right">
                      <p><strong>Registry Date:</strong> {new Date().toLocaleDateString(undefined, {year: 'numeric', month: 'long', day: 'numeric'})}</p>
                      <p><strong>Academic Cycle:</strong> Form 1-6 ZIMSEC</p>
                    </div>
                  </div>

                  {/* Letter Body */}
                  <div className="space-y-4 font-serif text-sm leading-relaxed text-left text-brand-navy/90 max-w-2xl mx-auto">
                    <p className="font-sans font-bold text-xs uppercase tracking-wide text-brand-navy">
                      TO THE ACCREDITED GUARDIANS OF {formData.firstName.toUpperCase()} {formData.lastName.toUpperCase()},
                    </p>
                    <p>
                      Greetings in grace. We hereby acknowledge receipt of your digital application for placement at <strong>Spiritus Academy (SPICA)</strong>. 
                      Our academic board and registrar advisory committee are delighted by your alignment with our classical values and educational focus.
                    </p>
                    <p>
                      Based on the candidate's reported previous academic achievements at <em>{formData.currentSchool}</em>, {formData.firstName} has been provisionally registered on our candidate roster list. 
                      You are scheduled for the <strong>Diagnostic Aptitude Assessment</strong>.
                    </p>
                    <p className="italic bg-brand-cream/40 p-3.5 border-l-2 border-brand-gold font-sans text-xs">
                      <strong>Next Action Steps:</strong> A representative from our registrar office in Bulawayo will contact you at <strong>{formData.parentEmail}</strong> or via WhatsApp at <strong>{formData.parentPhone}</strong> within 48 business hours to specify the evaluation schedule and uniform checklist.
                    </p>
                    <p>
                      We look forward to partnering in forming your child with integrity, academic leadership, and foundational grace.
                    </p>
                  </div>

                  {/* Signatures */}
                  <div className="mt-8 pt-6 border-t border-brand-gold/10 flex justify-between items-end text-xs">
                    <div>
                      <p className="font-serif italic text-brand-navy">Sister Mary Ncube</p>
                      <div className="h-0.5 w-24 bg-brand-gold/40 my-1" />
                      <p className="font-sans font-semibold text-[10px] tracking-wider uppercase text-brand-navy/60">Registrar Director</p>
                    </div>
                    <div className="text-right">
                      <p className="font-serif italic text-brand-navy">Dr. Arthur Sibanda</p>
                      <div className="h-0.5 w-24 bg-brand-gold/40 my-1" />
                      <p className="font-sans font-semibold text-[10px] tracking-wider uppercase text-brand-navy/60">Principal Administrator</p>
                    </div>
                  </div>
                </div>

                {/* Print and Control buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <button
                    onClick={triggerPrint}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-gold hover:bg-brand-navy hover:text-white text-brand-navy text-xs font-display font-bold tracking-widest uppercase rounded-none cursor-pointer transition-colors shadow-sm"
                  >
                    <Printer className="w-4 h-4" /> Print provisional receipt
                  </button>

                  <button
                    onClick={() => {
                      setSubmissionComplete(false);
                      setStep(1);
                      setFormData(prev => ({
                        ...prev,
                        firstName: "",
                        lastName: "",
                        currentSchool: "",
                        aggregateGrade: "",
                        parentFirstName: "",
                        parentLastName: "",
                        parentEmail: "",
                        parentPhone: "",
                        termsAccepted: false
                      }));
                      onClose();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-navy hover:bg-[#B89443] hover:text-white text-brand-cream text-xs font-display font-medium tracking-widest uppercase rounded-none cursor-pointer transition-colors border border-brand-gold/15"
                  >
                    Done Office Register
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
