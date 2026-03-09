/*
  Design: Deep Ocean Elegance
  Process: Franchise application process steps
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { MessageSquare, Search, FileCheck, Hammer, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    title: "상담 신청",
    desc: "온라인 또는 전화로 가맹 상담을 신청합니다.",
  },
  {
    icon: Search,
    title: "상권 분석",
    desc: "빅데이터 기반으로 최적의 입지를 분석합니다.",
  },
  {
    icon: FileCheck,
    title: "계약 체결",
    desc: "지역 독점권 계약 및 사업 조건을 확정합니다.",
  },
  {
    icon: Hammer,
    title: "인테리어 · 교육",
    desc: "표준 인테리어 시공과 AI 시스템·츄잉 ERP 운영 교육을 진행합니다.",
  },
  {
    icon: Rocket,
    title: "오픈 · 운영",
    desc: "그랜드 오픈 후 본사의 지속적인 운영 지원을 받습니다.",
  },
];

export default function ProcessSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#101E32] to-[#0A1628]" />

      <div ref={ref} className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B8963E]/20 bg-[#B8963E]/5 mb-6"
          >
            <span className="text-sm text-[#B8963E]">가맹 절차</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6"
          >
            간편한 5단계로
            <br />
            <span className="text-gradient-gold">성공적인 시작</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#5B8DB8]/30 via-[#B8963E]/30 to-[#5B8DB8]/30" />

            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="relative text-center"
              >
                {/* Step circle */}
                <div className="relative z-10 w-24 h-24 mx-auto mb-5 rounded-2xl glass-card flex flex-col items-center justify-center hover:border-[#B8963E]/30 transition-all duration-500 group">
                  <step.icon className="w-8 h-8 text-[#5B8DB8] group-hover:text-[#B8963E] transition-colors duration-300" />
                  <span className="text-[10px] text-[#B8963E] font-bold font-[Space_Grotesk] mt-1">
                    STEP {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs text-[#8A9BB5] leading-relaxed px-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
