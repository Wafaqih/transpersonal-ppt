import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  tone?: 'paper' | 'ivory' | 'teal' | 'navy';
}

export function Card({ children, className = '', tone = 'paper' }: CardProps) {
  const toneClasses: Record<NonNullable<CardProps['tone']>, string> = {
    paper: 'bg-white border border-[#142B45]/12 text-[#142B45]',
    ivory: 'bg-[#EDE8DC]/65 border border-[#142B45]/12 text-[#142B45]',
    teal: 'bg-[#4D827E]/8 border border-[#4D827E]/30 text-[#142B45]',
    navy: 'bg-[#142B45] border border-[#142B45] text-[#F5F2EA]',
  };

  return (
    <div className={`rounded-xl p-5 ${toneClasses[tone]} ${className}`}>
      {children}
    </div>
  );
}

interface RevealCardProps {
  indexLabel: string;
  title: string;
  subtitle: string;
  definition: string;
  example: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function RevealCard({
  indexLabel,
  title,
  subtitle,
  definition,
  example,
  isOpen,
  onToggle,
}: RevealCardProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      className={`group text-left w-full rounded-xl border transition-colors duration-200 p-5 flex flex-col justify-between min-h-[180px] cursor-pointer ${
        isOpen
          ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
          : 'bg-white text-[#142B45] border-[#142B45]/14 hover:border-[#4D827E]'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
            className={`text-xs font-medium tracking-wide tabular-nums ${
              isOpen ? 'text-[#C6A66B]' : 'text-[#4D827E]'
            }`}
          >
            {indexLabel}
          </span>
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium ${
              isOpen ? 'text-[#F5F2EA]/80' : 'text-[#142B45]/60 group-hover:text-[#4D827E]'
            }`}
          >
            {isOpen ? (
              <>
                Tutup <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              </>
            ) : (
              <>
                Buka <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </>
            )}
          </span>
        </div>

        <h3 className="font-display text-xl font-medium tracking-tight leading-snug">
          {title}
        </h3>
        <p
          className={`text-xs mt-1 ${
            isOpen ? 'text-[#F5F2EA]/75' : 'text-[#142B45]/65'
          }`}
        >
          {subtitle}
        </p>
      </div>

      {isOpen ? (
        <div className="mt-4 pt-3.5 border-t border-[#F5F2EA]/18 space-y-2.5">
          <p className="text-sm leading-relaxed text-[#F5F2EA]">{definition}</p>
          <p className="text-xs leading-relaxed text-[#C6A66B]">
            <span className="font-semibold text-[#F5F2EA]">Contoh: </span>
            {example}
          </p>
        </div>
      ) : (
        <div className="mt-4 pt-3 border-t border-[#142B45]/8">
          <p className="text-xs text-[#142B45]/60">
            Ketuk kartu untuk melihat definisi dan contoh singkat.
          </p>
        </div>
      )}
    </button>
  );
}
