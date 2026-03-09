/*
  Design: Deep Ocean Elegance
  Hero: Full-screen with flowing background, asymmetric layout
  Concept: AI가 가르치고, 이해되면 하원 / 학생이 AI와 자기주도 자습
*/
import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import { ArrowRight, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663367452340/ZxKWKUz9eb8vciobRs7efd/hero-bg-KtNA72aJFBGxHicdy4gRfP.webp";
const DASHBOARD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663367452340/ZxKWKUz9eb8vciobRs7efd/solution-dashboard-6edFGpcn467T6zMN3GnNHY.webp";

const stats = [
  { value: 10000, suffix: "+", label: "누적 학생" },
  { value: 25, suffix: "%", label: "성적 향상" },
  { value: 50, suffix: "+", label: "가맹점" },
  { value: 92, suffix: "%", label: "만족도" },
];

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [started, setStarted] = useState(false);
  const count = useCountUp(value, 2000, started);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="text-center">
      <div className="text-2xl md:text-3xl font-bold text-white font-[Space_Grotesk]">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs md:text-sm text-[#8A9BB5] mt-1">{label}</div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/40 via-[#0A1628]/60 to-[#0A1628]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#B8963E]/30 bg-[#B8963E]/10 mb-6"
            >
              <Sparkles className="w-4 h-4 text-[#B8963E]" />
              <span className="text-sm text-[#D4B275] font-medium">
                AI가 직접 가르치는 학원
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
            >
              <span className="text-white">AI가 가르치고,</span>
              <br />
              <span className="text-white">이해하면 하원.</span>
              <br />
              <span className="text-gradient-gold">학습의 새로운 기준</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-[#8A9BB5] mb-8 max-w-lg leading-relaxed"
            >
              학생이 AI와 함께 자신의 속도로 자습하고,
              <br />
              완전히 이해한 학생만 하원하는 새로운 학원.
              <br />
              <span className="text-[#5B8DB8]">하와이매쓰 · 하와이클래쓰 · 카리 · 츄잉</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <a
                href="#contact"
                className="btn-gold px-8 py-4 rounded-xl text-base font-bold inline-flex items-center gap-2 group"
              >
                무료 체험 신청
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://pf.kakao.com/_xQEDAcademy"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl text-base font-semibold text-white border border-[#5B8DB8]/40 hover:border-[#5B8DB8]/80 hover:bg-[#5B8DB8]/10 transition-all duration-300 inline-flex items-center gap-2"
              >
                가맹 상담 신청
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-4 gap-4 lg:gap-6"
            >
              {stats.map((stat) => (
                <StatItem key={stat.label} {...stat} />
              ))}
            </motion.div>
          </div>

          {/* Right: Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#5B8DB8]/20 to-[#B8963E]/20 rounded-2xl blur-xl" />
              <div className="relative glass-card rounded-2xl overflow-hidden">
                <img src={DASHBOARD_IMG} alt="QED AI 학습 대시보드" className="w-full h-auto" />
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass-card rounded-xl px-4 py-3 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4ECDC4] to-[#5B8DB8] flex items-center justify-center text-white text-xs font-bold">
                  AI
                </div>
                <div>
                  <div className="text-xs text-[#8A9BB5]">AI가 직접 수업</div>
                  <div className="text-sm font-bold text-white">이해하면 하원</div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-4 glass-card rounded-xl px-4 py-3"
              >
                <div className="text-xs text-[#8A9BB5]">평균 성적 향상</div>
                <div className="text-xl font-bold text-gradient-gold font-[Space_Grotesk]">+25%</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#8A9BB5]"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#5B8DB8] to-transparent" />
      </motion.div>
    </section>
  );
}
