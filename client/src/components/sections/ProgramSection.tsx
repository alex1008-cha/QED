/*
  Design: Deep Ocean Elegance
  Program: 5-step AI learning loop + AI 자기주도학습 컨셉 강조
  핵심: AI가 가르치고, 이해하면 하원
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Target, BarChart3, Repeat, BookCheck, GraduationCap, Bot, BrainCircuit, LogOut } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Target,
    title: "AI 진단 평가",
    desc: "AI가 학생의 수학 수준과 취약 유형을 정밀하게 분석합니다.",
    color: "#5B8DB8",
  },
  {
    step: "02",
    icon: BookCheck,
    title: "맞춤 커리큘럼",
    desc: "진단 결과를 기반으로 학생별 개인화된 수학 학습 경로를 설계합니다.",
    color: "#4ECDC4",
  },
  {
    step: "03",
    icon: Repeat,
    title: "AI와 자기주도 학습",
    desc: "학생이 AI와 함께 자신의 속도로 수학 문제를 풀며 자습합니다.",
    color: "#B8963E",
  },
  {
    step: "04",
    icon: BarChart3,
    title: "실시간 이해도 분석",
    desc: "AI가 학습 데이터를 실시간 분석하여 이해 완료 여부를 판단합니다.",
    color: "#D4B275",
  },
  {
    step: "05",
    icon: GraduationCap,
    title: "이해 완료 → 하원",
    desc: "AI가 완전 이해를 확인하면 하원. 체계적 루프로 성적이 향상됩니다.",
    color: "#5B8DB8",
  },
];

const aiFeatures = [
  {
    icon: Bot,
    title: "AI가 직접 가르칩니다",
    desc: "선생님 대신 AI가 학생 한 명 한 명에게 맞춤형 수업을 진행합니다. 학생은 자신의 속도로 AI와 함께 수학을 학습합니다.",
    color: "#5B8DB8",
  },
  {
    icon: BrainCircuit,
    title: "학생이 주도하는 자습",
    desc: "학생이 AI와 대화하며 자기 방식으로 문제를 풀어갑니다. 모르는 문제는 카리에게 즉시 질문하고, 이해될 때까지 반복합니다.",
    color: "#4ECDC4",
  },
  {
    icon: LogOut,
    title: "이해하면 하원",
    desc: "AI가 학생의 이해도를 실시간으로 분석합니다. 오늘의 학습 목표를 완전히 이해했다고 판단되면, 학생은 하원할 수 있습니다.",
    color: "#B8963E",
  },
];

const targets = [
  {
    title: "초등학생",
    grade: "초1 ~ 초6",
    desc: "수학적 사고력과 학습 습관을 동시에 형성하는 AI 맞춤 기초 수학 과정",
    highlight: "AI 맞춤 기초 수학",
  },
  {
    title: "중학생",
    grade: "중1 ~ 중3",
    desc: "내신 대비와 취약 유형 집중 공략으로 수학 상위권 도약",
    highlight: "AI 취약 유형 집중 공략",
  },
  {
    title: "고등학생",
    grade: "고1 ~ 고3",
    desc: "수능·내신 수학 병행 전략과 AI 기반 효율적 학습 관리",
    highlight: "24시간 AI 튜터 카리",
  },
];

export default function ProgramSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="program" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#101E32] to-[#0A1628]" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B8963E]/20 bg-[#B8963E]/5 mb-6"
          >
            <span className="text-sm text-[#B8963E]">학습 프로그램</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6"
          >
            AI와 함께하는 자기주도학습
            <br />
            <span className="text-gradient-gold">이해하면 하원</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#8A9BB5] text-lg max-w-2xl mx-auto"
          >
            학생이 AI와 함께 자신의 방식으로 수학을 학습하고,
            <br className="hidden md:block" />
            AI가 이해 완료를 확인하면 하원하는 새로운 학습 시스템
          </motion.p>
        </div>

        {/* AI Core Features - 3 cards */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="grid md:grid-cols-3 gap-6">
            {aiFeatures.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="glass-card rounded-2xl p-7 text-center hover:border-[rgba(91,141,184,0.3)] transition-all duration-500 group"
              >
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-5 flex items-center justify-center"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <item.icon className="w-8 h-8" style={{ color: item.color }} />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{item.title}</h3>
                <p className="text-sm text-[#8A9BB5] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5-Step Loop */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-2xl font-bold text-white text-center mb-10"
        >
          5단계 AI 학습 루프
        </motion.h3>
        <div className="max-w-5xl mx-auto mb-24">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                className="relative group"
              >
                <div className="glass-card rounded-xl p-6 text-center h-full hover:border-[rgba(91,141,184,0.3)] transition-all duration-500">
                  <div
                    className="text-4xl font-bold font-[Space_Grotesk] mb-4 opacity-20"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </div>
                  <div
                    className="w-12 h-12 rounded-lg mx-auto mb-4 flex items-center justify-center"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-[#8A9BB5] leading-relaxed">{item.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-[2px] bg-gradient-to-r from-[#5B8DB8]/40 to-transparent z-10" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Target Audience */}
        <div className="max-w-4xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-2xl font-bold text-white text-center mb-10"
          >
            대상별 맞춤 수학 프로그램
          </motion.h3>
          <div className="grid md:grid-cols-3 gap-6">
            {targets.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                className="glass-card rounded-xl p-6 text-center hover:border-[#B8963E]/30 transition-all duration-500"
              >
                <div className="text-sm text-[#B8963E] font-bold mb-2 font-[Space_Grotesk]">
                  {t.grade}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{t.title}</h4>
                <p className="text-sm text-[#8A9BB5] mb-4 leading-relaxed">{t.desc}</p>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#5B8DB8]/10 border border-[#5B8DB8]/20">
                  <span className="text-xs text-[#5B8DB8] font-medium">{t.highlight}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
