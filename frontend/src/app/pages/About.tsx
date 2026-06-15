import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { Target, Eye, Rocket, Briefcase, Award, Users, TrendingUp, CheckCircle, BookOpen, Headphones, Infinity, ChevronRight, ArrowRight, GraduationCap, Monitor, Cloud, Bot, UserCheck, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import itTrainingVisual from '../../assets/it-training-visual.png';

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

function SkillBar({ label, percent }: { label: string; percent: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <div ref={ref} className="mb-7">
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-800 dark:text-slate-200 font-semibold text-sm tracking-wide" style={{ fontFamily: "'Exo 2', sans-serif" }}>{label}</span>
        <motion.span className="text-blue-600 dark:text-blue-400 font-bold text-sm tabular-nums"
          initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : { opacity: 0 }} transition={{ duration: 0.4, delay: 0.6 }}>
          {percent}%
        </motion.span>
      </div>
      <div className="relative h-3 bg-gray-200 dark:bg-[#2d3748] rounded-full overflow-hidden">
        <motion.div className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-[#0057D9] to-[#F5A623]"
          initial={{ width: 0 }} animate={inView ? { width: `${percent}%` } : { width: 0 }} transition={{ duration: 1.1, ease: 'easeOut', delay: 0.3 }} />
        <motion.div className="absolute top-0 h-full w-24 rounded-full"
          style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.35) 50%, transparent 100%)' }}
          initial={{ left: '-10%' }} animate={inView ? { left: '110%' } : { left: '-10%' }} transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.5 }} />
      </div>
    </div>
  );
}

export function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0d1117]">

      {/* ── Hero (Premium Redesign) ── */}
      <section className="pt-28 pb-24 bg-white dark:bg-[#0d1117] relative overflow-hidden">
        {/* Tech-inspired background */}
        <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: `radial-gradient(circle, #0057D9 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#0057D9]/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F5A623]/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* ── Left Side (55%) ── */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-full lg:w-[55%]"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E5] text-[#F5A623] text-sm font-semibold mb-6 border border-[#FFE8CC]">
                🚀 About K9 Info Tech
              </div>

              {/* Headline */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                <span className="text-[#0B1F3A] dark:text-white">Empowering Future Technologies</span>
                <br />
                <span className="text-[#0057D9]">Learn</span>
                <span className="text-[#0B1F3A] dark:text-white"> • </span>
                <span className="text-[#0B1F3A] dark:text-white">Innovate</span>
                <span className="text-[#0B1F3A] dark:text-white"> • </span>
                <span className="text-[#F5A623]">Succeed</span>
              </h1>

              {/* Description */}
              <p className="text-base md:text-lg text-gray-500 dark:text-slate-400 mb-8 max-w-[650px] leading-[1.8]">
                K9 Info Tech Pvt Ltd is a technology-driven organization focused on delivering world-class IT training, software development, recruitment solutions, and digital transformation services.
              </p>

              {/* Achievement Stats */}
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  { icon: '🎓', number: '5000+', label: 'Students Trained' },
                  { icon: '💼', number: '300+', label: 'Projects Delivered' },
                  { icon: '🏢', number: '100+', label: 'Hiring Partners' },
                  { icon: '📈', number: '95%', label: 'Placement Support' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                    className="bg-white dark:bg-[#1c2230] border border-[rgba(0,0,0,0.06)] dark:border-[#2d3748]/60 rounded-2xl p-5 shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
                  >
                    <div className="text-2xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-black text-[#0B1F3A] dark:text-white mb-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <AnimatedCounter value={stat.number} />
                    </div>
                    <div className="text-xs font-semibold text-gray-500 dark:text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0057D9] text-white font-bold rounded-xl shadow-md shadow-blue-200/50 dark:shadow-none hover:bg-[#0047B3] transition-all duration-300"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#F5A623] text-white font-bold rounded-xl shadow-md shadow-orange-200/50 dark:shadow-none hover:bg-[#D98B00] transition-all duration-300"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* ── Right Side (45%) ── */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="w-full lg:w-[45%] relative"
            >
              <div className="relative">
                {/* Main Image */}
                <div className="relative overflow-hidden" style={{ borderRadius: '32px', boxShadow: '0 25px 60px rgba(0,0,0,0.12)' }}>
                  <img
                    src={itTrainingVisual}
                    alt="Modern technology collage"
                    className="w-full h-[480px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/30 via-transparent to-transparent" />
                </div>

                {/* Floating Info Cards (Glassmorphism) */}
                {/* Card 1 - Top Left */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute -top-4 -left-4 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">🏆</div>
                    <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">Industry Ready Curriculum</div>
                  </div>
                </motion.div>

                {/* Card 2 - Top Right */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="absolute -top-3 -right-4 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">💻</div>
                    <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">Real-Time Projects</div>
                  </div>
                </motion.div>

                {/* Card 3 - Bottom Left */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="absolute -bottom-5 -left-3 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">🎯</div>
                    <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">Placement Assistance</div>
                  </div>
                </motion.div>

                {/* Card 4 - Bottom Right */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.75 }}
                  className="absolute -bottom-4 -right-3 z-20"
                >
                  <div className="bg-white/80 dark:bg-[#1c2230]/80 backdrop-blur-xl border border-white/40 dark:border-white/10 rounded-2xl px-5 py-4 shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
                    <div className="text-2xl mb-1">☁️</div>
                    <div className="text-sm font-bold text-[#0B1F3A] dark:text-white">Cloud & AI Training</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── Our Story ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mb-12 sm:mb-20">
          <div className="bg-gradient-to-br from-[#E8F1FF] to-[#D1E3FF] dark:from-[#1c2230] dark:to-[#1a2040] rounded-2xl p-6 sm:p-8 md:p-12 border border-[#B3D5FF] dark:border-[#2d3748]">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              <p>Founded with a vision to bridge the gap between academic learning and industry requirements, K9 Info Tech Pvt Ltd has been at the forefront of technical education since its inception.</p>
              <p>We understand the challenges faced by aspiring IT professionals in today's competitive market. Our comprehensive training programs are designed by industry experts who bring years of real-world experience to the classroom.</p>
              <p>With a focus on practical, hands-on learning and placement support, we've helped thousands of students launch successful careers in the IT industry.</p>
            </div>
          </div>
        </motion.div>

        {/* ── Mission & Vision ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-20">
          {[
            { icon: Target, title: 'Our Mission', text: 'To provide world-class IT training that equips individuals with practical skills, industry knowledge, and the confidence to excel in their chosen tech careers. We aim to create job-ready professionals who can contribute meaningfully to the digital economy.' },
            { icon: Eye,    title: 'Our Vision',  text: 'To become the most trusted name in IT education and training, recognized globally for producing skilled professionals who drive innovation and technological advancement across industries.' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: i === 0 ? -30 : 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white dark:bg-[#1c2230] border-2 border-gray-100 dark:border-[#2d3748] rounded-2xl p-6 sm:p-8">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center mb-5 sm:mb-6">
                <item.icon className="text-blue-600 dark:text-blue-400" size={28} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">{item.title}</h2>
              <p className="text-gray-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">{item.text}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Why Choose ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="mb-12 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-8 sm:mb-12 text-center">Why Choose K9 Info Tech?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {[
              { icon: Award,       title: 'Industry-Recognized Certifications', description: 'Earn certificates that are valued by top companies worldwide.' },
              { icon: Users,       title: 'Expert Trainers',                    description: 'Learn from professionals with 10+ years of industry experience.' },
              { icon: TrendingUp,  title: '95% Placement Rate',                 description: 'Our dedicated placement team helps you land your dream job.' },
              { icon: CheckCircle, title: 'Hands-on Projects',                  description: 'Work on real-world projects to build a strong portfolio.' },
              { icon: Users,       title: 'Small Batch Size',                   description: 'Personalized attention with batches of 15-20 students.' },
              { icon: Briefcase,   title: 'Career Guidance & Mentorship',       description: 'Get 1-on-1 career guidance, resume reviews, and interview preparation support.' },
            ].map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="bg-gradient-to-br from-[#E8F1FF] to-[#D1E3FF] dark:from-[#1c2230] dark:to-[#1a2040] border border-[#B3D5FF] dark:border-[#2d3748] rounded-xl p-5 sm:p-6 hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)] transition-shadow">
                <item.icon className="text-blue-600 dark:text-blue-400 mb-3 sm:mb-4" size={28} />
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-slate-400 text-sm sm:text-base">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Stats Banner ── */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-[#0057D9] to-[#F5A623] rounded-2xl p-7 sm:p-12 text-white mb-12 sm:mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {[
              { number: '5000+', label: 'Students Trained' },
              { number: '50+',   label: 'Expert Trainers'  },
              { number: '100+',  label: 'Hiring Partners'  },
              { number: '95%',   label: 'Placement Rate'   },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#F5A623] mb-1 sm:mb-2">{stat.number}</div>
                <div className="text-[#0B1F3A] text-sm sm:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Who We Are ── */}
      <section className="py-14 sm:py-24 bg-gray-50 dark:bg-[#161b22] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, #0057D9 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="flex-1 w-full">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#1c2230] text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 sm:mb-5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> About Us
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 sm:mb-5 leading-tight" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                Who <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">We Are</span>
              </h2>
              <p className="text-gray-500 dark:text-slate-400 text-base sm:text-lg leading-relaxed mb-4 sm:mb-5">We are providing the best quality online courses. Our all instructors are highly expert.</p>
              <p className="text-gray-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">We are a leading provider of comprehensive IT solutions, dedicated to empowering businesses with cutting-edge technology and exceptional service.</p>
              <div className="space-y-3">
                {['Expert-led live & recorded sessions', 'Real-world project-based curriculum', 'Dedicated placement support team', '24/7 mentor access & doubt resolution'].map((point, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0">
                      <ChevronRight className="w-3 h-3 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-gray-700 dark:text-slate-300 text-sm font-medium">{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-100 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&fit=crop" alt="Team"
                  className="w-full h-[260px] sm:h-[340px] lg:h-[420px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0057D9]/40 to-transparent" />
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 bg-white/95 dark:bg-[#1c2230]/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                      <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="text-lg sm:text-xl font-black text-gray-900 dark:text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>5000+</div>
                      <div className="text-xs text-gray-500 dark:text-slate-400 font-medium uppercase tracking-wide">Students Trained</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why Best ── */}
      <section className="py-14 sm:py-24 bg-white dark:bg-[#0d1117] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Best Learning Platform
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              Why We Are <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">The Best</span>
            </h2>
            <p className="text-gray-400 dark:text-slate-500 text-base sm:text-lg max-w-xl mx-auto">Everything you need to accelerate your IT career — all in one place.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {[
              { icon: BookOpen,   iconBg: 'bg-[#E8F1FF] dark:bg-[#0057D9]/40',     iconColor: 'text-[#0057D9] dark:text-[#5A9FFD]',   bar: 'from-[#0057D9] to-[#0047B3]',     border: 'border-[#B3D5FF] dark:border-[#0057D9]/50 hover:border-[#5A9FFD] dark:hover:border-[#5A9FFD]',   title: 'High Quality Courses',   description: 'We offer a wide range of IT services designed to meet the diverse needs of modern businesses. Whether cybersecurity, DevOps, data engineering, or full stack development.' },
              { icon: Headphones, iconBg: 'bg-[#E8F1FF] dark:bg-[#0057D9]/40', iconColor: 'text-[#0057D9] dark:text-[#5A9FFD]', bar: 'from-[#0057D9] to-[#0047B3]', border: 'border-[#B3D5FF] dark:border-[#0057D9]/50 hover:border-[#5A9FFD] dark:hover:border-[#5A9FFD]', title: 'Support & Maintenance', description: 'Our team consists of highly skilled professionals with extensive knowledge and experience in their respective fields, equipped to handle the most complex IT challenges.' },
              { icon: Rocket,     iconBg: 'bg-[#E8F1FF] dark:bg-[#F5A623]/40',       iconColor: 'text-[#0057D9] dark:text-[#F5A623]',     bar: 'from-[#F5A623] to-[#0057D9]',     border: 'border-[#B3D5FF] dark:border-[#F5A623]/50 hover:border-[#5A9FFD] dark:hover:border-[#F5A623]',       title: 'Career Acceleration',   description: 'Boost your career with industry-ready skills, real-world experience, and guided learning paths designed for rapid growth.' },
            ].map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div key={index} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.15 }} whileHover={{ y: -6 }}
                  className={`group relative bg-white dark:bg-[#1c2230] border ${card.border} rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden`}>
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${card.bar} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 ${card.iconBg} rounded-2xl mb-5 sm:mb-6`}>
                    <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${card.iconColor}`} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>{card.title}</h3>
                  <p className="text-gray-500 dark:text-slate-400 leading-relaxed text-sm sm:text-[0.92rem]">{card.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Skills ── */}
      <section className="py-14 sm:py-24 bg-gray-50 dark:bg-[#161b22] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `repeating-linear-gradient(-45deg, #0B1F3A, #0B1F3A 1px, transparent 1px, transparent 14px)` }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-24 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="flex-1 w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-blue-100 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=80&fit=crop" alt="Dashboard"
                  className="w-full h-[220px] sm:h-[320px] lg:h-[420px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0057D9]/20 to-[#F5A623]/20" />
                <div className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-white/95 dark:bg-[#1c2230]/95 backdrop-blur-sm rounded-xl px-3 sm:px-4 py-2 sm:py-3 shadow-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-bold text-gray-700 dark:text-slate-200 uppercase tracking-wider">100% Job Ready</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }} className="flex-1 w-full">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#1c2230] text-blue-600 dark:text-blue-400 text-sm font-semibold mb-4 sm:mb-5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Our Expertise
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-2 sm:mb-3 leading-tight" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0057D9] to-[#F5A623]">Skills</span>
              </h2>
              <p className="text-gray-500 dark:text-slate-400 text-sm sm:text-base mb-8 sm:mb-10">Industry-validated expertise across every modern IT domain.</p>
              <SkillBar label="Cyber Security" percent={100} />
              <SkillBar label="AWS DevOps"     percent={100} />
              <SkillBar label="Azure DevOps"   percent={100} />
              <SkillBar label="GCP DevOps"     percent={93}  />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Achievement Stats (Premium Redesign) ── */}
      <section className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)' }}>
        {/* Tech-inspired background patterns */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{ backgroundImage: `radial-gradient(circle, #0057D9 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />
        <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{ backgroundImage: `repeating-linear-gradient(-45deg, #0B1F3A, #0B1F3A 1px, transparent 1px, transparent 14px)` }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E5] text-[#F5A623] text-sm font-semibold mb-6 border border-[#FFE8CC]">
              🏆 Proven Results
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              <span className="text-[#0B1F3A] dark:text-white">Numbers That </span>
              <span className="text-[#F5A623]">Speak</span>
            </h2>
            <p className="text-lg text-gray-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Real achievements that demonstrate our commitment to excellence and student success.
            </p>
          </motion.div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { icon: '🎓', number: '5000+', label: 'Students Trained', color: '#0057D9' },
              { icon: '👨‍🏫', number: '50+', label: 'Expert Trainers', color: '#F5A623' },
              { icon: '🏢', number: '100+', label: 'Hiring Partners', color: '#0057D9' },
              { icon: '📈', number: '95%', label: 'Placement Success Rate', color: '#10B981' },
            ].map((stat, index) => (
              <motion.div key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12, scale: 1.03, boxShadow: `0 30px 60px ${stat.color}20` }}
                className="group relative bg-white/90 dark:bg-[#1c2230]/90 backdrop-blur-xl rounded-[24px] p-8 shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)] transition-all duration-300 text-center"
              >
                {/* Icon Circle */}
                <div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
                  style={{ backgroundColor: stat.color, boxShadow: `0 10px 30px ${stat.color}40` }}
                >
                  <span className="text-4xl">{stat.icon}</span>
                </div>

                {/* Number */}
                <div className="text-[56px] font-black mb-2" style={{ fontFamily: "'Exo 2', sans-serif", color: stat.color }}>
                  <AnimatedCounter value={stat.number} />
                </div>

                {/* Label */}
                <p className="text-lg font-semibold text-[#0B1F3A] dark:text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Trust Bar */}
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }} className="text-center mb-16">
            <p className="text-sm font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-8">
              Trusted By Students Across India
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {[
                { name: 'Microsoft', color: '#00A4EF' },
                { name: 'Infosys', color: '#0072C6' },
                { name: 'Accenture', color: '#A100FF' },
                { name: 'TCS', color: '#003366' },
                { name: 'Cognizant', color: '#0066CC' },
                { name: 'Capgemini', color: '#006699' },
              ].map((company, i) => (
                <motion.div key={i}
                  whileHover={{ scale: 1.1 }}
                  className="group cursor-default"
                >
                  <p className="text-2xl font-black text-gray-300 dark:text-slate-600 group-hover:text-gray-700 dark:group-hover:text-white transition-colors duration-300"
                    style={{ fontFamily: "'Exo 2', sans-serif", color: company.color + '80' }}
                    onMouseEnter={(e) => e.currentTarget.style.color = company.color}
                    onMouseLeave={(e) => e.currentTarget.style.color = company.color + '80'}
                  >
                    {company.name}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Premium CTA Card */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.5 }} className="relative">
            <div className="relative overflow-hidden rounded-[32px] p-12 md:p-16" style={{ background: 'linear-gradient(135deg, #0B1F3A, #0057D9)' }}>
              <div className="relative z-10 text-center">
                <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  Ready to Build Your Future?
                </h3>
                <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                  Join thousands of learners who transformed their careers through K9 Info Tech's industry-focused programs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/booking"
                    className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#F5A623] text-white font-bold rounded-xl shadow-lg hover:bg-[#D98B00] transition-all duration-300"
                  >
                    Book Free Demo
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-transparent border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all duration-300"
                  >
                    Contact Us
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}