import React from 'react';
import { ArrowRight } from 'lucide-react';

export function CoverMotifSvg() {
  return (
    <svg
      viewBox="0 0 360 360"
      className="w-full h-auto max-w-[320px] mx-auto select-none"
      role="img"
      aria-label="Ilustrasi abstrak siluet manusia dan lapisan cahaya kesadaran"
    >
      {/* Concentric horizon arcs representing layered awareness without cliché mandala */}
      <circle cx="180" cy="180" r="154" fill="none" stroke="#142B45" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="180" cy="180" r="118" fill="none" stroke="#4D827E" strokeOpacity="0.22" strokeWidth="1.25" />
      <circle cx="180" cy="180" r="82" fill="#C6A66B" fillOpacity="0.1" stroke="#C6A66B" strokeOpacity="0.45" strokeWidth="1.25" />
      <circle cx="180" cy="148" r="40" fill="#FFFFFF" fillOpacity="0.65" />

      {/* Subtle vertical axis */}
      <line x1="180" y1="26" x2="180" y2="334" stroke="#142B45" strokeOpacity="0.12" strokeDasharray="3 4" strokeWidth="1" />
      <line x1="26" y1="180" x2="334" y2="180" stroke="#142B45" strokeOpacity="0.12" strokeDasharray="3 4" strokeWidth="1" />

      {/* Minimal abstract human silhouette */}
      <circle cx="180" cy="145" r="21" fill="#142B45" />
      <path
        d="M126 258 C128 214, 150 186, 180 186 C210 186, 232 214, 234 258 Z"
        fill="#142B45"
      />
      <path
        d="M152 258 C154 228, 165 208, 180 208 C195 208, 206 228, 208 258"
        fill="none"
        stroke="#C6A66B"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

interface ThinkerPlateProps {
  monogram: string;
  name: string;
  years: string;
  roleLabel: string;
  quote: string;
  workTitle: string;
}

export function ThinkerPlate({
  monogram,
  name,
  years,
  roleLabel,
  quote,
  workTitle,
}: ThinkerPlateProps) {
  return (
    <div className="bg-white border border-[#142B45]/14 rounded-xl p-5 flex flex-col justify-between gap-4">
      <div className="flex items-start gap-4">
        <div
          className="w-16 h-20 rounded-lg bg-[#142B45] text-[#F5F2EA] flex flex-col items-center justify-center shrink-0 border border-[#C6A66B]/40"
          aria-label={`Penanda tokoh ${name}`}
        >
          <span className="font-display text-2xl tracking-tight text-[#C6A66B]">{monogram}</span>
          <span className="text-[10px] tracking-wider text-[#F5F2EA]/70 tabular-nums mt-0.5">
            {years}
          </span>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#4D827E]">{roleLabel}</p>
          <h3 className="font-display text-xl font-medium text-[#142B45] leading-snug mt-0.5">
            {name}
          </h3>
          <p className="text-xs text-[#142B45]/65 mt-1">{workTitle}</p>
        </div>
      </div>

      <div className="pt-3.5 border-t border-[#142B45]/10">
        <p className="font-display italic text-base leading-relaxed text-[#142B45]">
          “{quote}”
        </p>
        <p className="text-[11px] text-[#142B45]/60 mt-1.5">Parafrasa gagasan utama tokoh</p>
      </div>
    </div>
  );
}

interface FlowStep {
  step: string;
  label: string;
  desc: string;
}

interface ExperienceFlowDiagramProps {
  steps: FlowStep[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function ExperienceFlowDiagram({
  steps,
  activeIndex,
  onSelect,
}: ExperienceFlowDiagramProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-stretch">
        {steps.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <div key={item.step} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelect(idx)}
                className={`w-full text-left rounded-xl p-4 border transition-colors duration-200 cursor-pointer h-full flex flex-col justify-between ${
                  active
                    ? 'bg-[#142B45] text-[#F5F2EA] border-[#142B45]'
                    : 'bg-white text-[#142B45] border-[#142B45]/14 hover:border-[#4D827E]'
                }`}
              >
                <span
                  className={`text-xs font-medium tabular-nums ${
                    active ? 'text-[#C6A66B]' : 'text-[#4D827E]'
                  }`}
                >
                  Tahap {item.step}
                </span>
                <span className="font-display text-base font-medium mt-1.5 leading-snug">
                  {item.label}
                </span>
              </button>
              {idx < steps.length - 1 && (
                <ArrowRight
                  className="hidden sm:block w-4 h-4 text-[#4D827E] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[#EDE8DC]/60 border border-[#142B45]/12 rounded-xl p-4">
        <p className="text-xs font-semibold text-[#4D827E] mb-1">
          {steps[activeIndex].step} · {steps[activeIndex].label}
        </p>
        <p className="text-sm leading-relaxed text-[#142B45]">{steps[activeIndex].desc}</p>
      </div>
    </div>
  );
}

interface ConcentricLayer {
  id: string;
  order: string;
  title: string;
  short: string;
  description: string;
}

interface ConcentricLayersDiagramProps {
  layers: ConcentricLayer[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function ConcentricLayersDiagram({
  layers,
  activeId,
  onSelect,
}: ConcentricLayersDiagramProps) {
  // Outer to inner radii matching psychic -> subtle -> causal -> nondual
  const radii = [132, 102, 72, 42];

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 300 300"
        className="w-full max-w-[270px] h-auto"
        role="img"
        aria-label="Diagram lingkaran konsentris empat wilayah transpersonal: Psychic, Subtle, Causal, dan Nondual"
      >
        {layers.map((layer, index) => {
          const r = radii[index];
          const isActive = layer.id === activeId;
          const fills = ['#FFFFFF', '#EDE8DC', '#4D827E', '#142B45'];
          const activeFill = '#142B45';
          const defaultFill = index === 3 ? '#26405E' : fills[index];
          const stroke = isActive ? '#C6A66B' : '#142B45';

          return (
            <g
              key={layer.id}
              onClick={() => onSelect(layer.id)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Pilih wilayah ${layer.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(layer.id);
                }
              }}
            >
              <circle
                cx="150"
                cy="150"
                r={r}
                fill={isActive ? activeFill : defaultFill}
                fillOpacity={isActive ? (index === 0 ? 0.92 : 0.96) : index === 2 ? 0.16 : 0.85}
                stroke={stroke}
                strokeOpacity={isActive ? 1 : 0.28}
                strokeWidth={isActive ? 2.5 : 1.25}
              />
              <text
                x="150"
                y={index === 3 ? 154 : 150 - r + 18}
                textAnchor="middle"
                fontSize={index === 3 ? '12' : '11'}
                fontWeight="600"
                fill={
                  isActive
                    ? '#F5F2EA'
                    : index === 3
                    ? '#F5F2EA'
                    : '#142B45'
                }
              >
                {layer.title}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="text-xs text-[#142B45]/65 mt-2 text-center">
        Klik lapisan lingkaran atau daftar di samping untuk membuka tiap wilayah.
      </p>
    </div>
  );
}
