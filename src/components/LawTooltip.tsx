import React, { useState } from "react";
import { BookOpen, Scale, ExternalLink } from "lucide-react";
import { LawItem } from "../data/legislation";
import { Language } from "../types";

interface LawTooltipProps {
  law: LawItem;
  text: string;
  lang: Language;
}

export default function LawTooltip({ law, text, lang }: LawTooltipProps) {
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  const titleText = law.title[lang] || law.title[Language.RU];
  const sourceText = law.source[lang] || law.source[Language.RU];
  const bodyText = law.text[lang] || law.text[Language.RU];

  const footerText: Record<Language, string> = {
    [Language.RU]: "⚖️ Законодательство Кыргызской Республики",
    [Language.KG]: "⚖️ Кыргыз Республикасынын укуктук базасы",
    [Language.EN]: "⚖️ Legislation of the Kyrgyz Republic",
    [Language.ZH]: "⚖️ 吉尔吉斯共和国法律条款"
  };

  const closeButtonText: Record<Language, string> = {
    [Language.RU]: "Закрыть",
    [Language.KG]: "Жабуу",
    [Language.EN]: "Close",
    [Language.ZH]: "关闭"
  };

  const handleMobileClick = (e: React.MouseEvent) => {
    // On mobile devices, toggle a clean overlay modal so they don't lose tooltip functionality due to hover absence
    if (window.innerWidth < 768) {
      e.preventDefault();
      e.stopPropagation();
      setIsOpenMobile(!isOpenMobile);
    }
  };

  return (
    <>
      <span
        onClick={handleMobileClick}
        className="relative inline-block group cursor-help border-b-2 border-dashed border-sky-400 bg-sky-50/40 text-sky-800 font-semibold px-1 py-0.5 rounded transition-all duration-200 hover:bg-sky-100/60 hover:text-sky-900 shadow-sm"
        title="Наведите для просмотра закона • Hover to view legislation text"
      >
        <span className="inline-flex items-center gap-1">
          <Scale className="w-3 h-3 text-sky-500 shrink-0 inline-block align-middle" />
          {text}
        </span>

        {/* Desktop Tooltip Hover box */}
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-250 ease-out pointer-events-none z-50 w-80 sm:w-96 text-left whitespace-normal shadow-2xl rounded-2xl border border-slate-800 bg-slate-950 p-4.5 text-white select-none">
          {/* Arrow */}
          <span className="absolute top-full left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-slate-950 border-r border-b border-slate-800 rotate-45 -mt-1.5 z-40"></span>
          
          <span className="relative z-50 block space-y-2">
            <span className="flex items-start justify-between gap-1.5">
              <span className="font-display font-semibold text-sky-300 text-sm leading-snug">
                {titleText}
              </span>
              <BookOpen className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            </span>
            
            <span className="inline-block text-[9px] font-mono tracking-wider text-slate-400 uppercase bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
              {sourceText}
            </span>

            <span className="block border-t border-slate-800 my-1"></span>

            <span className="block text-slate-200 text-xs leading-relaxed font-sans max-h-48 overflow-y-auto pr-1 select-text whitespace-pre-wrap">
              {bodyText}
            </span>

            <span className="block pt-1.5 border-t border-slate-800 text-[10px] text-slate-400 font-mono tracking-wide text-right">
              {footerText[lang] || footerText[Language.RU]}
            </span>
          </span>
        </span>
      </span>

      {/* Mobile Drawer/Modal Fallback */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-55 flex items-end justify-center bg-black/50 p-4 select-none animate-fade-in" onClick={() => setIsOpenMobile(false)}>
          <div 
            className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-t-3xl rounded-b-xl shadow-2xl p-6 space-y-4 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sky-300 text-base leading-snug">
                  {titleText}
                </h4>
                <p className="inline-block text-[10px] font-mono text-slate-400 uppercase bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                  {sourceText}
                </p>
              </div>
              <button 
                onClick={() => setIsOpenMobile(false)}
                className="p-1 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white"
              >
                <BookOpen className="w-5 h-5 text-sky-400" />
              </button>
            </div>

            <div className="border-t border-slate-800"></div>

            <div className="text-slate-200 text-xs leading-relaxed max-h-60 overflow-y-auto pr-1 select-text whitespace-pre-wrap">
              {bodyText}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">
                {footerText[lang] || footerText[Language.RU]}
              </span>
              <button
                type="button"
                onClick={() => setIsOpenMobile(false)}
                className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold"
              >
                {closeButtonText[lang] || closeButtonText[Language.RU]}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
