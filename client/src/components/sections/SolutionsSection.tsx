/*
  Design: Deep Ocean Elegance
  Solutions: 4 AI solutions - 수학 전문, AI 자기주도학습 강조
  카리 = AI 튜터, 츄잉 = 학원용 ERP 솔루션
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Brain, BookOpen, MessageCircle, ClipboardList, ArrowRight, Check } from "lucide-react";

const solutions = [
  {
    icon: Brain,
    name: "하와이매쓰",
    tagline: "AI 수학 자기주도학습 솔루션",
    color: "from-[#5B8DB8] to-[#4ECDC4]",
    borderColor: "border-[#5B8DB8]/20 hover:border-[#5B8DB8]/40",
    features: [
      "AI가 학생 수준을 진단하고 맞춤 문제를 출제",
      "학생이 자기 속도로 풀고, AI가 실시간 피드백",
      "이해 완료 시 AI가 판단하여 하원 승인",
      "학부모에게 학습 리포트 자동 발송",
    ],
    description:
      "학생이 AI와 1:1로 수학을 학습하는 자기주도학습 솔루션입니다. AI가 취약 유형을 정밀 진단하고, 학생 수준에 맞는 문제를 제공합니다. 학생이 완전히 이해했다고 AI가 판단하면 하원할 수 있는 새로운 학습 방식입니다.",
  },
  {
    icon: BookOpen,
    name: "하와이클래쓰",
    tagline: "AI 수학 영상 강의 플랫폼",
    color: "from-[#B8963E] to-[#D4B275]",
    borderColor: "border-[#B8963E]/20 hover:border-[#B8963E]/40",
    features: [
      "교과서 기반 수학 영상 강의 제공",
      "AI가 학생별 취약 단원을 분석하여 강의 추천",
      "영상 강의 + AI 문제풀이 병행 학습",
      "내신·수능 대비 수학 집중 커리큘럼",
    ],
    description:
      "수학 영상 강의와 AI 문제풀이를 결합한 학습 플랫폼입니다. 교과서 진도에 맞춘 체계적인 수학 강의와 AI 기반 취약점 분석으로 효율적인 수학 성적 향상을 지원합니다.",
  },
  {
    icon: MessageCircle,
    name: "카리",
    tagline: "24시간 AI 수학 튜터",
    color: "from-[#4ECDC4] to-[#5B8DB8]",
    borderColor: "border-[#4ECDC4]/20 hover:border-[#4ECDC4]/40",
    features: [
      "24시간 언제든 수학 질문에 즉시 응답",
      "사진 촬영으로 문제 인식 후 단계별 풀이",
      "학생 수준에 맞는 눈높이 해설 제공",
      "학습 이력 기반 맞춤형 추가 문제 추천",
    ],
    description:
      "모르는 수학 문제가 생겼을 때 언제든 물어볼 수 있는 AI 튜터입니다. 사진을 찍으면 문제를 인식하고, 학생이 이해할 수 있는 수준으로 단계별 풀이 과정을 제공합니다. 선생님에게 물어보기 어려운 문제도 카리에게는 편하게 질문할 수 있습니다.",
  },
  {
    icon: ClipboardList,
    name: "츄잉",
    tagline: "학원용 ERP 솔루션",
    color: "from-[#D4B275] to-[#B8963E]",
    borderColor: "border-[#D4B275]/20 hover:border-[#D4B275]/40",
    features: [
      "출결 관리 자동화 (QR·NFC 체크인)",
      "수강료 결제·정산 원클릭 처리",
      "학생·학부모 관리 및 상담 이력 통합",
      "학원 행정 업무 전체 디지털화",
    ],
    description:
      "학원에서 이루어지는 모든 행정 업무를 디지털화하는 ERP 솔루션입니다. 출결 관리와 수강료 결제를 핵심으로, 학생 관리·학부모 소통·정산·일정 관리까지 학원 운영에 필요한 모든 것을 하나의 시스템으로 통합합니다.",
  },
];

export default function SolutionsSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="solutions" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0D1D33] to-[#0A1628]" />

      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#5B8DB8]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#B8963E]/5 rounded-full blur-3xl" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4ECDC4]/20 bg-[#4ECDC4]/5 mb-6"
          >
            <span className="text-sm text-[#4ECDC4]">QED OS — 4대 솔루션</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6"
          >
            AI가 가르치고, 운영까지
            <br />
            <span className="text-gradient-blue">하나의 OS로 완성</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#8A9BB5] text-lg"
          >
            AX(AI Transformation) + DX(Digital Transformation)를 완비한
            <br />
            수학 전문 AI 학습센터 통합 운영 시스템
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className={`glass-card shimmer-effect rounded-2xl p-8 border ${sol.borderColor} transition-all duration-500 group`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${sol.color} flex items-center justify-center shadow-lg`}>
                    <sol.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{sol.name}</h3>
                    <p className="text-sm text-[#8A9BB5]">{sol.tagline}</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#5B8DB8] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
              </div>

              {/* Description */}
              <p className="text-[#8A9BB5] text-sm leading-relaxed mb-6">
                {sol.description}
              </p>

              {/* Features */}
              <div className="space-y-3">
                {sol.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${sol.color} flex items-center justify-center shrink-0 mt-0.5`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-[#C0CCDB]">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
