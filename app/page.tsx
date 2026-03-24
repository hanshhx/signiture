"use client";

import React, { useEffect, useState, useRef } from "react";

// 히어로 섹션 이미지 배열 (알맹이 유지)
const heroImages = [
  "/images/20240503171833187065.jpg",
  "/images/KakaoTalk_20260314_130432946_11.jpg",
  "/images/KakaoTalk_20260314_130432946_15.jpg"
];

// 히어로 섹션 슬라이드 데이터 (100% 한글화 유지)
const heroSlides = [
  {
    sub: "특별 분양 · 잔여 호실 공급",
    title: (
      <>
        광교에서<br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6f9f9] via-[#00b3b5] to-[#e6f9f9] italic pr-2 animate-gradient-xy">자가사옥</span>을<br/> 
        마련할 기회
      </>
    ),
    desc: "즉시입주가능, 실입주 기업 정책자금 상담 가능.\n소형부터 대형까지 다양한 공간 맞춤 제공."
  },
  {
    sub: "성공을 위한 압도적 층고 5.5m",
    title: (
      <>
        스마트<br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6f9f9] via-[#00b3b5] to-[#e6f9f9] italic pr-2 animate-gradient-xy">비즈니스</span> 공간
      </>
    ),
    desc: "탁 트인 개방감과 혁신적인 공간 설계로\n기업의 창의성과 업무 효율을 극대화합니다."
  },
  {
    sub: "워라밸을 완성하는 고품격 기숙사",
    title: (
      <>
        고품격<br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e6f9f9] via-[#00b3b5] to-[#e6f9f9] italic pr-2 animate-gradient-xy">복합 생활</span>공간
      </>
    ),
    desc: "매봉숲 조망과 테라스가 있는 독립된 주거 공간,\n비즈니스와 일상의 완벽한 밸런스를 제공합니다."
  }
];

// 서브 메뉴 데이터 (알맹이 유지)
const navItems = [
  { name: '분양정보', link: '/overview', subItems: [{ name: '사업개요', link: '/overview' }, { name: '오시는길', link: '/location' }] },
  { name: '입지환경', link: '/location-map', subItems: [{ name: '광역위치도', link: '/location-map' }, { name: '미래비전', link: '/vision' }] },
  { name: '단지정보', link: '/special-design', subItems: [{ name: '특화설계', link: '/special-design' }, { name: '층별계획', link: '/floor-plan' }] },
  { name: '홍보센터', link: '/site-photos', subItems: [{ name: '현장사진', link: '/site-photos' }, { name: '관심고객등록', link: '/#contact' }] }
];

export default function MainPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // 히어로 슬라이드 상태
  const [currentHeroImage, setCurrentHeroImage] = useState(0);
  const [isHoveringSlider, setIsHoveringSlider] = useState(false);
  
  // UX 향상 상태들
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [phoneInput, setPhoneInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message: string) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3500);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      setIsScrolled(currentScrollY > 40); 
      setShowScrollTop(currentScrollY > 500);
      setScrollProgress((currentScrollY / scrollHeight) * 100);

      // 아래로 스크롤 시 헤더 숨김, 위로 올릴 때 다시 표시
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setHeaderHidden(true);
      } else {
        setHeaderHidden(false);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    if (isHoveringSlider) return;
    const interval = setInterval(() => {
      setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
    }, 6000); 
    return () => clearInterval(interval);
  }, [isHoveringSlider]);

  const nextSlide = () => setCurrentHeroImage((prev) => (prev + 1) % heroImages.length);
  const prevSlide = () => setCurrentHeroImage((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("scroll-anim")) {
              entry.target.classList.remove("opacity-0", "translate-y-12", "scale-95");
              entry.target.classList.add("opacity-100", "translate-y-0", "scale-100");
              entry.target.classList.add("is-visible");
            }
            if (entry.target.classList.contains("draw-line")) {
              entry.target.classList.remove("w-0");
              entry.target.classList.add("w-full");
              entry.target.classList.add("is-visible");
            }
            if (entry.target.classList.contains("draw-line-v")) {
              entry.target.classList.remove("h-0");
              entry.target.classList.add("h-full");
              entry.target.classList.add("is-visible");
            }
          }
        });
      }, 
      { threshold: 0.15 }
    );
    setTimeout(() => {
      document.querySelectorAll(".scroll-anim, .draw-line, .draw-line-v").forEach(el => observer.observe(el));
    }, 100);
    return () => observer.disconnect();
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/[^0-9]/g, "");
    if (val.length > 3 && val.length <= 7) val = val.slice(0, 3) + "-" + val.slice(3);
    else if (val.length > 7) val = val.slice(0, 3) + "-" + val.slice(3, 7) + "-" + val.slice(7, 11);
    setPhoneInput(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(formRef.current!);
    formData.append("access_key", "ab9a4476-07ee-4fcc-b4e6-d159667306c1"); 
    formData.append("subject", "🚨 [시그니처 광교 2차] 관심고객 등록");
    formData.append("from_name", "시그니처광교2차 웹사이트");
    formData.append("template", "box"); 

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: json
      });
      if ((await res.json()).success) {
        showToast("접수 완료! 전문 상담사가 곧 연락드리겠습니다.");
        formRef.current?.reset(); 
        setPhoneInput("");
      } else {
        showToast("전송 실패. 잠시 후 다시 시도해주세요.");
      }
    } catch { 
      showToast("통신 오류가 발생했습니다. 전화로 1800-3357 문의 부탁드립니다."); 
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("경기도 용인시 수지구 포은대로59번길 40");
      showToast("홍보관 주소가 복사되었습니다.");
    } else {
      showToast("주소 복사 기능이 지원되지 않는 환경입니다.");
    }
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-[#f2fcfc] text-[#004445] font-sans tracking-tight overflow-x-hidden selection:bg-[#00b3b5]/30 selection:text-[#002223] break-keep relative pb-16 md:pb-0">
      
      {/* 1. 토스트 알림 (Z-index 및 배치 유지) */}
      <div className={`fixed left-1/2 -translate-x-1/2 z-[1000] bg-[#001717]/95 backdrop-blur-xl border border-[#00b3b5] text-[#e6f9f9] px-8 py-4 rounded-full font-bold shadow-[0_20px_40px_rgba(0,34,35,0.5)] transition-all duration-500 flex items-center gap-3 ${isScrolled ? "top-20" : "top-28"} ${toast.show ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-10 scale-95 pointer-events-none"} w-[90%] sm:w-auto max-w-md`}>
        <div className="w-6 h-6 rounded-full bg-[#00b3b5] flex items-center justify-center text-[#e6f9f9] flex-shrink-0">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
        </div>
        <span className="tracking-wide text-sm sm:text-base text-center w-full">{toast.message}</span>
      </div>

      {/* 2. 긴급 공지 탑 바 */}
      <div className={`fixed top-0 left-0 w-full h-10 bg-[#00b3b5] z-[100] flex items-center justify-center cursor-pointer hover:bg-[#009da0] transition-transform duration-500 ease-out px-2 ${isScrolled ? "-translate-y-full" : "translate-y-0"}`} onClick={() => window.location.href='tel:1800-3357'}>
        <p className="text-[#e6f9f9] text-[10px] sm:text-xs md:text-sm font-black tracking-widest flex items-center gap-1 sm:gap-2">
          <span className="animate-pulse">🚨</span>
          [마감 임박] 전층/반층  특별 분양중! 즉시 전화상담 
          <span className="underline underline-offset-2">1800-3357</span>
        </p>
      </div>

      {/* 3. 스크롤 진행바 */}
      <div className={`fixed left-0 h-1.5 bg-[#00b3b5] z-[999] transition-all duration-500 ease-out shadow-[0_0_10px_rgba(0,179,181,0.5)] ${isScrolled ? "top-0" : "top-10"}`} style={{ width: `${scrollProgress}%` }}></div>

      {/* 4. 스마트 헤더 (특화설계 테마 적용) */}
      <div className={`fixed left-0 right-0 z-[100] transition-all duration-500 ease-out ${isScrolled ? "top-0 bg-[#002223]/90 backdrop-blur-2xl border-b border-[#00888a]/50 py-3 shadow-[0_20px_40px_rgba(0,34,35,0.4)]" : "top-10 bg-transparent py-4 sm:py-6 md:py-8"} px-4 sm:px-6 md:px-12 lg:px-16 ${headerHidden && isScrolled ? "-translate-y-full" : "translate-y-0"}`}>
        <header className="relative w-full flex justify-between items-center max-w-[1600px] mx-auto">
          {/* [수정사항] 로고 사이즈 축소 (h-10 sm:h-14 -> h-8 sm:h-10 md:h-12 lg:h-14) */}
          <a href="/" className="z-50 flex items-center group cursor-pointer" onClick={scrollToTop} aria-label="메인으로 가기">
            <img src="/images/logo.png" alt="시그니처 광교 2차 로고" className="h-8 sm:h-10 md:h-12 lg:h-14 object-contain opacity-95 group-hover:scale-105 transition-all duration-500" style={{ filter: "brightness(0) saturate(100%) invert(95%) sepia(12%) saturate(301%) hue-rotate(134deg) brightness(106%) contrast(96%)" }} />
          </a>

          <nav className="hidden lg:flex space-x-12 xl:space-x-20 text-[18px] xl:text-[20px] font-bold tracking-[0.25em] uppercase text-[#e6f9f9] h-full items-center">
            {navItems.map((item, idx) => (
              <div key={idx} className="relative group cursor-pointer py-6">
                <a href={item.link} className="hover:text-[#00b3b5] transition-colors duration-300 relative z-10 block group-hover:-translate-y-1">
                  {item.name}
                </a>
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#00b3b5] opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-[0_0_10px_#00b3b5]"></span>
                
                {/* 드롭다운 서브메뉴 */}
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <div className="bg-[#f2fcfc] rounded-2xl border border-[#bfeaea] shadow-[0_20px_40px_rgba(0,179,181,0.1)] p-4 flex flex-col gap-2 min-w-[140px]">
                    {item.subItems.map((sub, j) => (
                      <a key={j} href={sub.link} className="text-[#00888a] hover:text-[#004445] hover:bg-[#e6f9f9] p-2 rounded-xl text-center text-base font-bold transition-all">
                        {sub.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>

          <div className="flex items-center space-x-4 sm:space-x-6 lg:space-x-10 z-50">
            <a href="tel:1800-3357" className="hidden md:flex items-center gap-3 group cursor-pointer relative" aria-label="전화 상담 연결">
              <div className="w-12 h-12 rounded-full border border-[#00b3b5]/50 bg-[#004445]/50 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#00b3b5] transition-all duration-500">
                <svg className="w-5 h-5 text-[#e6f9f9] group-hover:text-[#001717] transition-colors animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <span className="text-[#e6f9f9] font-black text-xl xl:text-2xl tracking-wider group-hover:text-[#00b3b5] transition-colors duration-300">
               1800-3357
              </span>
            </a>

            <a href="/#contact" className="hidden md:flex relative items-center justify-center px-8 py-3.5 text-xs font-black tracking-[0.2em] uppercase overflow-hidden group bg-[#00b3b5] text-[#e6f9f9] rounded-full transition-all">
              <span className="absolute inset-0 bg-[#e6f9f9] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-out z-0"></span>
              <span className="relative z-10 group-hover:text-[#002223] transition-colors duration-500 flex items-center gap-2">
                관심고객등록 <svg className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"/></svg>
              </span>
            </a>
            
            <button className="lg:hidden text-[#e6f9f9] hover:text-[#00b3b5] transition-transform hover:rotate-90 duration-300 p-1 sm:p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </header>
      </div>

      {/* 5. 모바일 메뉴 오버레이 */}
      <div className={`fixed inset-0 z-[1001] bg-[#001717]/95 backdrop-blur-3xl transition-all duration-700 flex flex-col justify-center px-6 sm:px-10 overflow-y-auto ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <button className="absolute top-6 right-6 sm:top-8 sm:right-8 p-3 bg-[#004445]/50 rounded-full text-[#e6f9f9] hover:bg-[#00b3b5] hover:text-[#e6f9f9] transition-all hover:rotate-90 duration-500 border border-[#00888a]" onClick={() => setIsMobileMenuOpen(false)}>
          <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <nav className="flex flex-col space-y-8 sm:space-y-10 text-left py-10 sm:py-20 mt-10 w-full max-w-sm mx-auto">
          {navItems.map((item, idx) => (
            <div key={idx} className="flex flex-col gap-3 sm:gap-4 border-b border-[#00888a]/50 pb-4 sm:pb-6">
              <a href={item.link} onClick={() => setIsMobileMenuOpen(false)} className="text-3xl sm:text-4xl font-serif font-black text-[#e6f9f9] hover:text-[#00b3b5] transition-all duration-300" style={{ transitionDelay: `${idx * 0.1}s`, transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(40px)', opacity: isMobileMenuOpen ? 1 : 0 }}>
                {item.name}<span className="text-[#00b3b5]">.</span>
              </a>
              <div className="flex flex-wrap gap-2 sm:gap-3" style={{ transitionDelay: `${idx * 0.1 + 0.1}s`, opacity: isMobileMenuOpen ? 1 : 0 }}>
                {item.subItems.map((sub, sIdx) => (
                  <a key={sIdx} href={sub.link} onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-2 sm:px-5 sm:py-3 bg-[#004445]/30 rounded-full text-xs sm:text-sm font-bold tracking-widest text-[#80dfdf] hover:bg-[#00b3b5] hover:text-[#e6f9f9] transition-colors border border-[#00888a]">
                    {sub.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <a href="tel:1800-33571" className="mt-6 sm:mt-8 flex items-center justify-center gap-3 sm:gap-4 text-[#002223] bg-[#00b3b5] py-4 sm:py-6 rounded-2xl text-2xl sm:text-3xl font-black shadow-[0_10px_30px_rgba(0,179,181,0.4)]" style={{ transitionDelay: '0.5s', transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(40px)', opacity: isMobileMenuOpen ? 1 : 0 }}>
            <svg className="w-6 h-6 sm:w-8 sm:h-8 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            1800-3357
          </a>
        </nav>
      </div>

      {/* 6. 우측 플로팅 버튼 (UX) */}
      <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col gap-4 z-[90]">
        <a href="tel:1800-3357" className="w-16 h-16 bg-[#002223]/90 backdrop-blur-xl border border-[#00888a] rounded-full flex flex-col items-center justify-center text-[#e6f9f9] hover:bg-[#00b3b5] hover:text-[#e6f9f9] hover:scale-110 hover:shadow-[0_10px_30px_rgba(0,179,181,0.6)] transition-all duration-300 group">
          <svg className="w-6 h-6 mb-1 group-hover:animate-vibrate text-[#00b3b5] group-hover:text-[#e6f9f9]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span className="text-[10px] font-bold">전화문의</span>
        </a>
        <a href="/#contact" className="w-16 h-16 bg-[#e6f9f9] text-[#002223] rounded-full flex flex-col items-center justify-center shadow-[0_10px_20px_rgba(0,179,181,0.4)] hover:bg-[#00b3b5] hover:text-[#e6f9f9] hover:scale-110 transition-all duration-300">
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          <span className="text-[10px] font-bold">고객등록</span>
        </a>
        <button onClick={scrollToTop} className={`w-16 h-16 bg-[#002223]/80 backdrop-blur-xl border border-[#00888a] text-[#e6f9f9] rounded-full flex flex-col items-center justify-center hover:bg-[#00b3b5] transition-all duration-300 ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7"/></svg>
          <span className="text-[10px] font-bold">맨위로</span>
        </button>
      </div>

      {/* 7. 최상단 히어로 섹션 */}
      <section className="relative w-full min-h-screen flex flex-col lg:flex-row items-stretch bg-[#002223] overflow-hidden pt-16 sm:pt-20 lg:pt-0">
        
        <div className="absolute inset-0 w-full lg:w-[50%] h-full pointer-events-none z-0 overflow-hidden">
          {heroImages.map((src, index) => (
            <img 
              key={index} 
              src={src} 
              alt="" 
              className={`absolute inset-0 w-full h-full object-cover blur-[100px] scale-150 transition-opacity duration-[2000ms] ease-in-out opacity-0 ${index === currentHeroImage ? "lg:opacity-40" : ""}`} 
            />
          ))}
          <div className="absolute inset-0 bg-[#002223]/70 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#002223] via-[#002223]/90 to-transparent"></div>
        </div>

        <div className="relative z-30 w-full lg:w-[50%] px-4 sm:px-6 md:px-12 lg:pl-16 xl:pl-28 flex flex-col items-start justify-center py-12 sm:py-16 lg:py-0 text-left min-h-[50vh] lg:min-h-screen">
          <div className="relative w-full mt-10 lg:mt-0">
            {heroSlides.map((slide, idx) => (
              <div key={idx} className={`w-full transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)] ${idx === currentHeroImage ? "opacity-100 translate-y-0 scale-100 relative z-10" : "opacity-0 translate-y-10 scale-95 absolute inset-0 z-0 pointer-events-none"}`}>
                
                <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full border border-[#00b3b5]/40 bg-[#00b3b5]/10 backdrop-blur-md mb-6 sm:mb-8 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-[0.1em] sm:tracking-[0.2em] shadow-[0_0_30px_rgba(0,179,181,0.2)]">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00b3b5] animate-ping-slow"></span>
                  {slide.sub}
                </div>
                
                <h1 className="text-[2.2rem] sm:text-[3rem] md:text-6xl lg:text-[5rem] xl:text-[6.5rem] font-serif font-black text-[#e6f9f9] leading-[1.1] sm:leading-[1.1] tracking-tighter mb-6 sm:mb-8 drop-shadow-2xl break-keep">
                  {slide.title}
                </h1>
                
                <p className="text-sm sm:text-lg md:text-xl text-[#80dfdf] font-medium mb-8 sm:mb-10 leading-relaxed max-w-lg drop-shadow-md tracking-wide break-keep">
                  {slide.desc.split('\n').map((line, i) => <React.Fragment key={i}>{line}<br/></React.Fragment>)}
                </p>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12">
                  {['사무실', '공장', '연구소', '기숙사'].map((tag, i) => (
                    <span key={i} className="px-3 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#004445]/50 border border-[#00888a] backdrop-blur-md text-[#e6f9f9] text-[10px] sm:text-xs font-bold tracking-widest hover:bg-[#00b3b5] hover:text-[#e6f9f9] hover:border-[#00b3b5] hover:-translate-y-1 transition-all cursor-default shadow-lg">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 w-full sm:w-auto">
                  <a href="#contact" className="relative flex items-center justify-center px-6 py-3 sm:px-10 sm:py-4 bg-[#e6f9f9] text-[#002223] font-black text-xs sm:text-sm md:text-base w-full sm:w-auto rounded-full overflow-hidden group shadow-[0_10px_30px_rgba(0,179,181,0.3)] hover:bg-[#00b3b5] hover:text-[#e6f9f9] transition-all hover:-translate-y-1 tracking-widest">
                    <span className="relative z-20">특별분양건 상담</span>
                  </a>
                  <a href="tel:1800-3357" className="relative flex items-center justify-center px-6 py-3 sm:px-10 sm:py-4 bg-transparent border border-[#00888a] text-[#e6f9f9] font-black text-xs sm:text-sm md:text-base w-full sm:w-auto rounded-full overflow-hidden group hover:border-[#00b3b5] hover:bg-[#00b3b5]/10 transition-all hover:-translate-y-1 tracking-widest">
                    <span className="relative z-10 flex items-center gap-2 sm:gap-3 group-hover:text-[#00b3b5] transition-colors">
                      분양홍보관 문의
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                    </span>
                  </a>
                </div>

              </div>
            ))}
          </div>
        </div>

        <div 
          className="relative z-20 w-full lg:w-[50%] h-[40vh] sm:h-[50vh] lg:h-screen lg:rounded-tl-[6rem] overflow-hidden shadow-[-20px_0_50px_rgba(0,34,35,0.5)]"
          onMouseEnter={() => setIsHoveringSlider(true)}
          onMouseLeave={() => setIsHoveringSlider(false)}
        >
          {heroImages.map((src, index) => (
            <div key={index} className={`absolute inset-0 w-full h-full transition-opacity duration-[1500ms] ease-in-out ${index === currentHeroImage ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
              <img 
                src={src} 
                alt={`광교 현장 사진 ${index + 1}`} 
                className={`w-full h-full object-cover transition-transform duration-[12000ms] ease-out ${index === currentHeroImage ? "scale-105" : "scale-100"}`} 
                loading={index === 0 ? "eager" : "lazy"} 
              />
            </div>
          ))}

          <div className="absolute top-4 right-4 sm:top-8 sm:right-8 md:top-12 md:right-12 z-30 bg-[#004445]/60 backdrop-blur-xl border border-[#00888a] p-3 sm:p-5 rounded-xl sm:rounded-2xl shadow-2xl flex items-center gap-2 sm:gap-4 hover:bg-[#004445]/80 transition-colors cursor-default">
            <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#00b3b5] flex items-center justify-center shadow-inner">
              <svg className="w-4 h-4 sm:w-6 sm:h-6 text-[#e6f9f9]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
            </div>
            <div>
              <p className="text-[8px] sm:text-[10px] font-black text-[#00b3b5] tracking-widest mb-0.5 sm:mb-1 uppercase">High-End Space</p>
              <p className="text-[#e6f9f9] font-bold text-xs sm:text-sm">전층/반층 우량기업 입주</p>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 md:bottom-12 md:left-12 z-30 bg-[#002223]/80 backdrop-blur-lg border border-[#00888a] rounded-full px-4 sm:px-6 py-2 sm:py-4 flex items-center gap-3 sm:gap-6 shadow-2xl">
            <button onClick={prevSlide} className="text-[#e6f9f9] hover:text-[#00b3b5] transition-colors p-1 sm:p-2" aria-label="이전 이미지">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
            </button>
            
            <div className="flex gap-1.5 sm:gap-2">
              {heroImages.map((_, idx) => (
                <div key={idx} onClick={() => setCurrentHeroImage(idx)} className="relative w-6 sm:w-8 h-1 sm:h-1.5 bg-[#004445] rounded-full cursor-pointer overflow-hidden group">
                  {idx === currentHeroImage ? (
                    <div className={`absolute top-0 left-0 h-full bg-[#00b3b5] ${!isHoveringSlider ? "animate-progress" : "w-full"}`}></div>
                  ) : (
                    <div className="absolute top-0 left-0 h-full w-0 bg-[#e6f9f9] transition-all duration-300 group-hover:w-full"></div>
                  )}
                </div>
              ))}
            </div>

            <button onClick={nextSlide} className="text-[#e6f9f9] hover:text-[#00b3b5] transition-colors p-1 sm:p-2" aria-label="다음 이미지">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </section>

      {/* 8. 잔여호실 특별분양 정보 섹션 */}
      <section className="py-20 sm:py-28 bg-[#f2fcfc] relative z-10 overflow-hidden border-t border-[#bfeaea]">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 sm:gap-16">
          <div className="scroll-anim opacity-0 translate-y-12 transition-all duration-1000 lg:w-5/12">
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-[#00b3b5]/10 text-[#00b3b5] font-bold tracking-[0.1em] sm:tracking-[0.2em] text-[10px] sm:text-xs mb-4 sm:mb-6 border border-[#00b3b5]/30">Premium Space</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black text-[#004445] leading-[1.2] sm:leading-[1.1] mb-6 sm:mb-8 break-keep">
              잔여호실 <br className="hidden lg:block"/>
              <span className="text-[#00b3b5]">특별분양중</span>
            </h2>
            <p className="text-[#00888a] text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 font-medium break-keep">
              가장 선호도가 높은 핵심 호실을 선점하세요.<br/>기업의 규모와 니즈에 맞춘 유연한 공간 구성이 가능합니다.
            </p>
            <div className="flex flex-col gap-3 sm:gap-4">
              {['소형 오피스 (실속형 비즈니스 공간)', '반층 사용 (보안 및 독립성 확보)', '전층 통임대 (대형 기업 맞춤 사옥)'].map((text, i) => (
                <div key={i} className="flex items-center gap-3 sm:gap-4 group cursor-default">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-[#00b3b5]/30 flex items-center justify-center group-hover:bg-[#00b3b5] transition-colors flex-shrink-0">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#00b3b5] group-hover:text-[#e6f9f9]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <span className="text-[#004445] text-sm sm:text-base font-bold tracking-wide group-hover:text-[#00b3b5] transition-colors break-keep">{text}</span>
                </div>
              ))}
            </div>
            <a href="tel:1800-3357" className="inline-flex items-center gap-2 sm:gap-3 mt-8 sm:mt-10 text-[#00b3b5] text-sm sm:text-base font-bold hover:text-[#004445] transition-colors group">
              <span className="underline underline-offset-4">평수 및 잔여호실 유선 문의하기</span>
              <svg className="w-4 h-4 sm:w-5 sm:h-5 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
          </div>
          
          <div className="scroll-anim opacity-0 translate-y-12 transition-all duration-1000 delay-200 lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
            <div className="bg-[#e6f9f9] p-6 sm:p-10 border border-[#bfeaea] rounded-2xl hover:border-[#00b3b5]/50 hover:-translate-y-2 transition-all duration-500 group shadow-[0_20px_60px_rgba(0,179,181,0.05)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b3b5]/5 rounded-full blur-2xl group-hover:bg-[#00b3b5]/10 transition-colors"></div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#00b3b5]/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#00b3b5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-[#004445] mb-2 sm:mb-3">다양한 공간 선택</h4>
              <p className="text-sm sm:text-base text-[#00888a] leading-relaxed font-medium break-keep">소형 평수부터 반층, 전층 통임대까지 기업 규모에 맞춘 커스텀 레이아웃 제공</p>
            </div>
            <div className="bg-[#e6f9f9] p-6 sm:p-10 border border-[#bfeaea] rounded-2xl hover:border-[#00b3b5]/50 hover:-translate-y-2 transition-all duration-500 group shadow-[0_20px_60px_rgba(0,179,181,0.05)] relative overflow-hidden sm:mt-10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00b3b5]/5 rounded-full blur-2xl group-hover:bg-[#00b3b5]/10 transition-colors"></div>
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#00b3b5]/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-[#00b3b5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-[#004445] mb-2 sm:mb-3">특별 금융 혜택</h4>
              <p className="text-sm sm:text-base text-[#00888a] leading-relaxed font-medium break-keep">중도금 무이자 지원 및 과밀억제권역 이전 시 법인세 감면 등 폭넓은 세제 혜택</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. 텍스트 롤링 배너 */}
      <section className="relative w-full py-16 sm:py-20 bg-[#002223] text-center overflow-hidden flex flex-col items-center justify-center group cursor-default px-4">
        <div className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap opacity-10 font-black text-[15vw] sm:text-[12vw] text-transparent stroke-text select-none pointer-events-none animate-marquee group-hover:animate-marquee-slow transition-all duration-1000 uppercase">
          Signature Gwanggyo II Special Offer Signature Gwanggyo II Special Offer
        </div>
        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-black text-[#e6f9f9] mb-4 sm:mb-6 tracking-tighter scroll-anim opacity-0 translate-y-12 break-keep">
            성공적인 비즈니스를 위한 완벽한 선택
          </h2>
          <p className="text-[#00b3b5] text-sm sm:text-lg md:text-xl font-bold tracking-[0.1em] sm:tracking-[0.2em] scroll-anim opacity-0 translate-y-12 delay-100 break-keep">
            차원이 다른 하이엔드 비즈니스 인프라를 경험하십시오.
          </p>
        </div>
      </section>

      {/* 10. 핵심 투자 가치 섹션 */}
      <section className="py-20 sm:py-32 bg-[#f2fcfc] relative z-10">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 sm:gap-24">
          <div className="text-center scroll-anim opacity-0 translate-y-12 transition-all duration-1000">
            <span className="inline-block px-4 py-1.5 sm:px-5 sm:py-2 rounded-full border border-[#00b3b5]/50 bg-[#00b3b5]/10 text-[#00b3b5] text-xs sm:text-sm font-bold tracking-[0.2em] mb-4 sm:mb-6 backdrop-blur-sm">
              Core Value
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-black text-[#004445] tracking-tighter break-keep">
              투자가치가 증명된 프리미엄
            </h2>
          </div>

          <div className="relative w-full max-w-6xl mx-auto px-2 sm:px-4 md:px-12 scroll-anim opacity-0 translate-y-12 transition-all duration-1000 delay-200">
            <div className="absolute top-0 left-0 w-16 h-16 sm:w-24 sm:h-24 border-t-2 border-l-2 border-[#00b3b5] opacity-50 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 sm:w-24 sm:h-24 border-b-2 border-r-2 border-[#00b3b5] opacity-50 pointer-events-none"></div>
            
            <div className="relative bg-[#e6f9f9] overflow-hidden rounded-xl sm:rounded-2xl shadow-[0_30px_60px_rgba(0,179,181,0.1)] group p-2 sm:p-4">
              <div className="relative overflow-hidden rounded-lg sm:rounded-xl h-full w-full">
                <img 
                  src="/images/main-visual2.jpg" 
                  alt="시그니처 광교 스페셜 공간" 
                  loading="lazy"
                  className="w-full h-auto max-h-[70vh] object-cover md:object-contain transform group-hover:scale-105 transition-all duration-[2000ms] ease-out bg-[#f2fcfc]" 
                />
                <div className="absolute inset-0 w-full h-[2px] bg-[#00b3b5] shadow-[0_0_20px_#00b3b5] animate-scan pointer-events-none opacity-50"></div>
              </div>

              <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 bg-[#002223]/90 backdrop-blur-xl border border-[#00b3b5]/40 px-4 sm:px-6 py-3 sm:py-4 rounded-xl flex items-center gap-3 sm:gap-4 shadow-2xl hover:-translate-y-2 transition-transform cursor-default hidden md:flex">
                 <div className="relative flex h-2 w-2 sm:h-3 sm:w-3">
                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00b3b5] opacity-75"></span>
                   <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-[#00b3b5]"></span>
                 </div>
                 <div className="flex flex-col">
                   <span className="text-[#00b3b5] text-[8px] sm:text-[10px] font-black tracking-widest uppercase">Signature Landmark</span>
                   <span className="text-[#e6f9f9] text-xs sm:text-sm font-bold tracking-wide">시그니처 특별혜택</span>
                 </div>
              </div>
            </div>
          </div>

          {/* 특화 정보 그리드 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 scroll-anim opacity-0 translate-y-12 transition-all duration-1000 mt-2 sm:mt-4 delay-300">
            {[
              { num: '01', title: '강남 30분대 진입', sub: '신분당선 상현역 도보권', desc: '도보 약 7분 거리로 강남 30분대 진입이 가능하며, 영동/용서 고속도로로 쾌속 이동망을 갖추었습니다.' },
              { num: '02', title: '연구소, R&D 센터 밀집', sub: '풍부한 배후수요', desc: '연구소 및 R&D 센터 등이 집중적으로 위치하고 있어 입주 기업 간 강력한 시너지 효과를 창출합니다.' },
              { num: '03', title: '실수요 중심 우량 기업', sub: '전층/반층 3개층 계약 완료', desc: '한 개 층을 통으로 활용 시 공간 활용과 기업 보안에 매우 유리하며, 차량 접근이 매우 용이합니다.' },
              { num: '04', title: '중도금 무이자 지원', sub: '강력한 세제/금융 혜택', desc: '과밀억제권역 이전 시 법인세 감면 혜택, 중도금 전액 무이자 지원 등 풍성한 혜택이 제공됩니다.', isHighlight: true }
            ].map((item, i) => (
              <div key={i} className={`relative p-6 sm:p-8 xl:p-10 group overflow-hidden transition-all duration-500 hover:-translate-y-2 sm:hover:-translate-y-4 rounded-2xl ${item.isHighlight ? 'bg-[#00b3b5] text-[#e6f9f9] shadow-[0_20px_40px_rgba(0,179,181,0.3)]' : 'bg-[#e6f9f9] shadow-[0_10px_30px_rgba(0,179,181,0.05)] border border-[#bfeaea] hover:shadow-xl text-[#004445]'}`}>
                <span className={`absolute top-0 left-0 h-1.5 transition-all duration-700 ease-out w-0 group-hover:w-full ${item.isHighlight ? 'bg-[#e6f9f9]' : 'bg-[#00b3b5]'}`}></span>
                
                <div className="flex justify-between items-start mb-6 sm:mb-8">
                  <span className={`text-5xl sm:text-6xl font-black opacity-10 block transition-transform duration-500 group-hover:scale-110 group-hover:opacity-20 origin-left ${item.isHighlight ? 'text-[#e6f9f9]' : 'text-[#00b3b5]'}`}>{item.num}</span>
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0 ${item.isHighlight ? 'bg-[#e6f9f9] text-[#00b3b5]' : 'bg-[#00b3b5] text-[#e6f9f9]'}`}>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </div>
                </div>
                
                <h4 className="text-lg sm:text-xl xl:text-2xl font-bold mb-3 sm:mb-4 leading-snug relative z-10 break-keep">
                  {item.title}<br/>
                  <span className={`text-base sm:text-lg font-medium mt-1 inline-block ${item.isHighlight ? 'text-[#e6f9f9]/80' : 'text-[#00b3b5]'}`}>{item.sub}</span>
                </h4>
                <p className={`text-xs sm:text-sm xl:text-base leading-relaxed font-medium relative z-10 break-keep ${item.isHighlight ? 'text-[#e6f9f9]/80' : 'text-[#00888a]'}`}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. 관심고객 등록 폼 섹션 */}
      <section id="contact" className="py-20 sm:py-32 bg-[#e6f9f9] text-[#004445] relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[1px] bg-[#bfeaea] h-full draw-line-v z-0 hidden md:block"></div>
        <div className="absolute top-0 right-1/4 w-[1px] bg-[#bfeaea] h-full draw-line-v z-0 hidden md:block"></div>

        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row gap-12 sm:gap-20 items-start relative z-10">
          
          <div className="lg:w-5/12 scroll-anim opacity-0 translate-y-12 transition-all duration-1000 w-full pt-4">
            <span className="inline-block px-4 py-1.5 sm:px-5 sm:py-2 rounded-full bg-[#00b3b5]/10 text-[#00b3b5] font-bold tracking-[0.2em] text-[10px] sm:text-xs mb-4 sm:mb-6 border border-[#00b3b5]/20 uppercase">Reservation</span>
            <h2 className="text-3xl sm:text-4xl md:text-[4.5rem] font-serif font-black text-[#004445] tracking-tighter mb-6 sm:mb-8 leading-[1.2] sm:leading-[1.1] break-keep">
              관심고객 
              상담신청
            </h2>
            <p className="text-[#00888a] font-medium text-sm sm:text-lg md:text-xl leading-relaxed mb-8 sm:mb-12 break-keep">
              가장 좋은 호실은 가장 먼저 마감됩니다.<br/>아래 양식을 남겨주시면 전문 상담사가 상세 분양가 및 정책자금 혜택을 즉시 안내해 드립니다.
            </p>
            
            <a href="tel:1800-3357" aria-label="전화 걸기" className="block p-6 sm:p-10 bg-[#f2fcfc] rounded-2xl sm:rounded-3xl border border-[#bfeaea] w-full group hover:bg-[#00b3b5] hover:border-[#00b3b5] hover:-translate-y-2 transition-all duration-500 shadow-xl hover:shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-[#00b3b5]/5 rounded-full blur-2xl group-hover:bg-[#00b3b5]/10 transition-colors"></div>
              <span className="block text-[#00b3b5] text-xs sm:text-sm font-bold tracking-widest mb-2 sm:mb-3 group-hover:text-[#e6f9f9] transition-colors">직통 전화 (클릭 시 통화 연결)</span>
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-[#004445] group-hover:text-[#e6f9f9] transition-colors flex items-center gap-3 sm:gap-4">
                1800-3357
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-[#004445]/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-[#00888a]/50">
                  <svg className="w-5 h-5 sm:w-7 sm:h-7 text-[#e6f9f9]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
              </div>
            </a>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 mt-6 sm:mt-10">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#00888a]">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#00b3b5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                개인정보 철저 보안
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#00888a]">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#00b3b5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                전문 상담사 1:1 배정
              </div>
            </div>
          </div>
          
          <div className="lg:w-7/12 scroll-anim opacity-0 translate-y-12 transition-all duration-1000 w-full delay-200">
            <form ref={formRef} onSubmit={handleSubmit} className="relative p-6 sm:p-8 md:p-14 bg-[#002223] shadow-2xl rounded-2xl sm:rounded-[3rem] group/form overflow-hidden">
              <div className="absolute -top-40 -right-40 w-64 h-64 sm:w-96 sm:h-96 bg-[#00b3b5]/20 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none" />

              <div className="space-y-8 sm:space-y-12 mt-2 sm:mt-4 relative z-10">
                <div className="relative">
                  <select id="inquiry-type" name="문의유형" defaultValue="" className="peer w-full bg-transparent border-b-2 border-[#00888a] text-[#e6f9f9] focus:border-[#00b3b5] focus:outline-none py-2 sm:py-3 text-base sm:text-xl font-bold appearance-none transition-colors cursor-pointer relative z-10 invalid:text-[#80dfdf]" required>
                    <option value="" disabled className="text-[#80dfdf] bg-[#002223]">어떤 문의를 원하시나요?</option>
                    <option value="특별분양 및 잔여호실 문의" className="text-[#e6f9f9] bg-[#004445]">특별분양 및 잔여호실 문의</option>
                    <option value="정책자금 및 대출 상담" className="text-[#e6f9f9] bg-[#004445]">정책자금 및 대출 상담</option>
                    <option value="사무실/공장/연구소 전층 분양" className="text-[#e6f9f9] bg-[#004445]">사무실/공장/연구소 전층 분양</option>
                    <option value="기숙사 분양 문의" className="text-[#e6f9f9] bg-[#004445]">기숙사 분양 문의</option>
                    <option value="홍보관 방문 예약" className="text-[#e6f9f9] bg-[#004445]">홍보관 방문 예약</option>
                  </select>
                  <label htmlFor="inquiry-type" className="absolute left-0 -top-4 sm:-top-5 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-widest transition-all">문의유형 *</label>
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[#00b3b5] pointer-events-none">▼</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
                  <div className="relative mt-2">
                    <input id="user-name" name="성함" type="text" className="peer w-full bg-transparent border-b-2 border-[#00888a] text-[#e6f9f9] focus:border-[#00b3b5] focus:outline-none py-2 sm:py-3 text-base sm:text-xl font-bold placeholder-transparent transition-colors" placeholder="성함" required />
                    <label htmlFor="user-name" className="absolute left-0 -top-4 sm:-top-5 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:sm:text-lg peer-placeholder-shown:text-[#80dfdf] peer-placeholder-shown:top-2 sm:peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:sm:-top-5 peer-focus:text-[#00b3b5] peer-focus:text-[10px] peer-focus:sm:text-xs cursor-text">성함 *</label>
                  </div>
                  <div className="relative mt-2">
                    <input id="user-phone" name="연락처" type="tel" value={phoneInput} onChange={handlePhoneChange} maxLength={13} className="peer w-full bg-transparent border-b-2 border-[#00888a] text-[#e6f9f9] focus:border-[#00b3b5] focus:outline-none py-2 sm:py-3 text-base sm:text-xl font-bold placeholder-transparent transition-colors" placeholder="연락처" required />
                    <label htmlFor="user-phone" className="absolute left-0 -top-4 sm:-top-5 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:sm:text-lg peer-placeholder-shown:text-[#80dfdf] peer-placeholder-shown:top-2 sm:peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:sm:-top-5 peer-focus:text-[#00b3b5] peer-focus:text-[10px] peer-focus:sm:text-xs cursor-text">연락처 *</label>
                  </div>
                </div>

                <div className="relative mt-2">
                  <input id="user-company" name="업체명" type="text" className="peer w-full bg-transparent border-b-2 border-[#00888a] text-[#e6f9f9] focus:border-[#00b3b5] focus:outline-none py-2 sm:py-3 text-base sm:text-xl font-bold placeholder-transparent transition-colors" placeholder="업체명" />
                  <label htmlFor="user-company" className="absolute left-0 -top-4 sm:-top-5 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:sm:text-lg peer-placeholder-shown:text-[#80dfdf] peer-placeholder-shown:top-2 sm:peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:sm:-top-5 peer-focus:text-[#00b3b5] peer-focus:text-[10px] peer-focus:sm:text-xs cursor-text">업체명 (선택사항)</label>
                </div>

                <div className="relative mt-2">
                  <textarea id="user-message" name="문의사항" rows={1} className="peer w-full bg-transparent border-b-2 border-[#00888a] text-[#e6f9f9] focus:border-[#00b3b5] focus:outline-none py-2 sm:py-3 text-base sm:text-xl font-bold placeholder-transparent transition-colors resize-none overflow-hidden min-h-[40px]" placeholder="문의사항" required onInput={(e) => { e.currentTarget.style.height = 'auto'; e.currentTarget.style.height = e.currentTarget.scrollHeight + 'px'; }} />
                  <label htmlFor="user-message" className="absolute left-0 -top-4 sm:-top-5 text-[#00b3b5] text-[10px] sm:text-xs font-bold tracking-widest transition-all peer-placeholder-shown:text-base peer-placeholder-shown:sm:text-lg peer-placeholder-shown:text-[#80dfdf] peer-placeholder-shown:top-2 sm:peer-placeholder-shown:top-3 peer-focus:-top-4 peer-focus:sm:-top-5 peer-focus:text-[#00b3b5] peer-focus:text-[10px] peer-focus:sm:text-xs cursor-text">문의사항 *</label>
                </div>

                <div className="flex items-start sm:items-center gap-2 sm:gap-3 pt-2 sm:pt-4">
                  <div className="relative flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 mt-0.5 sm:mt-0 flex-shrink-0">
                    <input type="checkbox" id="privacy" name="개인정보동의" value="동의함" required className="peer appearance-none w-5 h-5 sm:w-6 sm:h-6 border-2 border-[#00888a] rounded-sm checked:bg-[#00b3b5] checked:border-[#00b3b5] transition-all cursor-pointer hover:border-[#00b3b5]" />
                    <svg className="absolute w-3 h-3 sm:w-4 sm:h-4 text-[#e6f9f9] pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <label htmlFor="privacy" className="text-[#80dfdf] text-xs sm:text-sm md:text-base font-medium cursor-pointer select-none hover:text-[#e6f9f9] transition-colors break-keep leading-tight sm:leading-normal">
                    개인정보 수집 및 이용에 동의합니다.
                  </label>
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full relative bg-[#e6f9f9] text-[#002223] py-4 sm:py-5 md:py-7 text-lg sm:text-xl md:text-2xl font-black tracking-widest uppercase overflow-hidden group/btn mt-4 sm:mt-6 rounded-full shadow-xl transition-all duration-300">
                  <span className="absolute inset-0 bg-[#00b3b5] scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 ease-out z-0"></span>
                  <span className="relative z-10 flex justify-center items-center gap-2 sm:gap-4 group-hover/btn:text-[#e6f9f9] transition-colors duration-500">
                    {isSubmitting ? "로열호실 조회 중..." : "상담 신청하기"}
                    {!isSubmitting && <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 transform group-hover/btn:translate-x-2 sm:group-hover/btn:translate-x-3 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 12. 푸터 */}
      <footer className="bg-[#001717] pt-16 sm:pt-20 pb-24 sm:pb-28 md:pb-20 text-[#80dfdf] text-sm border-t border-[#004445]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-8 sm:gap-12">
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* [수정사항] 푸터 로고 사이즈 축소 (h-8 sm:h-10 -> h-6 sm:h-8) */}
            <img 
              src="/images/logo.png" 
              alt="SIGNATURE GWANGGYO II 로고" 
              className="h-6 sm:h-8 object-contain opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-pointer origin-left" 
              onClick={scrollToTop}
              style={{ filter: "brightness(0) saturate(100%) invert(95%) sepia(12%) saturate(301%) hue-rotate(134deg) brightness(106%) contrast(96%)" }}
            />
            <button onClick={copyAddress} className="font-medium text-sm sm:text-base tracking-wide text-left hover:text-[#00b3b5] transition-colors flex items-start sm:items-center gap-2 group mt-1 sm:mt-2 break-keep">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 opacity-50 group-hover:opacity-100 transition-all mt-0.5 sm:mt-0 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              경기도 용인시 수지구 포은대로59번길 40 (분양홍보관)
            </button>
            <div className="text-[#e6f9f9] flex flex-row items-center gap-3 sm:gap-4 mt-1 sm:mt-2">
              <span className="font-bold tracking-widest text-[10px] sm:text-[12px] text-[#00b3b5] border border-[#00b3b5] px-2 py-0.5 sm:px-3 sm:py-1 rounded-sm">전화상담</span>
              <a href="tel:1800-3357" className="font-black text-2xl sm:text-3xl tracking-tighter hover:text-[#00b3b5] transition-colors">
               1800-3357
              </a>
            </div>
            <p className="text-[10px] sm:text-xs text-[#80dfdf]/80 font-bold tracking-widest">상담시간: 09:00 ~ 18:00 (연중무휴)</p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-3 sm:gap-4 max-w-md text-left md:text-right pt-2">
            <p className="leading-relaxed font-medium break-keep text-xs sm:text-sm md:text-base text-[#80dfdf]">
              본 홈페이지의 이미지는 이해를 돕기 위한 컷으로 실제와 차이가 있을 수 있습니다.<br className="hidden md:block"/>
              모든 정보는 분양 홍보관을 통해 최종 확인하시기 바랍니다.
            </p>
            <p className="text-[10px] sm:text-[11px] tracking-widest font-bold text-[#00888a] mt-2 sm:mt-4 uppercase">
              © {new Date().getFullYear()} Signature Gwanggyo 2. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* 13. 모바일 하단 액션 바 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[#002223]/95 backdrop-blur-lg border-t border-[#00888a] z-[100] flex h-16 sm:h-20 pb-safe shadow-[0_-10px_30px_rgba(0,34,35,0.6)]">
        <a href="tel:1800-3357" className="flex-1 flex justify-center items-center gap-2 sm:gap-3 text-[#e6f9f9] font-bold text-base sm:text-lg bg-transparent active:bg-[#004445] transition-colors relative group">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#00b3b5]/20 flex items-center justify-center group-active:bg-[#00b3b5]">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-[#00b3b5] group-active:text-[#002223] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          </div>
          전화상담
          <div className="absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-[#00888a]"></div>
        </a>
        <a href="/#contact" className="flex-1 flex justify-center items-center gap-2 text-[#002223] font-black text-base sm:text-lg bg-[#00b3b5] active:bg-[#009da0] transition-colors shadow-[0_0_20px_rgba(0,179,181,0.5)]">
          관심고객등록
        </a>
      </div>

    </div>
  );
}
