import React from "react";
import { ShieldCheck, Lock } from "lucide-react";

interface SslBadgeProps {
  label: string;
}

export default function SslBadge({ label }: SslBadgeProps) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium tracking-tight bg-sky-50 text-sky-800 border border-sky-100 shadow-sm transition-colors duration-300">
      <div className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
      </div>
      <Lock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
      <span>{label}</span>
    </div>
  );
}
