/*
  Design: Deep Ocean Elegance
  Footer: Minimal, dark, with brand info and links
*/
import { Mail, MessageCircle } from "lucide-react";

const footerLinks = {
  학습: ["AI 수학 자기주도학습", "하와이매쓰", "하와이클래쓰", "카리 (AI 튜터)", "츄잉 (학원 ERP)"],
  가맹: [
    { label: "비즈니스 모델", href: "#franchise" },
    { label: "창업 비용", href: "#franchise" },
    { label: "가맹 상담 신청", href: "https://pf.kakao.com/_xQEDAcademy", external: true },
    { label: "설명회 일정", href: "#contact" },
  ],
  회사: ["브랜드 스토리", "회사 소개", "공지사항", "FAQ"],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#070E1A] border-t border-[#1E3A5F]/30">
      <div className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B8963E] to-[#D4B275] flex items-center justify-center font-bold text-[#0A1628] text-sm font-[Space_Grotesk]">
                Q
              </div>
              <span className="text-lg font-bold text-white font-[Space_Grotesk] tracking-wider">
                QED
              </span>
            </div>
            <p className="text-sm text-[#5A6B80] leading-relaxed mb-4">
              AI가 가르치고, 이해하면 하원.
              <br />
              수학 전문 AI 학습센터
            </p>
            <div className="space-y-2">
              <a
                href="mailto:QED@gmail.com"
                className="flex items-center gap-2 text-xs text-[#5A6B80] hover:text-[#5B8DB8] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                QED@gmail.com
              </a>
              <a
                href="https://pf.kakao.com/_xQEDAcademy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-[#5A6B80] hover:text-[#5B8DB8] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                카카오톡 채널 상담
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold text-[#8A9BB5] mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => {
                  const isObject = typeof link === "object" && link !== null;
                  const label = isObject ? link.label : link;
                  const href = isObject ? link.href : "#";
                  const isExternal = isObject && link.external;

                  return (
                    <li key={label}>
                      <a
                        href={href}
                        className="text-sm text-[#5A6B80] hover:text-[#5B8DB8] transition-colors duration-300"
                        {...(isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        {...(!isExternal && href === "#"
                          ? { onClick: (e: React.MouseEvent) => e.preventDefault() }
                          : {})}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-[#1E3A5F]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-[#3A4B60] text-center md:text-left">
            <p>주식회사 QED | 대표: 박종화 | 사업자등록번호: 준비중</p>
            <p className="mt-1">서울특별시 강남구 테헤란로 QED타워 | TEL: 준비중 | E-mail: QED@gmail.com</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs text-[#5A6B80] hover:text-[#8A9BB5] transition-colors" onClick={(e) => e.preventDefault()}>
              개인정보처리방침
            </a>
            <span className="text-[#1E3A5F]">|</span>
            <a href="#" className="text-xs text-[#5A6B80] hover:text-[#8A9BB5] transition-colors" onClick={(e) => e.preventDefault()}>
              이용약관
            </a>
          </div>
        </div>
        <div className="text-center mt-6">
          <p className="text-xs text-[#2A3B50]">
            &copy; {new Date().getFullYear()} QED ACADEMY. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
