/*
  Design: Deep Ocean Elegance
  Testimonials: Student/parent/franchisee reviews - AI 자기주도학습 강조
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    type: "학부모",
    name: "김○○ 학부모",
    location: "서울 강남점",
    rating: 5,
    text: "6개월 만에 수학 성적이 60점에서 95점으로 올랐어요. AI가 아이 수준에 맞게 문제를 내주니까 아이가 스스로 풀어보고, 이해될 때까지 반복하더라고요. 이해하면 하원하는 시스템이라 아이도 목표의식이 생겼어요.",
    highlight: "수학 60점 → 95점",
  },
  {
    type: "학생",
    name: "이○○ 학생",
    location: "경기 분당점",
    rating: 5,
    text: "카리 덕분에 밤에 모르는 수학 문제가 생겨도 혼자 해결할 수 있어요. 선생님한테 물어보기 부끄러웠던 것도 카리에게는 편하게 물어봐요. AI랑 같이 공부하니까 수학이 재미있어졌어요!",
    highlight: "24시간 AI 튜터 활용",
  },
  {
    type: "가맹점주",
    name: "박○○ 원장",
    location: "인천 송도점",
    rating: 5,
    text: "AI가 수업을 하니까 선생님 인건비 부담이 확 줄었어요. 츄잉으로 출결·결제까지 자동화되니 교육 품질 관리에만 집중할 수 있어요. 오픈 8개월 만에 학생 45명으로 늘었습니다.",
    highlight: "8개월 만에 45명 달성",
  },
  {
    type: "가맹점주",
    name: "최○○ 원장",
    location: "대전 둔산점",
    rating: 5,
    text: "학부모 상담 때 AI 학습 데이터를 보여주면 신뢰가 확 올라갑니다. '이해하면 하원'이라는 컨셉이 학부모들에게 큰 호응을 얻고 있어요. 재등록률이 90%를 넘습니다.",
    highlight: "재등록률 90% 이상",
  },
];

export default function TestimonialsSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="testimonials" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628] via-[#0D1D33] to-[#0A1628]" />

      <div ref={ref} className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#5B8DB8]/20 bg-[#5B8DB8]/5 mb-6"
          >
            <span className="text-sm text-[#5B8DB8]">성공 사례</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6"
          >
            QED와 함께한
            <br />
            <span className="text-gradient-blue">생생한 이야기</span>
          </motion.h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
              className="glass-card rounded-2xl p-7 hover:border-[#5B8DB8]/30 transition-all duration-500 relative group"
            >
              <Quote className="w-8 h-8 text-[#5B8DB8]/20 absolute top-6 right-6" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#B8963E] text-[#B8963E]" />
                ))}
              </div>

              <p className="text-[#C0CCDB] leading-relaxed mb-5 text-sm">
                "{t.text}"
              </p>

              <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#B8963E]/10 border border-[#B8963E]/20 mb-5">
                <span className="text-xs text-[#D4B275] font-medium">{t.highlight}</span>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#1E3A5F]/50">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5B8DB8]/30 to-[#4ECDC4]/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-[#5B8DB8]">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-[#8A9BB5]">
                    {t.type} · {t.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
