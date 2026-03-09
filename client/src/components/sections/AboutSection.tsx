/*
  Design: Deep Ocean Elegance
  About: Brand story with sparkle timeline, alternating layout
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Award, Users, TrendingUp, Lightbulb, Trophy, Star } from "lucide-react";
import { useState } from "react";

const AI_LEARNING_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663367452340/ZxKWKUz9eb8vciobRs7efd/ai-learning-RRWa4uk6rsGJWPjkLLJuuc.webp";

const historyData = [
  {
    year: "2025",
    items: [
      { text: "서울특별시장 표창 (교육 격차 해소 유공)", highlight: true },
      { text: "글로벌 기업 협업 프로그램 구글 창구 7기 선정", highlight: true },
      { text: "인천 라이즈업 5기 선정", highlight: false },
      { text: "제 10회 에듀테크 비즈니스모델 공모전 대상 수상", highlight: true },
      { text: "23개 공교육 기관, 수능 수학 시범 도입", highlight: false },
      { text: "TIPS 창업 사업화 선정", highlight: true },
      { text: "광주광역시 인공지능 산업 생태계 조성 MOU 체결", highlight: false },
    ],
  },
  {
    year: "2024",
    items: [
      { text: "(주)김샘교육 MOU 체결", highlight: false },
      { text: "중기부 팁스(TIPS) 선정", highlight: true },
      { text: "시드팁스(SeedTips) 최우수 기업 선정", highlight: true },
      { text: "'초기창업패키지' 선정", highlight: false },
      { text: "신용보증기금 리틀펭귄 선정", highlight: false },
      { text: "대한민국 혁신기업 에듀테크 분야 대상 수상", highlight: true },
    ],
  },
  {
    year: "2023",
    items: [
      { text: "청년창업사관학교 13기 선정", highlight: false },
      { text: "인천교육청 에듀테크 실증 기업 및 우수기업 선정", highlight: true },
      { text: "중소기업벤처부 Seed-Tips 선정", highlight: true },
      { text: "제8회 에듀테크 비즈니스 공모전 우수상 (협회장상) 수상", highlight: true },
      { text: "서울 창업 센터 '기술 창업 경진대회' 장려상 수상", highlight: false },
      { text: "소셜벤처기업인증", highlight: false },
      { text: "초기창업기업지원사업 MAP 2기 선정", highlight: false },
      { text: "성곽밸리 IR 피칭대회 최우수상 선정", highlight: true },
    ],
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "AI가 직접 가르치는 수학",
    desc: "AI가 학생 한 명 한 명에게 맞춤형 수학 수업을 진행합니다.",
  },
  {
    icon: Users,
    title: "학부모 실시간 리포트",
    desc: "자녀의 수학 학습 현황을 언제든 앱으로 확인할 수 있습니다.",
  },
  {
    icon: TrendingUp,
    title: "츄잉 ERP로 운영 자동화",
    desc: "출결·결제·행정 업무를 츄잉이 전체 디지털화합니다.",
  },
  {
    icon: Award,
    title: "검증된 수익 모델",
    desc: "월 순수익 최대 1,900만원, 손익분기 6~9개월 달성.",
  },
];

function SparkleParticle({ delay, x, y, size }: { delay: number; x: string; y: string; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: "radial-gradient(circle, #D4B275 0%, transparent 70%)",
        boxShadow: `0 0 ${size * 2}px ${size}px rgba(212, 178, 117, 0.3)`,
      }}
      animate={{
        opacity: [0, 0.8, 0],
        scale: [0.3, 1.5, 0.3],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function AboutSection() {
  const { ref: sectionRef, isInView } = useInView(0.05);
  const { ref: timelineRef, isInView: timelineInView } = useInView(0.05);
  const [activeYear, setActiveYear] = useState("2025");

  const activeData = historyData.find((d) => d.year === activeYear);

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0D1D33] to-[#0A1628]" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div ref={sectionRef} className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#5B8DB8]/20 bg-[#5B8DB8]/5 mb-6"
          >
            <span className="text-sm text-[#5B8DB8]">QED ACADEMY 소개</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight"
          >
            AI가 직접 가르치고,
            <br />
            <span className="text-gradient-gold">이해하면 하원하는 학원</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#8A9BB5] text-lg leading-relaxed"
          >
            QED ACADEMY는 AI가 학생을 직접 가르치는 수학 전문 AI 학습센터입니다.
            학생이 AI와 함께 자신의 속도로 수학을 학습하고, 완전히 이해하면 하원합니다.
          </motion.p>
        </div>

        {/* Image + Values Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-2 bg-gradient-to-br from-[#5B8DB8]/10 to-[#B8963E]/10 rounded-2xl blur-lg" />
            <div className="relative rounded-2xl overflow-hidden border border-[#1E3A5F]/50">
              <img src={AI_LEARNING_IMG} alt="AI 학습 개념" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 to-transparent" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card shimmer-effect rounded-xl p-6 group hover:border-[#5B8DB8]/30 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#5B8DB8]/20 to-[#4ECDC4]/10 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-[#5B8DB8]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#8A9BB5] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== History / Timeline Section ===== */}
        <div ref={timelineRef} className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B8963E]/20 bg-[#B8963E]/5 mb-5">
              <Trophy className="w-4 h-4 text-[#B8963E]" />
              <span className="text-sm text-[#B8963E]">주요 연혁</span>
            </div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-white">
              끊임없는 <span className="text-gradient-gold">성장과 혁신</span>
            </h3>
          </motion.div>

          {/* Year Tab Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex justify-center gap-3 mb-10"
          >
            {historyData.map((d) => (
              <button
                key={d.year}
                onClick={() => setActiveYear(d.year)}
                className={`relative px-6 py-3 rounded-xl text-lg font-bold font-[Space_Grotesk] transition-all duration-300 ${
                  activeYear === d.year
                    ? "text-[#0A1628] shadow-lg shadow-[#B8963E]/25"
                    : "text-[#5A6B80] hover:text-[#8A9BB5] border border-[#1E3A5F]/40 hover:border-[#5B8DB8]/30 bg-transparent"
                }`}
              >
                {activeYear === d.year && (
                  <motion.div
                    layoutId="yearTab"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#B8963E] to-[#D4B275]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{d.year}</span>
              </button>
            ))}
          </motion.div>

          {/* Timeline Card with sparkles */}
          <motion.div
            key={activeYear}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            {/* Sparkle particles */}
            <div className="absolute -inset-6 pointer-events-none overflow-hidden">
              <SparkleParticle delay={0} x="3%" y="8%" size={3} />
              <SparkleParticle delay={0.5} x="95%" y="12%" size={4} />
              <SparkleParticle delay={1.0} x="12%" y="88%" size={3} />
              <SparkleParticle delay={1.5} x="90%" y="82%" size={4} />
              <SparkleParticle delay={0.3} x="50%" y="3%" size={3} />
              <SparkleParticle delay={1.8} x="35%" y="95%" size={3} />
              <SparkleParticle delay={0.7} x="78%" y="45%" size={3} />
              <SparkleParticle delay={1.3} x="6%" y="50%" size={4} />
              <SparkleParticle delay={2.2} x="60%" y="90%" size={3} />
              <SparkleParticle delay={0.9} x="20%" y="30%" size={3} />
            </div>

            {/* Outer glow border */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-[#B8963E]/25 via-[#D4B275]/8 to-[#5B8DB8]/15 blur-[1px]" />

            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden border border-[#B8963E]/15 bg-gradient-to-br from-[#0D1D33]/95 via-[#0A1628] to-[#101E30]/95 backdrop-blur-xl">
              {/* Header */}
              <div className="px-8 py-5 border-b border-[#B8963E]/10 bg-gradient-to-r from-[#B8963E]/5 to-transparent flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#B8963E] to-[#D4B275] flex items-center justify-center shadow-lg shadow-[#B8963E]/20">
                  <span className="text-[#0A1628] font-bold font-[Space_Grotesk] text-sm">{activeYear}</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{activeYear}년 주요 성과</h4>
                  <p className="text-xs text-[#5A6B80]">{activeData?.items.length}건의 성과</p>
                </div>
              </div>

              {/* Items grid */}
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-3">
                  {activeData?.items.map((item, i) => (
                    <motion.div
                      key={item.text}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.06 }}
                      className={`group relative flex items-start gap-3 p-4 rounded-xl transition-all duration-300 ${
                        item.highlight
                          ? "bg-gradient-to-r from-[#B8963E]/8 to-transparent border border-[#B8963E]/15 hover:border-[#B8963E]/30"
                          : "bg-[#0D1D33]/50 border border-[#1E3A5F]/20 hover:border-[#5B8DB8]/20"
                      }`}
                    >
                      {/* Icon */}
                      <div className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                        item.highlight
                          ? "bg-gradient-to-br from-[#B8963E]/30 to-[#D4B275]/20"
                          : "bg-[#1E3A5F]/30"
                      }`}>
                        {item.highlight ? (
                          <Star className="w-3 h-3 text-[#D4B275]" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-[#5B8DB8]" />
                        )}
                      </div>

                      {/* Text */}
                      <span className={`text-sm leading-relaxed ${
                        item.highlight ? "text-[#E8EDF2] font-medium" : "text-[#8A9BB5]"
                      }`}>
                        {item.text}
                      </span>

                      {/* Highlight shimmer */}
                      {item.highlight && (
                        <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                          <motion.div
                            className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-[#B8963E]/5 to-transparent"
                            animate={{ left: ["-100%", "200%"] }}
                            transition={{ duration: 4, delay: i * 0.3, repeat: Infinity, ease: "linear" }}
                          />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
