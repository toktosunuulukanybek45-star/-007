import React, { useState, useEffect } from "react";
import { 
  Language, 
  TRANSLATIONS, 
  Translations 
} from "./types";
import { 
  ShieldCheck, 
  FileText, 
  Clock, 
  CheckCircle, 
  PhoneCall, 
  ChevronDown, 
  Scale, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  User, 
  MessageSquare,
  Lock,
  ArrowUpRight,
  ShieldAlert,
  HelpCircle,
  Globe2
} from "lucide-react";
import SslBadge from "./components/SslBadge";
import DocumentVerifier from "./components/DocumentVerifier";
import DocumentBuilder from "./components/DocumentBuilder";
import LegalMessenger from "./components/LegalMessenger";
import { motion } from "motion/react";

const targetLanguagePrompts: Record<Language, { message: string; confirm: string; dismiss: string }> = {
  [Language.RU]: {
    message: "Мы заметили, что язык вашего браузера — русский. Хотите переключить интерфейс на русский?",
    confirm: "Да, переключить",
    dismiss: "Оставить текущий"
  },
  [Language.KG]: {
    message: "Браузериңиздин тили кыргызча экенин байкадык. Интерфейсти кыргыз тилине которууну каалайсызбы?",
    confirm: "Ооба, которуу",
    dismiss: "Азыркы тил калсын"
  },
  [Language.EN]: {
    message: "We detected your browser language is English. Would you like to switch to English?",
    confirm: "Yes, switch to English",
    dismiss: "Keep current"
  },
  [Language.ZH]: {
    message: "我们检测到您的浏览器语言为中文。是否将界面切换为中文？",
    confirm: "是的，切换为中文",
    dismiss: "保留当前语言"
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>(Language.RU);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Browser language switch proposal state
  const [suggestedLang, setSuggestedLang] = useState<Language | null>(null);
  const [showLangPrompt, setShowLangPrompt] = useState(false);
  
  // Lead Form State
  const [leadName, setLeadName] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadMessage, setLeadMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t: Translations = TRANSLATIONS[lang];

  useEffect(() => {
    const checkBrowserLanguage = () => {
      try {
        const dismissed = localStorage.getItem("lawyer_lang_prompt_dismissed");
        if (dismissed === "true") return;

        const browserLang = navigator.language || (navigator as any).userLanguage || "";
        let detected: Language | null = null;
        const lower = browserLang.toLowerCase();

        if (lower.startsWith("ru")) {
          detected = Language.RU;
        } else if (lower.startsWith("ky") || lower.startsWith("kg")) {
          detected = Language.KG;
        } else if (lower.startsWith("zh")) {
          detected = Language.ZH;
        } else if (lower.startsWith("en")) {
          detected = Language.EN;
        }

        if (detected && detected !== lang) {
          setSuggestedLang(detected);
          setShowLangPrompt(true);
        }
      } catch (e) {
        console.error("Failed to check browser language", e);
      }
    };

    const timer = setTimeout(() => {
      checkBrowserLanguage();
    }, 1500);

    return () => clearTimeout(timer);
  }, [lang]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    setIsSubmitting(true);
    
    // Simulate premium secure API lead database transition
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setLeadName("");
      setLeadPhone("");
      setLeadMessage("");
      
      // Auto-reset state
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  const languageLabels = {
    [Language.RU]: "🇷🇺 Русский",
    [Language.KG]: "🇰🇬 Кыргызча",
    [Language.EN]: "🇬🇧 English",
    [Language.ZH]: "🇨🇳 中文"
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden font-sans text-slate-900 antialiased selection:bg-blue-100 select-none relative">
      
      {/* Sleek Interface Ambient Background Glow Elements */}
      <div className="absolute top-[-5%] right-[-5%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[-5%] w-[450px] h-[450px] bg-indigo-100/30 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[130px] pointer-events-none -z-10" />
      {/* ---------------------------------------------------- */}
      {/* 1. HEADER & PREMIUM NAVIGATION BAR */}
      {/* ---------------------------------------------------- */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo Group */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-md shadow-slate-900/10">
                <Scale className="w-5.5 h-5.5" />
              </div>
              <span className="text-xl font-display font-black tracking-tight text-slate-950 uppercase">
                {t.navLogo}
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-slate-600">
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-slate-950 transition-colors">
                {t.navDashboard}
              </button>
              <button onClick={() => handleScrollTo("verify-section")} className="hover:text-slate-950 transition-colors">
                {t.services.analysis.title}
              </button>
              <button onClick={() => handleScrollTo("builder-section")} className="hover:text-slate-950 transition-colors">
                {t.navDocuments}
              </button>
              <button onClick={() => handleScrollTo("chat-section")} className="hover:text-slate-950 transition-colors text-sky-600 hover:text-sky-700 font-bold">
                {t.navChat}
              </button>
              <button onClick={() => handleScrollTo("advantages-section")} className="hover:text-slate-950 transition-colors">
                {t.navAbout}
              </button>
            </nav>

            {/* Language Switcher & SSL Badges */}
            <div className="hidden lg:flex items-center gap-4">
              <SslBadge label={t.sslStatus} />
              
              {/* Language SwitcherDropdown */}
              <div className="relative group">
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-sans font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors">
                  <Globe2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>{languageLabels[lang]}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute right-0 mt-1.5 w-36 bg-white border border-slate-200/80 rounded-2xl p-1.5 shadow-2xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-300">
                  {Object.values(Language).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLang(l)}
                      className={`w-full text-left px-3 py-2 text-xs font-medium rounded-xl transition-colors ${
                        lang === l ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {languageLabels[l]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile menu triggers */}
            <div className="flex items-center gap-3 md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white px-4 py-6 space-y-4">
            <div className="flex flex-col gap-3">
              <button onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setIsMobileMenuOpen(false); }} className="text-left py-2 text-sm font-medium text-slate-700">
                {t.navDashboard}
              </button>
              <button onClick={() => handleScrollTo("verify-section")} className="text-left py-2 text-sm font-medium text-slate-700">
                {t.services.analysis.title}
              </button>
              <button onClick={() => handleScrollTo("builder-section")} className="text-left py-2 text-sm font-medium text-slate-700">
                {t.navDocuments}
              </button>
              <button onClick={() => handleScrollTo("chat-section")} className="text-left py-2 text-sm font-bold text-sky-600">
                {t.navChat}
              </button>
              <button onClick={() => handleScrollTo("advantages-section")} className="text-left py-2 text-sm font-medium text-slate-700">
                {t.navAbout}
              </button>
            </div>
            
            <div className="h-px bg-slate-100" />
            
            {/* Mobile flags switcher */}
            <div className="grid grid-cols-2 gap-2">
              {Object.values(Language).map((l) => (
                <button
                  key={l}
                  onClick={() => { setLang(l); setIsMobileMenuOpen(false); }}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                    lang === l ? "bg-slate-900 text-white border-slate-900" : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  {languageLabels[l]}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ---------------------------------------------------- */}
      {/* 2. HERO SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="relative overflow-hidden py-16 lg:py-24 bg-gradient-to-b from-sky-50/40 via-white to-slate-50/30">
        
        {/* Ambient background blur circles */}
        <div className="absolute top-1/4 left-1/10 w-[450px] h-[450px] rounded-full bg-sky-200/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-1/5 right-1/10 w-[550px] h-[550px] rounded-full bg-indigo-200/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-6 space-y-6 text-left">
              
              {/* Premium micro badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-display font-semibold tracking-wide bg-slate-900 text-sky-300">
                <CheckCircle className="w-3.5 h-3.5 text-sky-400" />
                {t.heroBadge}
              </div>

              {/* Main premium big typography */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-slate-950 tracking-tight leading-none">
                {t.heroTitle}
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 font-sans font-light leading-relaxed">
                {t.heroSubtitle}
              </p>

              {/* CTA Action Buttons - Double Glassmorphism animation style */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-4">
                <button
                  onClick={() => handleScrollTo("chat-section")}
                  className="px-8 py-4 rounded-2xl text-sm font-sans font-bold bg-slate-900 hover:bg-slate-800 text-white transition-all duration-300 flex items-center justify-center gap-2 group shadow-xl shadow-slate-900/10 scale-100 hover:scale-[1.02]"
                >
                  {t.btnChat}
                  <ArrowUpRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
                
                <button
                  onClick={() => handleScrollTo("verify-section")}
                  className="px-6 py-4 rounded-2xl text-sm font-sans font-medium bg-white/70 hover:bg-white border border-slate-200 text-slate-800 hover:border-slate-300 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-md shadow-sm scale-100 hover:scale-[1.01]"
                >
                  <FileText className="w-4 h-4 text-sky-600" />
                  {t.btnVerify}
                </button>

                <button
                  onClick={() => handleScrollTo("builder-section")}
                  className="px-6 py-4 rounded-2xl text-sm font-sans font-medium bg-white/70 hover:bg-white border border-slate-200 text-slate-800 hover:border-slate-300 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-md shadow-sm scale-100 hover:scale-[1.01]"
                >
                  {t.btnGenerate}
                </button>
              </div>

              {/* Confidentiality seal visual below buttons */}
              <div className="pt-6 flex items-center gap-6 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> 100% Confidential
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                  <Lock className="w-4 h-4 text-slate-400" /> Data encrypted ISO 27001
                </div>
              </div>

            </div>

            {/* Right Column Layout: Personalized Counsel Portrait & Floating Widgets */}
            <div className="lg:col-span-6 relative flex justify-center">
              
              {/* Outer decorative glowing ring */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-sky-400/20 via-indigo-400/10 to-transparent blur-3xl -z-10" />

              <div className="relative w-full max-w-md sm:max-w-lg aspect-[4/5] sm:aspect-[4/5.2] rounded-[32px] overflow-hidden border border-slate-200/60 bg-white/50 p-3 shadow-2xl">
                
                {/* Real-time generated personalized premium advocate illustration */}
                <div className="w-full h-full rounded-[24px] overflow-hidden relative group bg-slate-50">
                  <img
                    src="/src/assets/images/premium_lawyer_1779615107187.png"
                    alt="Старший Адвокат"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[10%] brightness-[103%] group-hover:scale-[1.01] transition-transform duration-700"
                  />
                  
                  {/* Absolute dark glass gradient at portrait bottom */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-6 text-white text-left">
                    <h3 className="text-lg font-sans font-bold tracking-tight">{t.advocateCardName}</h3>
                    <p className="text-xs text-slate-300 font-mono mt-1">{t.advocateCardTitle}</p>
                    <div className="mt-3.5 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                      <span className="text-[10px] font-mono tracking-wide uppercase text-slate-200">{t.advocateCardStatus}</span>
                    </div>
                  </div>
                </div>

                {/* Left Floating Legal Widget */}
                <div className="absolute top-12 -left-6 sm:-left-12 glass-panel p-4 rounded-2xl shadow-xl border border-white/60 text-left max-w-[180px] hidden sm:block animate-bounce-slow">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Contract Audit</span>
                  <div className="flex items-center gap-1.5 mb-1 bg-sky-50 px-2 py-1 rounded-lg">
                    <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0" />
                    <span className="text-sm font-display font-extrabold text-slate-900">98.7%</span>
                  </div>
                  <span className="text-[10px] font-sans text-slate-500 leading-normal">Точность выявления правовых рисков.</span>
                </div>

                {/* Right Floating Legal Widget */}
                <div className="absolute bottom-24 -right-6 sm:-right-12 glass-panel p-4 rounded-2xl shadow-xl border border-white/60 text-left max-w-[180px] hidden sm:block animate-pulse-slow">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 block mb-1">Response Time</span>
                  <div className="flex items-center gap-1.5 mb-1 bg-indigo-50 px-2 py-1 rounded-lg">
                    <Clock className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span className="text-sm font-display font-extrabold text-slate-900">&lt; 30 sec</span>
                  </div>
                  <span className="text-[10px] font-sans text-slate-500 leading-normal">Скорость выработки правовой позиции.</span>
                </div>

              </div>

            </div>

          </div>
        </div>

      </section>

      {/* ---------------------------------------------------- */}
      {/* 3. 3-PRIMARY MODULES / SERVICES SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">{t.servicesTitle}</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 sm:text-4xl mt-3">
              {t.servicesSubtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Consultation Card */}
            <div 
              onClick={() => handleScrollTo("chat-section")}
              className="glass-panel p-8 rounded-3xl border border-slate-200/60 hover:border-sky-500 shadow-lg hover:shadow-2xl transition-all duration-300 text-left cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shadow-inner group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-sans font-bold text-slate-950 mt-6 group-hover:text-sky-600 transition-colors">
                {t.services.consultation.title}
              </h3>
              <p className="mt-3.5 text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.services.consultation.description}
              </p>
            </div>

            {/* Document Generation Card */}
            <div 
              onClick={() => handleScrollTo("builder-section")}
              className="glass-panel p-8 rounded-3xl border border-slate-200/60 hover:border-indigo-500 shadow-lg hover:shadow-2xl transition-all duration-300 text-left cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shadow-inner group-hover:scale-110 transition-transform">
                <FileText className="w-5.h-5" />
              </div>
              <h3 className="text-lg font-sans font-bold text-slate-950 mt-6 group-hover:text-indigo-600 transition-colors">
                {t.services.builder.title}
              </h3>
              <p className="mt-3.5 text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.services.builder.description}
              </p>
            </div>

            {/* Document Analysis Card */}
            <div 
              onClick={() => handleScrollTo("verify-section")}
              className="glass-panel p-8 rounded-3xl border border-slate-200/60 hover:border-slate-900 shadow-lg hover:shadow-2xl transition-all duration-300 text-left cursor-pointer group hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-800 shadow-inner group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-sans font-bold text-slate-950 mt-6 group-hover:text-slate-900 transition-colors">
                {t.services.analysis.title}
              </h3>
              <p className="mt-3.5 text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.services.analysis.description}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 4. HOW IT WORKS SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="py-20 bg-slate-50/50 border-y border-slate-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold">{t.howItWorksTitle}</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 sm:text-4xl mt-3">
              {t.howItWorksSubtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {t.steps.map((step, idx) => (
              <div key={idx} className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm text-left relative overflow-hidden group hover:shadow-md transition-shadow">
                <div className="absolute -right-2 -top-2 opacity-[0.03] text-slate-950 font-display font-black text-8xl pointer-events-none select-none">
                  {idx + 1}
                </div>
                <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center justify-center mb-6">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-sans font-bold text-slate-950 mb-3">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">{step.description}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 5. SEVEN INTERACTIVE SUB-COMPONTENTS SEGMENTS */}
      {/* ---------------------------------------------------- */}
      
      {/* A. Document Verifier */}
      <section className="py-16 bg-white border-b border-slate-200/30">
        <DocumentVerifier t={t} lang={lang} />
      </section>

      {/* B. Document Builder */}
      <section className="py-16 bg-slate-50/20 border-b border-slate-200/30">
        <DocumentBuilder t={t} lang={lang} />
      </section>

      {/* C. Legal Counsel Chat Messenger */}
      <section className="py-16 bg-white border-b border-slate-200/30">
        <LegalMessenger t={t} lang={lang} />
      </section>

      {/* ---------------------------------------------------- */}
      {/* 6. ADVANTAGES GRID (6 Premium cards) */}
      {/* ---------------------------------------------------- */}
      <section id="advantages-section" className="py-20 bg-slate-50/30 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 font-semibold">{t.advantagesTitle}</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 sm:text-4xl mt-3">
              {t.advantagesSubtitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* 1. Confidentiality */}
            <div className="bg-white border border-slate-200/40 hover:border-sky-500 rounded-3xl p-8 shadow-sm transition-all duration-300">
              <span className="inline-flex p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 mb-6">
                <Lock className="w-5.h-5" />
              </span>
              <h3 className="text-base font-sans font-bold text-slate-950 mb-3">
                {t.advantagesList.confidentiality.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.advantagesList.confidentiality.description}
              </p>
            </div>

            {/* 2. Speed */}
            <div className="bg-white border border-slate-200/40 hover:border-sky-500 rounded-3xl p-8 shadow-sm transition-all duration-300">
              <span className="inline-flex p-3 rounded-2xl bg-sky-50 text-sky-600 border border-sky-100 mb-6">
                <Clock className="w-5.h-5" />
              </span>
              <h3 className="text-base font-sans font-bold text-slate-950 mb-3">
                {t.advantagesList.speed.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.advantagesList.speed.description}
              </p>
            </div>

            {/* 3. Modern Analysis */}
            <div className="bg-white border border-slate-200/40 hover:border-sky-500 rounded-3xl p-8 shadow-sm transition-all duration-300">
              <span className="inline-flex p-3 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 mb-6">
                <ShieldAlert className="w-5.h-5" />
              </span>
              <h3 className="text-base font-sans font-bold text-slate-950 mb-3">
                {t.advantagesList.modernAnalysis.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.advantagesList.modernAnalysis.description}
              </p>
            </div>

            {/* 4. Professional preparation */}
            <div className="bg-white border border-slate-200/40 hover:border-sky-500 rounded-3xl p-8 shadow-sm transition-all duration-300">
              <span className="inline-flex p-3 rounded-2xl bg-slate-50 text-slate-800 border border-slate-200 mb-6">
                <FileText className="w-5.h-5" />
              </span>
              <h3 className="text-base font-sans font-bold text-slate-950 mb-3">
                {t.advantagesList.professionalDocs.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.advantagesList.professionalDocs.description}
              </p>
            </div>

            {/* 5. 24/7 Support */}
            <div className="bg-white border border-slate-200/40 hover:border-sky-500 rounded-3xl p-8 shadow-sm transition-all duration-300">
              <span className="inline-flex p-3 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 mb-6">
                <PhoneCall className="w-5.h-5" />
              </span>
              <h3 className="text-base font-sans font-bold text-slate-950 mb-3">
                {t.advantagesList.convenience.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.advantagesList.convenience.description}
              </p>
            </div>

            {/* 6. Languages */}
            <div className="bg-white border border-slate-200/40 hover:border-sky-500 rounded-3xl p-8 shadow-sm transition-all duration-300">
              <span className="inline-flex p-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 mb-6">
                <Globe2 className="w-5.h-5" />
              </span>
              <h3 className="text-base font-sans font-bold text-slate-950 mb-3">
                {t.advantagesList.multilingual.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-sans font-light">
                {t.advantagesList.multilingual.description}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 7. FAQ COMPONENT Accordion */}
      {/* ---------------------------------------------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold">FAQ</span>
            <h2 className="text-3xl font-display font-extrabold text-slate-950 sm:text-4xl mt-3">
              {t.faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {t.faqList.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index} 
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-[#f8fafc]/50 hover:bg-white transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-sans font-bold text-slate-950 flex items-center gap-2.5">
                      <HelpCircle className="w-5 h-5 text-indigo-500 shrink-0" />
                      {faq.question}
                    </span>
                    <span className={`w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 bg-slate-900 border-slate-900 text-white" : ""}`}>
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm text-slate-600 border-t border-slate-100/50 leading-relaxed font-sans font-light">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 8. SECURE CONTACT LEAD CAPTURE FORM */}
      {/* ---------------------------------------------------- */}
      <section className="py-20 bg-slate-50/20 border-t border-slate-200/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-white">
            
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full hologram-glow -z-[1] pointer-events-none"></div>

            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-500 font-semibold flex items-center justify-center gap-1.5 mb-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Secure Legal Transmission Channel
              </span>
              <h3 className="text-2xl font-display font-bold text-slate-950 sm:text-3xl">
                {t.contactsTitle}
              </h3>
              <p className="mt-3 text-sm text-slate-500 font-sans font-light">
                {t.contactsSubtitle}
              </p>
            </div>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-center space-y-3"
              >
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto animate-bounce" />
                <p className="text-sm font-sans font-medium">{t.contactSuccess}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase mb-1.5">{t.contactName}</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Александр"
                        className="w-full pl-9 pr-3.5 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-sm bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-500 uppercase mb-1.5">{t.contactPhone}</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                      <input 
                        type="tel" 
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="+996 (770) 123-456"
                        className="w-full pl-9 pr-3.5 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-sm bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-500 uppercase mb-1.5">{t.contactEmailMsg}</label>
                  <textarea 
                    value={leadMessage}
                    onChange={(e) => setLeadMessage(e.target.value)}
                    rows={3}
                    placeholder="Кратко опишите ситуацию..."
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 focus:border-sky-500 focus:outline-none text-sm bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl text-xs font-mono uppercase tracking-wider bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center gap-2 font-semibold transition-all shadow-lg shadow-slate-900/10"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-sky-400" />
                  )}
                  {t.contactSubmit}
                </button>
              </form>
            )}

          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 9. FOOTER SECTION */}
      {/* ---------------------------------------------------- */}
      <footer className="bg-slate-950 text-white pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-12 mb-12">
            
            {/* Column 1: Info and logo */}
            <div className="md:col-span-2 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-white text-slate-950 flex items-center justify-center">
                  <Scale className="w-5 h-5" />
                </div>
                <span className="text-xl font-display font-black tracking-tight text-white uppercase">
                  {t.navLogo}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans font-light max-w-sm">
                {t.footerAbout}
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-4 text-left">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">{t.footerContacts}</h4>
              <ul className="space-y-2.5 text-xs text-slate-350">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <a href="https://wa.me/996770123456" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{t.footerWhatsApp}</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400"></span>
                  <a href="mailto:support@myadvocate.legal" className="hover:text-white transition-colors">{t.footerEmail}</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Secure Certification ISO info */}
            <div className="space-y-4 text-left">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">Security Credentials</h4>
              <p className="text-[10px] text-slate-400 leading-relaxed font-mono">
                {t.footerSecurityBadge}
              </p>
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> ISO/IEC 27001 COMPLIANT
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-[10px] font-mono text-slate-500">
              {t.footerLegalInfo}
            </p>
            <p className="text-[10px] font-mono text-slate-600">
              Designed according to premier Apple / Harvey LegalTech standards.
            </p>
          </div>

        </div>
      </footer>

      {/* Elegant, Non-Intrusive Floating Language Suggestion Banner */}
      {showLangPrompt && suggestedLang && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-[100] max-w-sm w-[calc(100%-3rem)] bg-white border border-slate-200 shadow-2xl rounded-2xl p-5"
        >
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
              <Globe2 className="w-5 h-5 text-slate-800 animate-pulse" />
            </div>
            <div className="space-y-3">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                  Language Choice • Тил Тандоо
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed font-sans font-semibold mt-1">
                  {targetLanguagePrompts[suggestedLang]?.message || "Switch interface language?"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setLang(suggestedLang);
                    setShowLangPrompt(false);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-all cursor-pointer shadow-sm hover:shadow-md"
                >
                  {targetLanguagePrompts[suggestedLang]?.confirm || "Switch"}
                </button>
                <button
                  onClick={() => {
                    localStorage.setItem("lawyer_lang_prompt_dismissed", "true");
                    setShowLangPrompt(false);
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100 transition-all cursor-pointer"
                >
                  {targetLanguagePrompts[suggestedLang]?.dismiss || "Dismiss"}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

    </div>
  );
}
