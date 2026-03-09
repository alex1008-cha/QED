/*
  Design: Deep Ocean Elegance
  CTA: Dual CTA for students (free trial) and franchisees (consultation)
*/
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { ArrowRight, Phone, Mail, MapPin, GraduationCap, Building2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function CTASection() {
  const { ref, isInView } = useInView(0.1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    type: "student",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("상담 신청이 완료되었습니다. 빠른 시일 내에 연락드리겠습니다.");
    setFormData({ name: "", phone: "", type: "student", message: "" });
  };

  return (
    <>
      {/* Franchise CTA Banner */}
      <section id="franchise-cta" className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#142D4A] via-[#0D1D33] to-[#0A1628]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM1QjhEQjgiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTMwVjBoLTEydjRoMTJ6TTI0IDI0aDEydi0ySDI0djJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

        <div ref={ref} className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B8963E]/20 bg-[#B8963E]/5 mb-6">
                  <span className="text-sm text-[#B8963E]">지금 시작하세요</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                  AI가 가르치는 학원,
                  <br />
                  <span className="text-gradient-gold">QED와 함께 시작하세요</span>
                </h2>
                <p className="text-[#8A9BB5] text-lg mb-10 leading-relaxed">
                  AI와 함께 수학을 자기주도로 학습하는 경험,
                  <br />
                  1주일 무료 체험으로 직접 느껴보세요.
                </p>
              </motion.div>

              {/* Dual CTA Cards */}
              <div className="space-y-4 mb-10">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="glass-card rounded-xl p-6 flex items-center gap-5 hover:border-[#5B8DB8]/30 transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#5B8DB8]/20 to-[#4ECDC4]/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-7 h-7 text-[#5B8DB8]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">학생 / 학부모</h3>
                    <p className="text-sm text-[#8A9BB5]">
                      AI가 직접 가르치는 수학 자기주도학습을 1주일 무료로 체험하세요.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="glass-card rounded-xl p-6 flex items-center gap-5 hover:border-[#B8963E]/30 transition-all duration-500"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#B8963E]/20 to-[#D4B275]/10 flex items-center justify-center shrink-0">
                    <Building2 className="w-7 h-7 text-[#B8963E]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">가맹 창업 희망자</h3>
                    <p className="text-sm text-[#8A9BB5]">
                      AI가 수업하고, 츄잉이 운영하는 새로운 학원 사업을 시작하세요.
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 text-[#8A9BB5]">
                  <Phone className="w-4 h-4 text-[#5B8DB8]" />
                  <span className="text-sm">전화번호 준비중</span>
                </div>
                <div className="flex items-center gap-3 text-[#8A9BB5]">
                  <Mail className="w-4 h-4 text-[#5B8DB8]" />
                  <span className="text-sm">QED@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-[#8A9BB5]">
                  <MapPin className="w-4 h-4 text-[#5B8DB8]" />
                  <span className="text-sm">서울특별시 강남구 테헤란로 QED타워</span>
                </div>
                <a
                  href="https://pf.kakao.com/_xQEDAcademy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 px-5 py-3 rounded-xl bg-[#5B8DB8]/15 border border-[#5B8DB8]/30 text-[#5B8DB8] font-semibold text-sm hover:bg-[#5B8DB8]/25 hover:border-[#5B8DB8]/50 transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                  카카오톡 채널 상담
                </a>
              </motion.div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              id="contact"
            >
              <div className="glass-card rounded-2xl p-8 lg:p-10 border border-[#B8963E]/20">
                <h3 className="text-2xl font-bold text-white mb-2">상담 신청</h3>
                <p className="text-sm text-[#8A9BB5] mb-8">
                  아래 정보를 입력해 주시면 빠르게 연락드리겠습니다.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Type selector */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: "student" })}
                      className={`py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                        formData.type === "student"
                          ? "bg-[#5B8DB8]/20 border border-[#5B8DB8]/50 text-[#5B8DB8]"
                          : "bg-[#1E3A5F]/20 border border-[#1E3A5F]/30 text-[#8A9BB5] hover:border-[#5B8DB8]/30"
                      }`}
                    >
                      무료 체험
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: "franchise" })}
                      className={`py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                        formData.type === "franchise"
                          ? "bg-[#B8963E]/20 border border-[#B8963E]/50 text-[#B8963E]"
                          : "bg-[#1E3A5F]/20 border border-[#1E3A5F]/30 text-[#8A9BB5] hover:border-[#B8963E]/30"
                      }`}
                    >
                      가맹 상담
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm text-[#8A9BB5] mb-2">이름</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="이름을 입력해 주세요"
                      className="w-full px-4 py-3 rounded-xl bg-[#0A1628]/60 border border-[#1E3A5F]/50 text-white placeholder:text-[#5A6B80] focus:border-[#5B8DB8]/50 focus:outline-none transition-colors text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[#8A9BB5] mb-2">연락처</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="010-0000-0000"
                      className="w-full px-4 py-3 rounded-xl bg-[#0A1628]/60 border border-[#1E3A5F]/50 text-white placeholder:text-[#5A6B80] focus:border-[#5B8DB8]/50 focus:outline-none transition-colors text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[#8A9BB5] mb-2">문의 내용</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="문의 내용을 입력해 주세요"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-[#0A1628]/60 border border-[#1E3A5F]/50 text-white placeholder:text-[#5A6B80] focus:border-[#5B8DB8]/50 focus:outline-none transition-colors text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-gold py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2 group"
                  >
                    {formData.type === "student" ? "무료 체험 신청" : "가맹 상담 신청"}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <p className="text-xs text-[#5A6B80] text-center">
                    개인정보는 상담 목적으로만 사용되며, 상담 완료 후 파기됩니다.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
