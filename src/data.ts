import { 
  BookOpen, 
  Atom, 
  Palette, 
  Languages, 
  Cpu, 
  Award, 
  Compass, 
  Users, 
  BookMarked, 
  ShieldCheck, 
  Dribbble, 
  Trophy, 
  Sparkles,
  Search,
  CheckCircle2,
  CalendarDays,
  FileText,
  UserCheck
} from "lucide-react";

export interface Subject {
  name: string;
  description: string;
}

export interface AcademicDepartment {
  title: string;
  description: string;
  icon: any; // Lucide icon
  subjects: Subject[];
}

export interface Feature {
  title: string;
  subtitle: string;
  icon: any;
}

export interface AdmissionStep {
  step: string;
  title: string;
  description: string;
  duration: string;
  icon: any;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  year: string;
}

export interface StudentLifeActivity {
  title: string;
  description: string;
  icon: any;
}

export const STATS = [
  { value: "100%", label: "ZIMSEC Curriculum", sub: "Form 1 to Upper Six" },
  { value: "Form 1–6", label: "Comprehensive Education", sub: "Complete academic cycle" },
  { value: "100%", label: "Qualified Educators", sub: "Dedicated specialist teachers" },
  { value: "Top Tier", label: "Academic Excellence", sub: "Consistently high pass rates" },
];

export const DEPARTMENTS: AcademicDepartment[] = [
  {
    title: "Commercial Subjects",
    description: "Developing entrepreneurial minds, analytical finance comprehension, and executive leadership capability for global commerce.",
    icon: BookMarked,
    subjects: [
      { name: "Accounting", description: "Systematic financial tracking, reporting, and ledger audits matching contemporary ZIMSEC requirements." },
      { name: "Business Studies", description: "Organizational mechanics, market structures, operational planning, and standard enterprise systems." },
      { name: "Economics", description: "Macro and micro-economic concepts, trade analysis, fiscal policies, and economic frameworks." },
      { name: "Commerce", description: "Foundational aspects of trade, retail, banking, logistics, insurance, and the flow of financial services." }
    ]
  },
  {
    title: "Sciences",
    description: "Nurturing meticulous scientific inquiry, logical proofing, mathematical logic, and deep experimentation.",
    icon: Atom,
    subjects: [
      { name: "Mathematics", description: "Advanced algebraic functions, statistics, calculus, and mathematical proof structures for technical solutions." },
      { name: "Physics", description: "Forces, thermodynamics, electrical circuits, waves, quantum theories, and physical research applications." },
      { name: "Chemistry", description: "Inorganic, organic, physical chemical reactions, laboratory techniques, and chemical engineering principles." },
      { name: "Biology", description: "Intricate study of cellular life, ecology, genetics, physiological systems, and biochemical pathways." }
    ]
  },
  {
    title: "Arts & Humanities",
    description: "Cultivating critical literature analysis, civic responsibility, cultural legacy understanding, and geographic literacy.",
    icon: Palette,
    subjects: [
      { name: "History", description: "In-depth review of Zimbabwean historical timelines, African liberation heritages, and major international milestones." },
      { name: "Geography", description: "Physical landscapes, cartography, meteorological observations, human geography, and environmental stewardship." },
      { name: "Heritage Studies", description: "Fostering patriotism, moral rectitude, national identity, cultural legacy safeguarding, and ethical values." },
      { name: "Literature", description: "Creative analysis of African, post-colonial, and international prose, drama, and classical poetry styles." }
    ]
  },
  {
    title: "Languages",
    description: "Mastering bilingual articulation, high-register writing, linguistic structure, and deep intercultural appreciation.",
    icon: Languages,
    subjects: [
      { name: "English Language & Literature", description: "Refining core rhetoric, descriptive prose synthesis, complex argument writing, and grammatical mastery." },
      { name: "Shona / isiNdebele", description: "Advanced local mother-tongue phonology, traditional folklore, literary criticisms, and cultural communication." }
    ]
  },
  {
    title: "ICT & Technology",
    description: "Empowering the digital generation with systematic computational thinking, coding skills, and technological safety guidelines.",
    icon: Cpu,
    subjects: [
      { name: "Computer Science", description: "In-depth algorithms, software development methods, database queries, and logical problem-solving systems." },
      { name: "Information & Communication Technology", description: "Practical application of spreadsheets, database management, digital networks, and office administration software." }
    ]
  }
];

export const WHY_CHOOSE_US: Feature[] = [
  {
    title: "Small Class Sizes",
    subtitle: "High individual attention ensuring that no student is left behind in their academic journey.",
    icon: Users
  },
  {
    title: "Qualified Teachers",
    subtitle: "Experienced, certified educators passionate about mentoring and instructing secondary minds.",
    icon: Award
  },
  {
    title: "Modern Learning Environment",
    subtitle: "Clean, distraction-free classrooms configured with interactive tools and supportive structures.",
    icon: Cpu
  },
  {
    title: "Academic Excellence",
    subtitle: "Focused preparation for ZIMSEC examinations yielding outstanding historic pass rate results.",
    icon: Trophy
  },
  {
    title: "Leadership Training",
    subtitle: "Equipping young people with project coordination, civic ethics, public speaking, and stewardship.",
    icon: Compass
  },
  {
    title: "Christian Values",
    subtitle: "Fostering faith, moral rectitude, empathy, and integrity in daily social interactions.",
    icon: ShieldCheck
  },
  {
    title: "Sports & Clubs",
    subtitle: "Expanding physical fitness, tactical alignment, and unique peer bonding outside classroom hours.",
    icon: Dribbble
  },
  {
    title: "Career Guidance",
    subtitle: "Professional assessments, university applications mentorship, and vocational options advisory.",
    icon: Sparkles
  }
];

export const STUDENT_LIFE_ACTIVITIES: StudentLifeActivity[] = [
  {
    title: "Competitive Sports",
    description: "Excellence in athletics, football, netball, rugby, basketball, and tennis programs with structured league tournaments.",
    icon: Dribbble
  },
  {
    title: "Debate & Public Speaking",
    description: "A highly acclaimed debate society shaping critical thinkers, persuasive speakers, and parliamentary rules understanding.",
    icon: Compass
  },
  {
    title: "Leadership Programs",
    description: "Developing executive character through Prefect boards, Class Captaincies, club presidencies, and annual outdoor adventure camps.",
    icon: Users
  },
  {
    title: "Community Service",
    description: "Hands-on projects aiding local Bulawayo charities, teaching environmental responsibility, and fostering active empathy.",
    icon: ShieldCheck
  },
  {
    title: "Clubs & Societies",
    description: "Engaging clubs like Chess, Junior Achievement, Scripture Union, Drama and Arts, and Science/Tech innovators circles.",
    icon: Sparkles
  }
];

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: "01",
    title: "Application Submission",
    description: "Parents fill out our streamlined Application for Admission form either digitally online or directly at our Bulawayo campus.",
    duration: "Step 1",
    icon: FileText
  },
  {
    step: "02",
    title: "Comprehensive Assessment",
    description: "Prospective Form 1-6 scholars complete general academic aptitude and diagnostic evaluations tailored to their placement level.",
    duration: "Step 2",
    icon: Search
  },
  {
    step: "03",
    title: "Interactive Interview",
    description: "A brief conversation with our senior administrative or academic board to align on objectives, expectations, and values.",
    duration: "Step 3",
    icon: CalendarDays
  },
  {
    step: "04",
    title: "Formal Enrollment",
    description: "Upon placement offer, complete registration paperwork, pay school fees deposit, arrange school uniforms, and welcome your student.",
    duration: "Step 4",
    icon: UserCheck
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Enrolling our son at Spiritus Academy has been the finest decision we made. The dual emphasis on academic depth and strong Christian character has given him authentic focus and self-discipline.",
    author: "Mrs. Tatenda Moyo",
    role: "Parent of Form 4 Student",
    year: "Bulawayo"
  },
  {
    quote: "Being part of Spiritus Academy taught me how to lead. The teachers don't just dump facts for ZIMSEC exams; they teach you how to analyze problems and speak with real confidence.",
    author: "Emmanuel Sibanda",
    role: "Head Boy & Academic Prefect",
    year: "Class of 2025"
  },
  {
    quote: "As an alumnus, I can vouch for the rigor of the Sciences and Commercial subject departments. They prepared me seamlessly for my electrical engineering program at university.",
    author: "Dr. Rufaro Chigwedere",
    role: "Alumnus & Chemical Engineer",
    year: "Class of 2022"
  }
];
