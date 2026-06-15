import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsEmailSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2" style={{ fontFamily: "'Exo 2', sans-serif" }}>
      {/* LEFT PANEL */}
      <div
        className="relative hidden lg:flex flex-col justify-between p-12 text-white overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0B1F3A 0%, #0057D9 100%)" }}
      >
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "40px 40px", opacity: "0.3" }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "80px 80px", opacity: "0.2" }} />
        
        {/* Branding */}
        <div className="relative z-10 flex items-center gap-3 text-2xl font-black">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
            <span className="text-xl">💻</span>
          </div>
          <span>K9 Info Tech</span>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h1 className="text-5xl font-black mb-6">
            Reset Your<br />
            <span className="text-[#F5A623]">Password</span>
          </h1>
          <p className="text-xl mb-10 text-white/80">Empowering Future Technologies</p>
          <p className="text-lg mb-14 text-white/70">Learn • Innovate • Succeed</p>

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: "🎓", text: "5000+ Students Trained" },
              { icon: "🏢", text: "100+ Hiring Partners" },
              { icon: "📈", text: "95% Placement Success" },
              { icon: "💻", text: "Industry-Focused Training" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}
              >
                <div className="text-3xl">{item.icon}</div>
                <div className="text-sm font-bold">{item.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-6 text-sm text-white/50">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>

      {/* RIGHT PANEL - Glassmorphism Form */}
      <div className="flex items-center justify-center px-8 py-12"
        style={{ background: "#F8FAFC" }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[450px]"
        >
          {/* Mobile Branding */}
          <div className="lg:hidden flex items-center justify-center gap-3 text-2xl font-black mb-10 text-[#0B1F3A]">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(0,87,217,0.1)" }}>
              <span className="text-xl">💻</span>
            </div>
            <span>K9 Info Tech</span>
          </div>

          {/* Form Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[#0B1F3A] mb-2">
              {isEmailSent ? "Check Your Email" : "Forgot Password?"}
            </h2>
            <p className="text-gray-500">
              {isEmailSent 
                ? "We've sent a password reset link to your email" 
                : "Enter your email address and we'll send you a reset link"}
            </p>
          </div>

          {/* Form Container */}
          <div className="p-8 rounded-[28px] border border-gray-100 shadow-xl"
            style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)" }}
          >
            {isEmailSent ? (
              <div className="text-center py-6">
                <div className="text-6xl mb-4">📧</div>
                <p className="text-gray-500 mb-8">
                  If an account exists with <strong>{email}</strong>, you will receive a password reset link shortly.
                </p>
                <Link
                  to="/login"
                  className="text-[#0057D9] font-bold hover:text-[#0047B3] transition-colors"
                >
                  Back to Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                    <Mail size={16} className="text-[#0057D9]" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    required
                    autoComplete="off"
                    className="w-full h-12 px-4 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E5E7EB",
                      color: "#0B1F3A"
                    }}
                    onFocus={e => {
                      (e.target as HTMLElement).style.borderColor = "#0057D9";
                      (e.target as HTMLElement).style.boxShadow = "0 0 0 3px rgba(0,87,217,0.1)";
                    }}
                    onBlur={e => {
                      (e.target as HTMLElement).style.borderColor = "#E5E7EB";
                      (e.target as HTMLElement).style.boxShadow = "none";
                    }}
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full h-12 rounded-xl font-bold text-white text-sm transition-all duration-200"
                  style={{ background: "#0057D9" }}
                >
                  {isLoading ? "Sending Link..." : "Send Reset Link"}
                </motion.button>
              </form>
            )}

            {/* Back to Login Link */}
            {!isEmailSent && (
              <div className="mt-8 text-center text-sm text-gray-500">
                Remember your password?{" "}
                <Link
                  to="/login"
                  className="text-[#0057D9] font-bold hover:text-[#0047B3] transition-colors"
                >
                  Sign in
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
