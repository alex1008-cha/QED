/*
  Design: Deep Ocean Elegance
  Differentiator: Why QED - AI 자기주도학습 + 이해하면 하원 차별점 강조
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { X, Check } from "lucide-react";

const comparisons = [
  {
    category: "수업 방식",
    traditional: "선생님 1명이 다수 학생에게 동일 강의",
    qed: "AI가 학생 1:1 맞춤 수업 진행",
  },
  {
    category: "학습 주도권",
    traditional: "선생님 주도, 학생은 수동적 수강",
    qed: "학생이 AI와 자기 속도로 자습",
  },
  {
    category: "하원 기준",
    traditional: "정해진 시간에 일괄 하원",
    qed: "AI가 이해 완료를 확인하면 하원",
  },
  {
    category: "질문 대응",
    traditional: "수업 시간에만 가능, 눈치 보임",
    qed: "24시간 AI 튜터 카리에게 자유롭게 질문",
  },
  {
    category: "취약점 분석",
    traditional: "시험 후 수동 분석, 시간 소요",
    qed: "실시간 AI 취약 유형 자동 진단",
  },
  {
    category: "학부모 소통",
    traditional: "월 1회 전화 상담",
    qed: "주간 AI 학습 리포트 자동 발송",
  },
  {
    category: "학원 운영",
    traditional: "수작업 출결·결제·행정 관리",
    qed: "츄잉 ERP로 행정 업무 전체 디지털화",
  },
  {
    category: "데이터 활용",
    traditional: "경험 기반 의사결정",
    qed: "빅데이터 기반 학습 최적화",
  },
];

export default function DifferentiatorSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0D1D33] to-[#0A1628]" />

      <div ref={ref} className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4ECDC4]/20 bg-[#4ECDC4]/5 mb-6"
          >
            <span className="text-sm text-[#4ECDC4]">차별화 포인트</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6"
          >
            기존 학원 vs
            <br />
            <span className="text-gradient-blue">QED ACADEMY</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#8A9BB5] text-lg"
          >
            AI가 직접 가르치고, 학생이 주도하는 학습.
            <br />
            이것이 QED가 만드는 학원의 새로운 기준입니다.
          </motion.p>
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-2xl overflow-hidden border border-[#1E3A5F]/50">
            {/* Header */}
            <div className="grid grid-cols-3 bg-[#142D4A]/60">
              <div className="p-4 lg:p-5 text-sm font-bold text-[#8A9BB5]">항목</div>
              <div className="p-4 lg:p-5 text-sm font-bold text-[#8A9BB5] text-center border-l border-[#1E3A5F]/30">
                기존 학원
              </div>
              <div className="p-4 lg:p-5 text-sm font-bold text-[#B8963E] text-center border-l border-[#1E3A5F]/30">
                QED ACADEMY
              </div>
            </div>

            {/* Rows */}
            {comparisons.map((item, i) => (
              <div
                key={item.category}
                className={`grid grid-cols-3 ${
                  i % 2 === 0 ? "bg-[#0A1628]/40" : "bg-[#0D1D33]/40"
                } hover:bg-[#142D4A]/30 transition-colors duration-300`}
              >
                <div className="p-4 lg:p-5 text-sm font-semibold text-white border-t border-[#1E3A5F]/20">
                  {item.category}
                </div>
                <div className="p-4 lg:p-5 text-sm text-[#6B7C90] border-t border-l border-[#1E3A5F]/20 flex items-center gap-2">
                  <X className="w-4 h-4 text-red-400/60 shrink-0" />
                  <span>{item.traditional}</span>
                </div>
                <div className="p-4 lg:p-5 text-sm text-[#C0CCDB] border-t border-l border-[#1E3A5F]/20 flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#4ECDC4] shrink-0" />
                  <span>{item.qed}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
