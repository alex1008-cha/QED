/*
  Design: Deep Ocean Elegance
  Navbar: Transparent → Glass on scroll, Gold CTA
*/
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "QED 소개", href: "#about" },
  { label: "솔루션", href: "#solutions" },
  { label: "학습 프로그램", href: "#program" },
  { label: "가맹 안내", href: "#franchise" },
  { label: "성공 사례", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A1628]/90 backdrop-blur-xl border-b border-[#1E3A5F]/50 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-18 lg:h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#B8963E] to-[#D4B275] flex items-center justify-center font-bold text-[#0A1628] text-lg font-[Space_Grotesk] tracking-tight">
              Q
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-wider text-white font-[Space_Grotesk]">
              QED
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#8A9BB5] uppercase">
              Academy
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#8A9BB5] hover:text-white transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#B8963E] to-[#D4B275] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#contact"
            className="text-sm text-[#5B8DB8] hover:text-white border border-[#5B8DB8]/30 hover:border-[#5B8DB8]/60 px-5 py-2.5 rounded-lg transition-all duration-300"
          >
            무료 체험
          </a>
          <a
            href="https://pf.kakao.com/_xQEDAcademy"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-sm px-5 py-2.5 rounded-lg"
          >
            가맹 상담
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A1628]/98 backdrop-blur-xl border-t border-[#1E3A5F]/50">
          <div className="container py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#8A9BB5] hover:text-white py-2 transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-4 border-t border-[#1E3A5F]/50">
              <a
                href="#contact"
                className="flex-1 text-center text-sm text-[#5B8DB8] border border-[#5B8DB8]/30 px-4 py-3 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                무료 체험
              </a>
              <a
                href="https://pf.kakao.com/_xQEDAcademy"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center btn-gold text-sm px-4 py-3 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                가맹 상담
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
