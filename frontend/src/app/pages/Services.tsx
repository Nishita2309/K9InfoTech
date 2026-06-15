import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, ServerCog, Database, Lock, Brain,
  BarChart3, Code2, FlaskConical, Eye, ChevronRight,
  ArrowRight, CheckCircle, Clock, Users, Award,
  Headphones, Globe, TrendingUp, Zap,
  GraduationCap, Monitor, Cloud, Bot, UserCheck, LineChart,
  Calendar, BookOpen, Trophy, Briefcase,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LottieCarousel } from '../components/ui/LottieCarousel';
import itTrainingVisual from '../../assets/it-training-visual.png';

/* ─── Course data ─────────────────────────────────────────────────────────── */
const courses = [
  {
    icon: Shield,
    title: 'Cyber Security VAPT',
    badge: 'Zero Coding',
    description: 'Learn vulnerability assessment and penetration testing without any coding prerequisite.',
    features: ['Network scanning & enumeration', 'VAPT tools & frameworks', 'Web app security testing', 'Industry certification prep'],
    gradient: 'from-rose-500 to-orange-400',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-500',
    borderHover: 'hover:border-rose-200',
    shadow: 'hover:shadow-rose-100',
  },
  {
    icon: Database,
    title: 'Azure Data Engineering',
    badge: 'Cloud',
    description: 'Design and orchestrate enterprise-grade data pipelines on Microsoft Azure.',
    features: ['Azure Data Factory (ADF)', 'Synapse Analytics', 'Databricks & Spark', 'Data Lake architecture'],
    gradient: 'from-violet-500 to-purple-400',
    iconBg: 'bg-[#E8F1FF]',
    iconColor: 'text-[#0057D9]',
    borderHover: 'hover:border-[#B3D5FF]',
    shadow: 'hover:shadow-violet-100',
  },
  {
    icon: Lock,
    title: 'AI Security',
    badge: 'Emerging',
    description: 'Secure AI systems and understand adversarial threats in machine learning pipelines.',
    features: ['Adversarial ML attacks', 'Model security hardening', 'AI governance & compliance', 'Red-teaming AI systems'],
    gradient: 'from-amber-500 to-orange-400',
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    borderHover: 'hover:border-amber-200',
    shadow: 'hover:shadow-amber-100',
  },
  {
    icon: ServerCog,
    title: 'DevOps (Multi Cloud)',
    badge: 'Trending',
    description: 'Master CI/CD pipelines, containers, and IaC across AWS, Azure, and GCP simultaneously.',
    features: ['Docker & Kubernetes', 'Terraform & Ansible', 'Multi-cloud strategy', 'GitHub Actions & Jenkins'],
    gradient: 'from-emerald-500 to-teal-400',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    borderHover: 'hover:border-emerald-200',
    shadow: 'hover:shadow-emerald-100',
  },
  {
    icon: Eye,
    title: 'Information Security',
    badge: 'GRC',
    description: 'End-to-end information security management covering risk, governance and compliance.',
    features: ['ISO 27001 & NIST', 'Risk management frameworks', 'Security policy design', 'Audit & compliance'],
    gradient: 'from-[#0057D9] to-[#5A9FFD]',
    iconBg: 'bg-[#E8F1FF]',
    iconColor: 'text-[#0057D9]',
    borderHover: 'hover:border-[#B3D5FF]',
    shadow: 'hover:shadow-[#E8F1FF]',
  },
  {
    icon: Brain,
    title: 'AI / ML with Python',
    badge: 'AI/ML',
    description: 'Build production-ready machine learning models and deep learning systems with Python.',
    features: ['Python for data science', 'Supervised & unsupervised ML', 'Neural networks & CNNs', 'MLOps & deployment'],
    gradient: 'from-[#0057D9] to-[#F5A623]',
    iconBg: 'bg-[#E8F1FF]',
    iconColor: 'text-[#0057D9]',
    borderHover: 'hover:border-[#B3D5FF]',
    shadow: 'hover:shadow-[#E8F1FF]',
  },
  {
    icon: Code2,
    title: 'Java / Testing',
    badge: 'Full Stack',
    description: 'Master Java from core concepts to enterprise-level applications and automated testing.',
    features: ['Core Java & OOP', 'Spring Boot REST APIs', 'Selenium & TestNG', 'API & performance testing'],
    gradient: 'from-orange-500 to-amber-400',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-500',
    borderHover: 'hover:border-orange-200',
    shadow: 'hover:shadow-orange-100',
  },
  {
    icon: BarChart3,
    title: 'SOC (Security Ops)',
    badge: 'Blue Team',
    description: 'Operate a Security Operations Centre — detect, analyse and respond to cyber incidents.',
    features: ['SIEM tools & log analysis', 'Threat intelligence', 'Incident response playbooks', 'SOC analyst certification'],
    gradient: 'from-[#0057D9] to-[#F5A623]',
    iconBg: 'bg-[#E8F1FF]',
    iconColor: 'text-[#0057D9]',
    borderHover: 'hover:border-[#B3D5FF]',
    shadow: 'hover:shadow-[#E8F1FF]',
  },
  {
    icon: FlaskConical,
    title: 'SAP Security + GRC',
    badge: 'Enterprise',
    description: 'Master SAP access control, authorisation concepts and GRC risk frameworks.',
    features: ['SAP role design', 'GRC Access Control', 'Risk & compliance frameworks', 'Audit & SoD analysis'],
    gradient: 'from-[#F5A623] to-[#0057D9]',
    iconBg: 'bg-[#E8F1FF]',
    iconColor: 'text-[#0057D9]',
    borderHover: 'hover:border-[#B3D5FF]',
    shadow: 'hover:shadow-[#E8F1FF]',
  },
];

/* ─── Services page ───────────────────────────────────────────────────────── */
export function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">

      {/* ══════════════════════════════════════════════════════════════════
          HERO — Full-width with carousel centred + supporting copy
      ══════════════════════════════════════════════════════════════════ */}
      <section className="relative pt-28 pb-24 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#E8F1FF]/30 to-white">

        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #0057D9 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
          }}
        />
        {/* Soft corner blobs */}
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-[#0057D9]/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-[#0057D9]/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* ── Two-column: text LEFT · carousel RIGHT ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

            {/* LEFT — headline + description + bullets + trust stats */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B3D5FF] bg-white/80 text-[#0057D9] text-sm font-semibold mb-5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0057D9] animate-pulse" />
                Our Training Programs
              </div>

              <h1
                className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-5 leading-tight"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                Transform Your Career with{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">
                  Expert-Led IT Training
                </span>
              </h1>

              <p className="text-base md:text-lg text-gray-500 leading-relaxed mb-7">
                Our industry-aligned training programs are designed to help students gain real-world expertise. From cybersecurity and cloud engineering to AI and DevOps, our programs focus on practical learning, hands-on labs, and career placement support.
              </p>

              {/* Highlight bullets */}
              <div className="space-y-3 mb-10">
                {[
                  { icon: Award,      text: 'Industry Expert Trainers'         },
                  { icon: Zap,        text: 'Hands-on Lab Practice'             },
                  { icon: TrendingUp, text: 'Placement & Interview Support'     },
                ].map((b, i) => {
                  const BIcon = b.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.45, delay: 0.35 + i * 0.12 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#E8F1FF] flex items-center justify-center flex-shrink-0">
                        <BIcon className="w-4 h-4 text-[#0057D9]" />
                      </div>
                      <span className="text-gray-700 font-medium text-sm">{b.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Trust stats row */}
              <div className="flex flex-wrap gap-6 md:gap-10">
                {[
                  { icon: Users, value: '5,000+', label: 'Students Trained'  },
                  { icon: Award, value: '95%',    label: 'Placement Rate'    },
                  { icon: Globe, value: '100+',   label: 'Hiring Partners'   },
                  { icon: Clock, value: '6 Yrs',  label: 'Industry Presence' },
                ].map((t, i) => {
                  const TIcon = t.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                      className="flex items-center gap-2.5"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#E8F1FF] flex items-center justify-center flex-shrink-0">
                        <TIcon className="w-4 h-4 text-[#0057D9]" />
                      </div>
                      <div>
                        <div className="text-lg font-black text-[#F5A623] leading-none" style={{ fontFamily: "'Exo 2', sans-serif" }}>{t.value}</div>
                        <div className="text-[11px] text-gray-400 font-medium">{t.label}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* RIGHT — Lottie carousel blended with background */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="flex justify-center items-center scale-110"
            >
              <div className="w-full max-w-lg">
                <LottieCarousel />
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════════
          WHY CHOOSE K9 INFO TECH — Premium Services Section
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-white dark:bg-[#0d1117] relative overflow-hidden">
        {/* Subtle dot pattern background */}
        <div
          className="absolute inset-0 opacity-[0.025] dark:opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #0057D9 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">

            {/* ── LEFT SIDE — Image with Floating Achievement Cards ── */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-[40%] relative"
            >
              <div className="relative">
                {/* Main image */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    borderRadius: '28px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.10)',
                  }}
                >
                  <img
                    src={itTrainingVisual}
                    alt="Modern IT training environment with students learning technology"
                    className="w-full h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/30 via-transparent to-transparent" />
                </div>

                {/* Floating Achievement Card 1 — Top Left */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute -top-5 -left-4 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">🎓</div>
                    <div className="text-2xl font-black text-[#0B1F3A] dark:text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>5000+</div>
                    <div className="text-xs font-semibold text-gray-500 dark:text-slate-400">Students Trained</div>
                  </div>
                </motion.div>

                {/* Floating Achievement Card 2 — Top Right */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="absolute -top-3 -right-4 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">🏢</div>
                    <div className="text-2xl font-black text-[#0B1F3A] dark:text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>100+</div>
                    <div className="text-xs font-semibold text-gray-500 dark:text-slate-400">Hiring Partners</div>
                  </div>
                </motion.div>

                {/* Floating Achievement Card 3 — Bottom Left */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="absolute -bottom-5 -left-3 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">📈</div>
                    <div className="text-2xl font-black text-[#0B1F3A] dark:text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>95%</div>
                    <div className="text-xs font-semibold text-gray-500 dark:text-slate-400">Placement Support</div>
                  </div>
                </motion.div>

                {/* Floating Achievement Card 4 — Bottom Right */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.75 }}
                  className="absolute -bottom-4 -right-3 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">💼</div>
                    <div className="text-2xl font-black text-[#0B1F3A] dark:text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>300+</div>
                    <div className="text-xs font-semibold text-gray-500 dark:text-slate-400">Projects Delivered</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* ── RIGHT SIDE — Badge, Title, Description, Services Grid, CTA ── */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="w-full lg:w-[60%]"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E5] text-[#F5A623] text-sm font-semibold mb-5 border border-[#FFE8CC]">
                ⭐ Why Choose K9 Info Tech
              </div>

              {/* Title */}
              <h2
                className="text-3xl md:text-4xl font-extrabold mb-5 leading-tight"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                <span className="text-[#0B1F3A] dark:text-white">A Trusted Partner for </span>
                <br className="hidden sm:block" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">
                  IT Excellence
                </span>
              </h2>

              {/* Description */}
              <p className="text-gray-500 dark:text-slate-400 text-base leading-[1.8] mb-4 max-w-[700px]">
                K9 Info Tech Pvt Ltd is a leading IT training and solutions provider dedicated to equipping individuals and enterprises with the skills that the modern technology industry demands. We bridge the gap between academic knowledge and real-world application.
              </p>
              <p className="text-gray-500 dark:text-slate-400 text-base leading-[1.8] mb-8 max-w-[700px]">
                Our instructors are active practitioners — not just teachers — bringing live project experience directly into every classroom session. Every curriculum is reviewed quarterly against industry hiring standards to ensure what you learn is always in demand.
              </p>

              {/* Services Grid — 6 mini cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
                {[
                  { icon: GraduationCap, title: 'IT Training Programs',   color: '#0057D9' },
                  { icon: Monitor,       title: 'Software Development',   color: '#F5A623' },
                  { icon: Cloud,         title: 'Cloud & DevOps',         color: '#0057D9' },
                  { icon: Bot,           title: 'AI & Data Science',      color: '#F5A623' },
                  { icon: UserCheck,     title: 'Recruitment & Staffing', color: '#0057D9' },
                  { icon: LineChart,     title: 'Digital Solutions',      color: '#F5A623' },
                ].map((service, i) => {
                  const SIcon = service.icon;
                  return (
                    <motion.div
                      key={service.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: 0.2 + i * 0.08 }}
                      whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.10)' }}
                      className="group bg-white dark:bg-[#1c2230] border border-[rgba(0,0,0,0.06)] dark:border-[#2d3748]/60 rounded-2xl p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)] cursor-default transition-colors duration-300"
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: service.color === '#0057D9' ? '#E8F1FF' : '#FFF4E5' }}
                      >
                        <SIcon className="w-5 h-5" style={{ color: service.color }} />
                      </div>
                      <h4
                        className="text-sm font-bold text-[#0B1F3A] dark:text-white leading-tight"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        {service.title}
                      </h4>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/courses/online"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0057D9] text-white font-bold rounded-xl shadow-md shadow-blue-200/50 dark:shadow-none hover:bg-[#0047B3] transition-all duration-300"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#F5A623] text-white font-bold rounded-xl shadow-md shadow-orange-200/50 dark:shadow-none hover:bg-[#E0951A] transition-all duration-300"
                >
                  Book Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════════
          WHY CHOOSE US — IT solutions boilerplate done well
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#F8FAFC] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, #0B1F3A, #0B1F3A 1px, transparent 1px, transparent 14px)`,
          }}
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              Why Thousands Choose{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">
                K9 Info Tech
              </span>
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              We don't just teach technology — we prepare you for the industry.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap,        title: 'Job-Ready in Weeks',        desc: 'Structured fast-track programs that get you interview-ready without wasting months.', color: 'text-amber-500', bg: 'bg-amber-50' },
              { icon: Headphones, title: '24/7 Mentor Support',        desc: 'Our mentors are available round the clock — no question goes unanswered.', color: 'text-[#0057D9]', bg: 'bg-[#E8F1FF]' },
              { icon: TrendingUp, title: 'Placement Guarantee',        desc: 'Dedicated placement drive with 100+ hiring partners actively recruiting our graduates.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { icon: Globe,      title: 'Global Certifications',      desc: 'Earn vendor-recognised certifications from Microsoft, AWS, Google, EC-Council and more.', color: 'text-[#0057D9]', bg: 'bg-[#E8F1FF]' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white border border-gray-100 hover:border-[#B3D5FF] rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-12 h-12 ${item.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-base" style={{ fontFamily: "'Exo 2', sans-serif" }}>{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════════
          CAREER JOURNEY — Premium Roadmap Section
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#F8FAFC' }}>
        {/* Subtle tech-themed background pattern */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Circuit dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle, #0057D9 1.5px, transparent 1.5px)`,
              backgroundSize: '48px 48px',
            }}
          />
          {/* Subtle abstract node lines */}
          <svg className="absolute top-0 left-0 w-full h-full opacity-[0.025]" viewBox="0 0 1200 600" preserveAspectRatio="none">
            <path d="M0,300 Q300,100 600,300 T1200,300" stroke="#0057D9" strokeWidth="1" fill="none" />
            <path d="M0,200 Q400,400 800,200 T1200,200" stroke="#F5A623" strokeWidth="0.8" fill="none" />
            <circle cx="200" cy="250" r="3" fill="#0057D9" />
            <circle cx="600" cy="300" r="3" fill="#F5A623" />
            <circle cx="1000" cy="220" r="3" fill="#0057D9" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E5] text-[#F5A623] text-sm font-semibold mb-5 border border-[#FFE8CC] shadow-sm">
              🚀 Career Journey
            </div>

            {/* Title */}
            <h2
              className="text-3xl md:text-5xl font-extrabold mb-4"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              <span className="text-[#0B1F3A] dark:text-white">Your Path to a </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">
                Tech Career
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              A structured roadmap designed to take you from learning to placement.
            </p>
          </motion.div>

          {/* ── Step Cards with Animated Connections ── */}
          <div className="relative">
            {/* Desktop connector arrows (visible on lg+) */}
            <div className="hidden lg:flex absolute top-[116px] left-[12.5%] right-[12.5%] z-0 items-center justify-between px-10">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scaleX: 0, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.2 }}
                  className="flex-1 flex items-center"
                  style={{ originX: 0 }}
                >
                  <div className="w-full h-[2px] bg-gradient-to-r from-[#0057D9]/30 via-[#0057D9]/60 to-[#F5A623]/30 relative">
                    {/* Animated progress dot */}
                    <motion.div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#0057D9] shadow-lg shadow-blue-300"
                      animate={{ left: ['0%', '100%', '0%'] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
                    />
                  </div>
                  <div className="text-[#0057D9]/50 text-xl -ml-1">›</div>
                </motion.div>
              ))}
            </div>

            {/* Mobile vertical timeline (visible below sm) */}
            <div className="sm:hidden absolute left-[72px] top-[116px] bottom-[116px] w-[2px] bg-gradient-to-b from-[#0057D9]/20 via-[#F5A623]/30 to-[#22C55E]/20 z-0" />

            {/* Step Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: '01',
                  emoji: '🎯',
                  icon: Calendar,
                  title: 'Book Free Demo',
                  desc: 'Attend a free demo session, interact with trainers, and explore the learning path.',
                  color: '#0057D9',
                  lightBg: '#E8F1FF',
                },
                {
                  step: '02',
                  emoji: '📚',
                  icon: BookOpen,
                  title: 'Enroll & Learn',
                  desc: 'Join your chosen program and gain practical skills through live classes.',
                  color: '#0B1F3A',
                  lightBg: '#E8EDF5',
                },
                {
                  step: '03',
                  emoji: '🏆',
                  icon: Trophy,
                  title: 'Build & Certify',
                  desc: 'Work on real-world projects, earn certifications, and strengthen your portfolio.',
                  color: '#F5A623',
                  lightBg: '#FFF4E5',
                },
                {
                  step: '04',
                  emoji: '💼',
                  icon: Briefcase,
                  title: 'Get Placed',
                  desc: 'Receive placement support, attend interviews, and secure your dream role.',
                  color: '#22C55E',
                  lightBg: '#ECFDF5',
                },
              ].map((step, i) => {
                const StepIcon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.55, delay: i * 0.15, ease: 'easeOut' }}
                    whileHover={{
                      y: -10,
                      scale: 1.03,
                      boxShadow: `0 20px 50px ${step.color}18`,
                    }}
                    className="relative z-10 bg-white dark:bg-[#1c2230] border border-[rgba(0,0,0,0.06)] dark:border-[#2d3748]/60 rounded-3xl p-8 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-colors duration-300 cursor-default group"
                  >
                    {/* Step badge */}
                    <div
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-5 uppercase"
                      style={{ backgroundColor: step.lightBg, color: step.color }}
                    >
                      STEP {step.step}
                    </div>

                    {/* Large circular icon */}
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg"
                      style={{ backgroundColor: step.color }}
                    >
                      <StepIcon className="w-9 h-9 text-white" strokeWidth={2} />
                    </div>

                    {/* Title */}
                    <h3
                      className="text-lg font-bold text-[#0B1F3A] dark:text-white mb-3"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {step.emoji} {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* ── Bottom CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-20 text-center"
          >
            <div className="relative inline-block w-full max-w-3xl">
              <div className="relative bg-gradient-to-r from-[#0057D9] to-[#0B1F3A] rounded-[28px] px-8 md:px-12 py-12 overflow-hidden shadow-xl">
                {/* Dot texture */}
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{ backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`, backgroundSize: '20px 20px' }}
                />
                <div className="relative z-10">
                  <h3
                    className="text-2xl md:text-3xl font-extrabold text-white mb-3"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    Ready to Begin Your Journey?
                  </h3>
                  <p className="text-blue-100 text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
                    Take the first step towards a successful technology career with K9 Info Tech.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/booking"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#F5A623] text-white font-bold rounded-xl shadow-lg hover:bg-[#E0951A] transition-all duration-300"
                    >
                      Book Free Demo
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/courses/online"
                      className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300"
                    >
                      Explore Courses
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════════════════ */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-gradient-to-r from-[#0057D9] to-[#F5A623] rounded-2xl p-12 text-center text-white"
          >
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative z-10">
              <h2
                className="text-3xl md:text-4xl font-extrabold mb-4"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                Ready to Start Your Learning Journey?
              </h2>
              <p className="text-xl mb-8 text-[#E8F1FF] max-w-xl mx-auto">
                Join thousands of students who have transformed their careers with our training
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/booking"        className="bg-white text-[#0057D9] px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-sm">Book Free Demo</Link>
                <Link to="/courses/online" className="bg-transparent border-2 border-white/70 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all">View All Courses</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}