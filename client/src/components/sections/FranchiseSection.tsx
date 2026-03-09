/*
  Design: Deep Ocean Elegance
  Franchise: Business model - AI 자기주도학습 + 수학 전문 강조
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import {
  TrendingUp,
  Shield,
  MapPin,
  Headphones,
  DollarSign,
  Clock,
  Building2,
  ArrowRight,
  Bot,
} from "lucide-react";

const INTERIOR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663367452340/ZxKWKUz9eb8vciobRs7efd/franchise-interior-eGR2bsZgK48NckB9ajLkS7.webp";
const PARTNER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663367452340/ZxKWKUz9eb8vciobRs7efd/partner-success-UWg4s9bxPVQzxVULi6dzi2.webp";

const benefits = [
  {
    icon: Bot,
    title: "AI가 수업, 인건비 절감",
    desc: "AI가 학생을 직접 가르치므로 강사 인건비가 대폭 절감됩니다. 원장님은 학원 관리에만 집중하세요.",
  },
  {
    icon: Shield,
    title: "지역 독점권 보장",
    desc: "지사별 독점 영업 구역을 보장하여 안정적인 사업 기반을 제공합니다.",
  },
  {
    icon: Headphones,
    title: "본사 전담 지원",
    desc: "운영·마케팅·교육 전 분야에 걸친 1:1 전담 매니저 지원 시스템.",
  },
  {
    icon: MapPin,
    title: "입지 분석 지원",
    desc: "빅데이터 기반 상권 분석으로 최적의 입지를 선정해 드립니다.",
  },
];

const revenueData = [
  { label: "월 매출 (30명 기준)", value: "2,500만원~", icon: DollarSign },
  { label: "월 순수익", value: "최대 1,900만원", icon: TrendingUp },
  { label: "손익분기점", value: "6~9개월", icon: Clock },
  { label: "현재 가맹점", value: "50+", icon: Building2 },
];

export default function FranchiseSection() {
  const { ref, isInView } = useInView(0.05);
  const { ref: revenueRef, isInView: revenueInView } = useInView(0.1);

  return (
    <section id="franchise" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0D1D33] to-[#0A1628]" />
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[#B8963E]/5 rounded-full blur-3xl" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B8963E]/20 bg-[#B8963E]/5 mb-6"
          >
            <span className="text-sm text-[#B8963E]">가맹 안내</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6"
          >
            AI가 가르치는 학원,
            <br />
            <span className="text-gradient-gold">학원 시장의 게임체인저</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#8A9BB5] text-lg"
          >
            AI가 수업하고, 츄잉이 운영하는 새로운 오프라인 학습공간.
            <br />
            AX·DX를 완비한 QED OS로 학원 시장의 혁신을 만들어갑니다.
          </motion.p>
        </div>

        {/* Interior Image + Benefits */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -inset-2 bg-gradient-to-br from-[#B8963E]/10 to-[#5B8DB8]/10 rounded-2xl blur-lg" />
            <div className="relative rounded-2xl overflow-hidden border border-[#1E3A5F]/50">
              <img src={INTERIOR_IMG} alt="QED AI 학습센터 인테리어" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/50 to-transparent" />
            </div>
          </motion.div>

          <div className="order-1 lg:order-2 space-y-5">
            {benefits.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex gap-5 glass-card rounded-xl p-5 hover:border-[#B8963E]/30 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#B8963E]/20 to-[#D4B275]/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-[#B8963E]" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-[#8A9BB5] leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Revenue Model */}
        <div ref={revenueRef} className="max-w-5xl mx-auto">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={revenueInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold text-white text-center mb-10"
          >
            수익 구조
          </motion.h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
            {revenueData.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={revenueInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                className="glass-card rounded-xl p-6 text-center hover:border-[#B8963E]/30 transition-all duration-500"
              >
                <div className="w-10 h-10 rounded-lg bg-[#B8963E]/10 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-5 h-5 text-[#B8963E]" />
                </div>
                <div className="text-xl lg:text-2xl font-bold text-gradient-gold font-[Space_Grotesk] mb-1">
                  {item.value}
                </div>
                <div className="text-xs text-[#8A9BB5]">{item.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Partner Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={revenueInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="relative rounded-2xl overflow-hidden border border-[#1E3A5F]/50"
          >
            <img src={PARTNER_IMG} alt="파트너십 성장" className="w-full h-64 lg:h-80 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628]/90 via-[#0A1628]/60 to-transparent flex items-center">
              <div className="p-8 lg:p-12 max-w-lg">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                  AI가 가르치니까, 원장님은 성장에 집중
                </h3>
                <p className="text-[#8A9BB5] mb-6 leading-relaxed">
                  QED ACADEMY는 단순한 프랜차이즈가 아닙니다.
                  AI가 수업을 담당하고, 츄잉이 행정을 처리하니
                  원장님은 학원 성장에만 집중할 수 있습니다.
                </p>
                <a
                  href="https://pf.kakao.com/_xQEDAcademy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-6 py-3 rounded-xl text-sm font-bold inline-flex items-center gap-2 group"
                >
                  가맹 상담 신청
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
