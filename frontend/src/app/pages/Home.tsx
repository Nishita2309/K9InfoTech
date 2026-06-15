import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  BookOpen, Award, Users, TrendingUp,
  Shield, ServerCog, Database, Lock, Brain, BarChart3,
  ArrowRight, Building2, Star,
  GraduationCap, Monitor, Cloud, Bot, UserCheck, LineChart,
} from 'lucide-react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { NetworkBackground } from '../components/NetworkBackground';
import itTrainingVisual from '../../assets/it-training-visual.png';

const programs = [
  {
    title: 'Cyber Security',
    description: 'Ethical hacking, network defence & top certifications like CEH and CISSP.',
    icon: Shield,
    background: '#FF6B4A',
    border: '#E55B3C',
    glow: 'rgba(255, 107, 74, 0.35)',
    tags: ['CEH', 'Network Security', 'SOC'],
  },
  {
    title: 'DevOps',
    description: 'CI/CD, Docker, Kubernetes & cloud-native infrastructure at scale.',
    icon: ServerCog,
    background: '#20C997',
    border: '#1AA77E',
    glow: 'rgba(32, 201, 151, 0.35)',
    tags: ['Docker', 'Kubernetes', 'CI/CD'],
  },
  {
    title: 'Azure Data Engineering',
    description: 'ADF, Synapse & Databricks pipelines on Microsoft Azure.',
    icon: Database,
    background: '#A855F7',
    border: '#8E3BE2',
    glow: 'rgba(168, 85, 247, 0.35)',
    tags: ['Azure', 'Databricks', 'ADF'],
  },
  {
    title: 'SAP Security & GRC',
    description: 'SAP access control, risk frameworks & enterprise compliance.',
    icon: Lock,
    background: '#F5A623',
    border: '#D98C14',
    glow: 'rgba(245, 166, 35, 0.35)',
    tags: ['SAP GRC', 'Access Control', 'Compliance'],
  },
  {
    title: 'Data Science',
    description: 'ML models, neural networks & production AI with Python.',
    icon: Brain,
    background: '#29B6D8',
    border: '#229EBC',
    glow: 'rgba(41, 182, 216, 0.35)',
    tags: ['Python', 'Machine Learning', 'AI'],
  },
  {
    title: 'Data Analyst',
    description: 'Power BI, SQL & advanced visualisation for business insights.',
    icon: BarChart3,
    background: '#4C6FFF',
    border: '#3A5EE5',
    glow: 'rgba(76, 111, 255, 0.35)',
    tags: ['Power BI', 'SQL', 'Data Analytics'],
  },
];

const successStories = [
  {
    name: 'Rajesh Kumar',
    role: 'VAPT Consultant',
    course: 'Cyber Security VAPT',
    company: 'Palo Alto Networks',
    package: '₹12 LPA',
    testimonial: 'The placement support was excellent. Got placed in my dream company within 2 months of course completion.',
  },
  {
    name: 'Priya Sharma',
    role: 'ML Engineer',
    course: 'AI / ML with Python',
    company: 'Microsoft',
    package: '₹15 LPA',
    testimonial: 'K9 Info Tech not only taught me technical skills but also prepared me for interviews. Forever grateful!',
  },
  {
    name: 'Arjun',
    role: 'Cloud DevOps Specialist',
    course: 'DevOps (Multi Cloud)',
    company: 'Accenture',
    package: '₹11 LPA',
    testimonial: 'The real-time projects and CI/CD practice helped me crack interviews easily. The training was super practical.',
  },
  {
    name: 'Sravya',
    role: 'Azure Data Engineer',
    course: 'Azure Data Engineering',
    company: 'Infosys',
    package: '₹8 LPA',
    testimonial: 'From zero coding knowledge to getting placed in Infosys. The journey was amazing with K9 Info Tech.',
  },
  {
    name: 'Keerthi',
    role: 'AI Security Researcher',
    course: 'AI Security',
    company: 'CrowdStrike',
    package: '₹18 LPA',
    testimonial: 'The curriculum was perfectly aligned with industry needs. The mock interviews helped a lot.',
  },
  {
    name: 'Harish',
    role: 'SOC Analyst',
    course: 'SOC Analyst',
    company: 'Fortinet',
    package: '₹10 LPA',
    testimonial: 'The hands-on labs gave me confidence to crack multiple interviews.',
  },
  {
    name: 'Divya',
    role: 'Information Security Officer',
    course: 'Information Security',
    company: 'Cisco',
    package: '₹11 LPA',
    testimonial: 'The structured approach and mentors made complex concepts easy to understand.',
  },
  {
    name: 'Tejaswini',
    role: 'Data Scientist',
    course: 'AI / ML with Python',
    company: 'Cognizant',
    package: '₹13 LPA',
    testimonial: 'Loved the practical approach. It really helped me stand out during interviews.',
  },
  {
    name: 'Navya',
    role: 'Automation Test Engineer',
    course: 'Java / Testing',
    company: 'Capgemini',
    package: '₹9 LPA',
    testimonial: 'The placement-focused training helped me land my first job quickly.',
  },
  {
    name: 'Sindhu Reddy',
    role: 'Security Engineer',
    course: 'Cyber Security VAPT',
    company: 'Zscaler',
    package: '₹10.5 LPA',
    testimonial: 'The VAPT labs were insane. I got real-world exposure which helped me a lot in interviews.',
  },
  {
    name: 'Likitha',
    role: 'Big Data Developer',
    course: 'Azure Data Engineering',
    company: 'IBM',
    package: '₹12 LPA',
    testimonial: 'Working on real data pipelines made learning super practical and useful.',
  },
  {
    name: 'Bhavya',
    role: 'Infrastructure Engineer',
    course: 'DevOps (Multi Cloud)',
    company: 'SentinelOne',
    package: '₹9.5 LPA',
    testimonial: 'The cloud + DevOps combo training gave me a strong edge in placements.',
  },
];

function AnimatedCounter({ value, duration = 1.8 }: { value: string; duration?: number }) {
  const numericPart = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.1 }
    );
    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || numericPart === 0) return;
    let start = 0;
    const totalMs = duration * 1000;
    const steps = Math.min(numericPart, 60);
    const intervalMs = totalMs / steps;
    const increment = Math.ceil(numericPart / steps);
    const timer = setInterval(() => {
      start = Math.min(start + increment, numericPart);
      setCount(start);
      if (start >= numericPart) clearInterval(timer);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [inView, numericPart, duration]);

  return <span ref={elementRef}>{count}{suffix}</span>;
}

function TestimonialCard({ story, index }: { story: typeof successStories[0]; index: number }) {
  const initials = story.name.split(' ').map((n: string) => n[0]).join('');
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -8, boxShadow: '0 24px 48px rgba(0,87,217,0.12)' }}
      className="group relative flex flex-col bg-white dark:bg-[#1c2230] rounded-[24px] border border-[rgba(0,0,0,0.06)] dark:border-[#2d3748]/60 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden"
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0057D9] to-[#F5A623] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-6 flex flex-col flex-1">
        {/* Header: Avatar + Name/Role + Package */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            {/* Premium gradient avatar */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-md"
              style={{ background: 'linear-gradient(135deg, #0057D9, #0B1F3A)' }}
            >
              {initials}
            </div>
            <div>
              <p className="font-bold text-[#0B1F3A] dark:text-white text-base leading-tight" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                {story.name}
              </p>
              <p className="text-[#0057D9] dark:text-blue-400 text-xs font-semibold mt-0.5">{story.role}</p>
              <p className="text-gray-400 dark:text-slate-500 text-xs mt-0.5">{story.course}</p>
            </div>
          </div>
          {/* Salary pill */}
          <div className="text-right shrink-0">
            <span className="inline-block bg-[#F5A623] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
              {story.package}
            </span>
            <p className="text-gray-400 dark:text-slate-500 text-[10px] font-medium mt-1">Package</p>
          </div>
        </div>

        {/* Company chip */}
        <div className="flex items-center gap-2 bg-gray-50 dark:bg-[#161b22] border border-gray-100 dark:border-[#2d3748] rounded-xl px-3 py-2 mb-4">
          <Building2 className="w-3.5 h-3.5 text-[#0057D9] shrink-0" />
          <span className="text-xs font-bold text-gray-700 dark:text-slate-300">Placed at</span>
          <span className="ml-auto text-xs font-semibold text-[#0057D9] dark:text-blue-400">{story.company}</span>
        </div>

        {/* Achievement chips */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {['✓ Certified', '✓ Placement Assistance', '✓ Interview Ready'].map((chip) => (
            <span key={chip} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-100 dark:border-green-800/30">
              {chip}
            </span>
          ))}
        </div>

        {/* Stars */}
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5" style={{ fill: '#F5A623', color: '#F5A623' }} />
          ))}
        </div>

        {/* Testimonial */}
        <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed italic flex-1">
          &ldquo;{story.testimonial}&rdquo;
        </p>
      </div>
    </motion.div>
  );
}

export function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0d1117]">

      {/* ─── Hero ─── */}
      <section className="relative min-h-[85vh] flex items-start justify-center overflow-hidden pt-24 lg:pt-16 pb-16">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-white via-[#E8F1FF] to-[#D1E3FF] dark:from-[#0d1117] dark:via-[#0f172a] dark:to-[#111827]" />
        <NetworkBackground />

        <div className="absolute inset-0 overflow-hidden z-[2] pointer-events-none">
          <motion.div className="absolute top-10 left-10 w-80 h-80 bg-blue-200/40 dark:bg-blue-500/10 rounded-full blur-3xl"
            animate={{ y: [0,80,0], x: [0,40,0], scale: [1,1.15,1] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute top-32 right-16 w-96 h-96 bg-indigo-100/60 dark:bg-indigo-500/10 rounded-full blur-3xl"
            animate={{ y: [0,-60,0], x: [0,-30,0], scale: [1,1.2,1] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute bottom-16 left-1/3 w-72 h-72 bg-sky-200/50 dark:bg-sky-500/10 rounded-full blur-3xl"
            animate={{ y: [0,50,0], x: [0,60,0], scale: [1,1.1,1] }} transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="flex flex-col-reverse lg:flex-row lg:items-start gap-12 lg:gap-10">
            <div className="flex-1 text-center lg:text-left">
              <motion.h1
                className="text-5xl md:text-6xl xl:text-[4.25rem] font-extrabold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                Transform Your Career with
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] via-[#0057D9] to-[#F5A623]">
                  Expert IT Training
                </span>
              </motion.h1>

              <motion.p className="text-lg md:text-xl text-gray-500 dark:text-slate-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
                Industry-leading courses in software development, cloud computing, and more.
                Learn from experts and get placement assistance.
              </motion.p>

              <motion.div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-14"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}>
                <Link to="/booking"
                  className="relative group overflow-hidden bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-md shadow-blue-200 dark:shadow-blue-900/30 hover:shadow-blue-300 hover:bg-blue-700 transition-all duration-300">
                  <span className="relative z-10">Book a Free Demo</span>
                </Link>
                <Link to="/courses/online"
                  className="border-2 border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-500 bg-white dark:bg-transparent px-8 py-4 rounded-xl text-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-600 hover:shadow-md transition-all duration-300">
                  View Courses
                </Link>
              </motion.div>

              <motion.div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }}>
                {[
                  { icon: Users,      number: '5000+', label: 'Students Trained'  },
                  { icon: BookOpen,   number: '50+',   label: 'Courses Available' },
                  { icon: Award,      number: '95%',   label: 'Placement Rate'    },
                  { icon: TrendingUp, number: '100+',  label: 'Hiring Partners'   },
                ].map((stat, index) => (
                  <motion.div key={index}
                    className="group relative bg-white dark:bg-[#1c2230] border border-blue-100 dark:border-[#2d3748] rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-[#1e2a3a] transition-all duration-300"
                    initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }} whileHover={{ y: -3 }}>
                    <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-blue-300 dark:border-blue-700 rounded-tl-2xl" />
                    <stat.icon className="w-6 h-6 text-blue-500 dark:text-blue-400 mb-3" />
                    <div className="text-2xl font-black text-[#F5A623] mb-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>{stat.number}</div>
                    <div className="text-[#0B1F3A] dark:text-slate-300 text-xs font-semibold uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div className="flex-1 flex items-center justify-center w-full lg:max-w-[520px]"
              initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}>
              <div className="relative w-full max-w-[460px] aspect-square">
                <div className="absolute inset-0 rounded-full bg-blue-200/40 dark:bg-blue-500/10 blur-3xl" />
                <div className="absolute inset-6 rounded-full border border-blue-200/70 dark:border-blue-700/40" />
                <DotLottieReact src="https://lottie.host/c3c5d55d-2b01-43d4-8920-c2bd9316cdaf/t7bP8rjd0D.lottie"
                  autoplay loop style={{ width: '100%', height: '100%', position: 'relative', zIndex: 1 }} />
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white dark:from-[#0d1117] to-transparent z-[4]" />
      </section>

      {/* ─── Why Choose K9 Info Tech — Premium Services Section ─── */}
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

      {/* ─── Training Programs ─── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white dark:from-[#0d1117] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gray-100 dark:bg-[#161b22]" />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `repeating-linear-gradient(-45deg,#0B1F3A,#0B1F3A 1px,transparent 1px,transparent 12px)` }} />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 xl:px-10">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E5] text-[#F5A623] text-sm font-semibold mb-4 shadow-sm border border-[#FFE8CC]">
              <span className="text-base">🎓</span> Professional Training Programs
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              <span className="text-[#0B1F3A] dark:text-white">Our Training </span>
              <span className="text-[#0057D9]">Programs</span>
            </h2>
            <p className="text-lg text-gray-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
              Industry-aligned courses designed to help students and professionals build in-demand technology skills.
            </p>
          </motion.div>

          {/* Premium equal-sized cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <motion.div
                  key={program.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{
                    y: -8,
                    boxShadow: `0 20px 35px ${program.glow}`,
                  }}
                  className="group flex flex-col justify-between bg-white dark:bg-[#1c2230] rounded-[24px] border border-[rgba(0,0,0,0.06)] dark:border-[#2d3748]/60 p-8 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                >
                  <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                    {/* Large colored icon circle */}
                    <div
                      className="flex items-center justify-center w-[90px] h-[90px] rounded-full border-4 mb-6 shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg"
                      style={{
                        backgroundColor: program.background,
                        borderColor: program.border,
                        boxShadow: `0 8px 20px ${program.glow}`,
                      }}
                    >
                      <Icon className="w-10 h-10 text-white transition-transform duration-300 group-hover:scale-110" strokeWidth={2} />
                    </div>

                    {/* Course Name */}
                    <h3 className="text-xl font-bold text-[#0B1F3A] dark:text-white mb-2" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      {program.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-gray-500 dark:text-slate-400 text-sm leading-relaxed mb-5 flex-grow">
                      {program.description}
                    </p>

                    {/* Course Tags */}
                    <div className="flex flex-wrap gap-2 mb-6 justify-center lg:justify-start">
                      {program.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 dark:bg-blue-900/20 text-[#0057D9] dark:text-blue-400 border border-blue-100 dark:border-blue-800/40"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Course CTA */}
                  <Link
                    to="/courses/online"
                    className="inline-flex items-center justify-center w-full px-5 py-3 border-2 border-[#0057D9] text-[#0057D9] hover:bg-[#0057D9] hover:text-white text-sm font-bold rounded-xl transition-all duration-300"
                  >
                    Learn More
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* ── Bottom CTA Section ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 text-center max-w-2xl mx-auto border-t border-gray-200/60 dark:border-slate-800/60 pt-12"
          >
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#0B1F3A] dark:text-white mb-3" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              Ready to Start Your Tech Career?
            </h3>
            <p className="text-gray-500 dark:text-slate-400 text-[0.95rem] leading-relaxed mb-8">
              Join thousands of students building successful careers through K9 Info Tech's industry-focused training programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/courses/online"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-[#0057D9] text-white font-bold rounded-xl shadow-md shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition-all duration-300"
              >
                Explore Courses
              </Link>
              <Link
                to="/booking"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-gray-300 dark:border-slate-700 text-[#0B1F3A] dark:text-slate-300 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-all duration-300"
              >
                Contact Advisor
              </Link>
            </div>
          </motion.div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-b from-transparent to-gray-100 dark:to-[#161b22] pointer-events-none" />
      </section>

      {/* ─── Success Stories ─── */}
      <section className="py-24 bg-white dark:bg-[#0d1117] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: `radial-gradient(circle, #0057D9 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* ── Section Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E5] text-[#F5A623] text-sm font-semibold mb-4 shadow-sm border border-[#FFE8CC]">
              <span className="text-base">🏆</span> Placement Success
            </div>
            <h2
              className="text-4xl md:text-5xl font-extrabold mb-4"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              <span className="text-[#0B1F3A] dark:text-white">Success </span>
              <span className="text-[#F5A623]">Stories</span>
            </h2>
            <p className="text-lg text-gray-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Real students. Real results.{' '}
              <span className="block sm:inline">See how K9 Info Tech transformed careers through industry-focused training and placement support.</span>
            </p>
          </motion.div>

          {/* ── Top Statistics Row ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
          >
            {[
              { value: '5000+', label: 'Students Trained',    color: '#0057D9' },
              { value: '95%',   label: 'Placement Support',   color: '#20C997' },
              { value: '100+',  label: 'Hiring Partners',     color: '#F5A623' },
              { value: '300+',  label: 'Success Stories',     color: '#A855F7' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
                className="flex flex-col items-center justify-center bg-white dark:bg-[#1c2230] border border-[rgba(0,0,0,0.06)] dark:border-[#2d3748]/60 rounded-2xl p-5 shadow-sm text-center"
              >
                <div
                  className="text-3xl md:text-4xl font-black mb-1"
                  style={{ color: stat.color, fontFamily: "'Exo 2', sans-serif" }}
                >
                  <AnimatedCounter value={stat.value} />
                </div>
                <div className="text-gray-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* ── Unified Responsive Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <TestimonialCard key={story.name} story={story} index={index} />
            ))}
          </div>

          {/* ── Bottom CTA ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16 text-center"
          >
            <div className="relative inline-block w-full max-w-3xl">
              <div className="relative bg-gradient-to-r from-[#0057D9] to-[#0B1F3A] rounded-[28px] px-8 py-12 overflow-hidden shadow-xl">
                {/* Dot texture overlay */}
                <div
                  className="absolute inset-0 opacity-[0.06] pointer-events-none"
                  style={{ backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`, backgroundSize: '20px 20px' }}
                />
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold mb-4 border border-white/20">
                    🚀 Start Your Journey Today
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-extrabold text-white mb-3"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    Ready to Become Our Next Success Story?
                  </h3>
                  <p className="text-blue-100 text-sm md:text-base leading-relaxed mb-8 max-w-lg mx-auto">
                    Join thousands of students who transformed their careers through K9 Info Tech's industry-focused training and dedicated placement support.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/booking"
                      className="inline-flex items-center justify-center px-8 py-3.5 bg-[#F5A623] text-white font-bold rounded-xl shadow-lg hover:bg-[#E0951A] transition-all duration-300"
                    >
                      Apply Now
                    </Link>
                    <Link
                      to="/booking"
                      className="inline-flex items-center justify-center px-8 py-3.5 bg-white/10 border-2 border-white/40 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300"
                    >
                      Book Free Demo
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}