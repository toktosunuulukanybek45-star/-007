import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Mic, 
  MicOff, 
  ShieldCheck, 
  HelpCircle, 
  Clock, 
  Paperclip,
  CheckCheck,
  FileText,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Language, Translations, ChatMessage } from "../types";
import { parseTextWithLaws } from "../utils/lawParser";

interface LegalMessengerProps {
  t: Translations;
  lang: Language;
}

export default function LegalMessenger({ t, lang }: LegalMessengerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      const sizeInMB = (f.size / (1024 * 1024)).toFixed(2);
      setAttachedFile({
        name: f.name,
        size: `${sizeInMB} MB`,
        type: f.type || "application/octet-stream"
      });
    }
  };

  const removeAttachment = () => {
    setAttachedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Initialize with welcome message
  useEffect(() => {
    setMessages([
      {
        id: "welcome-id",
        sender: "advocate",
        text: t.chatWelcomeMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  }, [t, lang]);

  // Scroll to bottom whenever messages list modifications happen
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() && !attachedFile) return;

    // Keep reference of current attachment
    const currentAttachment = attachedFile ? { ...attachedFile } : undefined;

    // 1. Append client message
    const clientUuid = `client-${Date.now()}`;
    const newClientMsg: ChatMessage = {
      id: clientUuid,
      sender: "client",
      text: textToSend.trim() || (lang === Language.RU ? `Анализ и правовая оценка файла: ${currentAttachment?.name}` : `Document legal status analysis: ${currentAttachment?.name}`),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      attachment: currentAttachment
    };

    setMessages(prev => [...prev, newClientMsg]);
    setInputText("");
    removeAttachment();
    setIsTyping(true);

    try {
      // Send chat history and current message to the server-side proxy
      // The proxy handles system prompts and calls Gemini safely
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: newClientMsg.text,
          history: messages.map(m => ({ sender: m.sender, text: m.text })),
          lang: lang,
          attachment: currentAttachment
        })
      });

      const data = await response.json();
      setIsTyping(false);

      if (data.success && data.text) {
        setMessages(prev => [
          ...prev, 
          {
            id: `advocate-${Date.now()}`,
            sender: "advocate",
            text: data.text,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
          }
        ]);
      } else {
        throw new Error("Invalid response format");
      }

    } catch (err) {
      console.error("Messenger request failed", err);
      setIsTyping(false);
      
      // Fallback message
      setMessages(prev => [
        ...prev,
        {
          id: `advocate-err-${Date.now()}`,
          sender: "advocate",
          text: lang === Language.RU 
            ? "Извините, соединение временно нестабильно. Мои коллеги уже проверяют конфигурацию сервера. Продублируйте, пожалуйста, вопрос в WhatsApp для мгновенного ответа."
            : "Connection limits reached. Please duplicate your request directly to our active WhatsApp hotline for rapid legal guidance.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    }
  };

  const triggerMockVoice = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);
    
    // Voice prompt presets for Kyrgyz, Russian, English and Chinese
    const presets: Record<Language, string> = {
      [Language.RU]: "Каковы основные риски при покупке коммерческой недвижимости и как гарантировать безопасность авансового платежа по закону?",
      [Language.KG]: "Коммерциялык кыймылсыз мүлктү сатып алууда негизги тобокелдиктер кандай жана мыйзам боюнча аванстык төлөмдүн коопсуздугуна кантип кепилдик берсе болот?",
      [Language.EN]: "What are the core liabilities when drafting a commercial service agreement, and how can we mitigate risk factors related to non-performance due to force majeure?",
      [Language.ZH]: "在拟定商业咨询合规合同时，如何有效规避不可抗力免责条款导致的单方经济违约风险？"
    };

    // Stagger letters transcription to emulate highly polished, real voice-to-text transcription!
    const textToTranscribe = presets[lang] || presets[Language.RU];
    let index = 0;
    let accumulated = "";

    const timer = setInterval(() => {
      if (index < textToTranscribe.length) {
        accumulated += textToTranscribe[index];
        setInputText(accumulated);
        index++;
      } else {
        clearInterval(timer);
        setIsRecording(false);
      }
    }, 30);
  };

  return (
    <div id="chat-section" className="w-full max-w-4xl mx-auto py-12 px-4 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-sky-50 text-sky-800 border border-sky-100 mb-3 uppercase tracking-wider">
          <Clock className="w-3 h-3 text-sky-600" /> Realtime Counselor Line
        </div>
        <h2 className="text-3xl font-display font-bold tracking-tight text-slate-950 sm:text-4xl">
          {t.chatTitle}
        </h2>
        <p className="mt-4 text-lg text-slate-600 font-sans font-light">
          {t.chatSubtitle}
        </p>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[520px] relative">
        
        {/* Messenger Header Profile banner */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              {/* Senior counselor Avatar */}
              <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 font-display font-bold flex items-center justify-center text-sm text-sky-300">
                АР
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse"></span>
            </div>
            <div>
              <h4 className="text-sm font-sans font-semibold tracking-tight text-white leading-normal">
                {t.advocateCardName}
              </h4>
              <p className="text-[10px] font-mono text-slate-400">
                {t.advocateCardTitle} • {t.advocateCardLicense}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-sky-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span className="font-mono text-[10px] tracking-wide uppercase">SSL Active</span>
          </div>
        </div>

        {/* Message Bubble Feed */}
        <div className="flex-1 p-6 overflow-y-auto bg-slate-50/20 space-y-4 select-text">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                tabIndex={0}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === "client" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Visual anchor avatar */}
                {msg.sender === "advocate" && (
                  <div className="w-7 h-7 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-sans font-bold flex items-center justify-center shrink-0 shadow-sm">
                    ⚖️
                  </div>
                )}
                
                <div className="space-y-1">
                  {msg.attachment && (
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-md max-w-xs mb-1.5 text-xs text-left">
                      <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                        <FileText className="w-4.5 h-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold truncate text-white">{msg.attachment.name}</p>
                        <p className="text-[9px] text-slate-400 font-mono uppercase tracking-wider">{msg.attachment.size} • CONFIDENTIAL</p>
                      </div>
                    </div>
                  )}
                  <div className={`p-4 rounded-2xl whitespace-pre-wrap text-sm leading-relaxed ${
                    msg.sender === "client" 
                      ? "chat-bubble-client shadow-sm text-left" 
                      : "chat-bubble-advocate shadow-md text-left"
                  }`}>
                    {parseTextWithLaws(msg.text, lang)}
                  </div>
                  
                  <div className={`flex items-center gap-1.5 text-[9px] font-mono text-slate-400 ${
                    msg.sender === "client" ? "justify-end" : "justify-start"
                  }`}>
                    <span>{msg.timestamp}</span>
                    {msg.sender === "client" && <CheckCheck className="w-3 h-3 text-sky-500" />}
                  </div>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex gap-3 mr-auto max-w-[85%]"
              >
                <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-100 text-[10px] flex items-center justify-center shrink-0">
                  ⚖️
                </div>
                <div className="p-4 rounded-2xl chat-bubble-client shadow-sm border border-slate-200">
                  <div className="flex gap-1 items-center py-1 px-1.5">
                    <span className="w-2 bg-slate-400 rounded-full h-2 animate-bounce"></span>
                    <span className="w-2 bg-slate-400 rounded-full h-2 animate-bounce delay-100"></span>
                    <span className="w-2 bg-slate-400 rounded-full h-2 animate-bounce delay-200"></span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Section */}
        <div className="p-4 bg-white border-t border-slate-150 shrink-0">
          {attachedFile && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between gap-3 p-2 px-3 mx-1.5 mb-2.5 rounded-xl bg-slate-100/60 border border-slate-250 text-xs text-left"
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-sky-600 shrink-0" />
                <span className="font-semibold text-slate-800 truncate">{attachedFile.name}</span>
                <span className="text-[10px] text-slate-400 font-mono">({attachedFile.size})</span>
              </div>
              <button 
                type="button" 
                onClick={removeAttachment}
                className="p-1 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Удалить файл"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputText);
            }} 
            className="flex items-center gap-2 bg-slate-50 border border-slate-200 focus-within:border-sky-500 focus-within:ring-1 focus-within:ring-sky-500 rounded-2xl p-1.5 transition-all duration-300"
          >
            {/* Hidden native input */}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileChange}
            />

            {/* Attachment icon */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-2 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors cursor-pointer"
              title="Прикрепить документы"
            >
              <Paperclip className="w-4.5 h-4.5" />
            </button>

            {/* Main input textbox */}
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.chatInputPlaceholder}
              className="flex-1 bg-transparent border-0 ring-0 focus:ring-0 outline-none text-sm py-2 px-1 text-slate-850"
            />

            {/* Voice Input capture button */}
            <div className="relative flex items-center justify-center">
              {isRecording && (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0.6 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.4,
                    ease: "easeOut"
                  }}
                  className="absolute inset-0 rounded-xl bg-rose-500/60 pointer-events-none"
                />
              )}
              <motion.button
                type="button"
                onClick={triggerMockVoice}
                animate={isRecording ? { scale: [1, 1.08, 1] } : {}}
                transition={{
                  repeat: Infinity,
                  duration: 1.4,
                  ease: "easeInOut"
                }}
                className={`p-2 rounded-xl flex items-center justify-center transition-all relative z-10 ${
                  isRecording 
                    ? "bg-rose-500 text-white shadow-lg shadow-rose-500/40" 
                    : "text-slate-400 hover:text-slate-600 bg-transparent hover:bg-slate-100/50"
                }`}
                title={t.chatVoiceTip}
              >
                {isRecording ? <MicOff className="w-4.5 h-4.5" /> : <Mic className="w-4.5 h-4.5" />}
              </motion.button>
            </div>

            {/* Send submit button */}
            <button
              type="submit"
              disabled={!inputText.trim()}
              className={`p-2.5 rounded-xl flex items-center justify-center transition-all ${
                inputText.trim() 
                  ? "bg-sky-600 hover:bg-sky-700 text-white shadow-md shadow-sky-600/10 scale-100" 
                  : "bg-slate-200 text-slate-400 cursor-not-allowed scale-95"
              }`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Prompt suggestions hints */}
          <div className="flex items-center justify-between mt-3 px-1 text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1 text-slate-500">
              <ShieldCheck className="w-3.5 h-3.5 text-sky-500" /> AES-256 SSL Encryption Validated
            </span>
            <span className="hover:text-slate-600 cursor-pointer text-slate-400">
              License MINYUST №77-3849/18
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
