import React, { useState } from 'react';
import { TRUE_DEMONS_DATA } from '../data/narrativeBible';
import { TrueDemon } from '../types/vn';
import { ShieldAlert, Compass, MapPin, Sparkles, Flame, Eye } from 'lucide-react';

interface JapanSealsMapProps {
  onSelectDemon?: (demon: TrueDemon) => void;
}

export const JapanSealsMap: React.FC<JapanSealsMapProps> = ({ onSelectDemon }) => {
  const [selectedDemon, setSelectedDemon] = useState<TrueDemon>(TRUE_DEMONS_DATA[0]);

  // Coordinates normalized for SVG viewport 800 x 550
  const mapNodes: Record<string, { x: number; y: number; label: string }> = {
    sloth_hokkaido: { x: 620, y: 110, label: 'Hokkaido (Sloth)' },
    envy_yokohama: { x: 530, y: 345, label: 'Yokohama (Envy)' },
    greed_edo: { x: 545, y: 325, label: 'Tokyo / Edo (Greed)' },
    lust_kabukicho: { x: 525, y: 310, label: 'Kabukichō (Lust)' },
    pride_kyoto: { x: 410, y: 350, label: 'Kyoto (Pride)' },
    gluttony_osaka: { x: 395, y: 375, label: 'Osaka (Gluttony)' },
    wrath_okinawa: { x: 170, y: 490, label: 'Okinawa (Wrath)' },
  };

  const handleNodeClick = (demon: TrueDemon) => {
    setSelectedDemon(demon);
    if (onSelectDemon) onSelectDemon(demon);
  };

  return (
    <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 shadow-2xl backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-neutral-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Leyline Alignment (1006 – 1010 AD)</span>
          </div>
          <h3 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2 mt-1">
            <span>The Seven Great Seals of Japan (七大封印結界)</span>
          </h3>
          <p className="text-sm text-neutral-400 max-w-2xl mt-1">
            The archipelago-wide spiritual cage engineered by Minamoto no Akihiko to bind the immortal Sin Residue of the Seven True Demons.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-neutral-950 px-3 py-2 rounded-lg border border-neutral-800 text-xs">
          <span className="flex items-center gap-1.5 text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            Ancient Heian Seal Active
          </span>
          <span className="text-neutral-600">|</span>
          <span className="flex items-center gap-1.5 text-red-400">
            <ShieldAlert className="w-3.5 h-3.5" />
            2026 Resurgence Warning
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Map Canvas */}
        <div className="lg:col-span-7 bg-neutral-950/80 rounded-lg border border-neutral-800/80 p-4 relative overflow-hidden flex flex-col items-center justify-center min-h-[420px]">
          {/* Subtle stylized Japan map background representation */}
          <svg
            viewBox="0 0 800 550"
            className="w-full h-auto max-h-[440px] select-none"
            aria-label="Map of the Seven Seals of Japan"
          >
            <defs>
              <linearGradient id="leylineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#eab308" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Stylized Island Silhouettes */}
            {/* Hokkaido */}
            <path
              d="M 570 60 Q 640 40 680 90 Q 690 140 640 160 Q 590 160 560 120 Z"
              fill="#18181b"
              stroke="#27272a"
              strokeWidth="2"
            />
            {/* Honshu Arc */}
            <path
              d="M 560 160 Q 520 220 540 280 Q 570 330 520 370 Q 450 380 390 390 Q 320 370 290 350 Q 340 330 430 310 Q 490 280 500 210 Z"
              fill="#18181b"
              stroke="#27272a"
              strokeWidth="2"
            />
            {/* Shikoku */}
            <path
              d="M 360 400 Q 420 400 410 430 Q 350 435 345 410 Z"
              fill="#18181b"
              stroke="#27272a"
              strokeWidth="1.5"
            />
            {/* Kyushu */}
            <path
              d="M 270 370 Q 310 380 300 440 Q 250 460 240 400 Z"
              fill="#18181b"
              stroke="#27272a"
              strokeWidth="1.5"
            />
            {/* Ryukyu / Okinawa Chain */}
            <path
              d="M 140 505 Q 175 480 195 500 Q 185 520 150 515 Z"
              fill="#18181b"
              stroke="#27272a"
              strokeWidth="1.5"
            />

            {/* Connecting Spiritual Leylines */}
            <polyline
              points="620,110 545,325 525,310 530,345 410,350 395,375 170,490"
              fill="none"
              stroke="url(#leylineGrad)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity="0.85"
            />

            {/* Map Nodes for the 7 Demons */}
            {TRUE_DEMONS_DATA.map((demon) => {
              const pos = mapNodes[demon.id];
              if (!pos) return null;
              const isSelected = selectedDemon.id === demon.id;

              return (
                <g
                  key={demon.id}
                  className="cursor-pointer transition-transform hover:scale-110"
                  onClick={() => handleNodeClick(demon)}
                >
                  {/* Ripple pulse circle */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={isSelected ? 18 : 10}
                    className={`${isSelected ? 'fill-red-500/20 stroke-red-500' : 'fill-amber-500/15 stroke-amber-500/60'}`}
                    strokeWidth="1.5"
                  />
                  {isSelected && (
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="26"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                      className="animate-spin"
                      style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                    />
                  )}
                  {/* Center Node dot */}
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="6"
                    fill={isSelected ? '#ef4444' : '#f59e0b'}
                    filter="url(#glow)"
                  />
                  {/* Label */}
                  <text
                    x={pos.x}
                    y={pos.y - 14}
                    textAnchor="middle"
                    className={`text-[11px] font-cinzel font-semibold select-none ${
                      isSelected ? 'fill-red-400 font-bold' : 'fill-neutral-300'
                    }`}
                  >
                    {demon.sin.split(' ')[0]}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 22}
                    textAnchor="middle"
                    className="text-[9px] fill-neutral-400 select-none"
                  >
                    {demon.location.split(' ')[0]}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="absolute bottom-3 left-4 text-[11px] text-neutral-400 flex items-center gap-4 bg-neutral-900/90 px-3 py-1.5 rounded border border-neutral-800">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block"></span> Current Focus</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span> Leyline Pillar</span>
            <span>Click any node to inspect campaign details</span>
          </div>
        </div>

        {/* Selected Demon Regional Dossier */}
        <div className="lg:col-span-5 bg-neutral-950 rounded-lg border border-neutral-800 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
              <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-widest font-mono">
                <Flame className="w-4 h-4 text-red-500" />
                <span>Campaign Seal #{TRUE_DEMONS_DATA.findIndex((d) => d.id === selectedDemon.id) + 1} of 7</span>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-amber-300 font-jp">
                {selectedDemon.japaneseSin}
              </span>
            </div>

            <h4 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center justify-between">
              <span>{selectedDemon.sin}</span>
              <span className="text-xs text-neutral-400 font-sans font-normal">{selectedDemon.location}</span>
            </h4>

            <div className="mt-1 text-sm font-semibold text-red-400 font-jp">
              {selectedDemon.demonName}
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="bg-neutral-900/90 p-3 rounded border border-neutral-800">
                <div className="text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-amber-400" />
                  Demonic Manifestation & Origin
                </div>
                <p className="text-neutral-300 leading-relaxed">{selectedDemon.lore}</p>
              </div>

              <div className="bg-neutral-900/90 p-3 rounded border border-neutral-800">
                <div className="text-neutral-400 font-semibold mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  Battle Tactics & Timed Nodes
                </div>
                <p className="text-neutral-300 leading-relaxed">{selectedDemon.battleTactics}</p>
              </div>

              <div className="bg-red-950/20 p-3 rounded border border-red-900/40">
                <div className="text-red-400 font-semibold mb-1 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                  Tragic Sealing Price & Companion Sacrifice
                </div>
                <p className="text-red-200/90 leading-relaxed">{selectedDemon.tragicCost}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
            <span className="flex items-center gap-1 text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Modern Equivalent: {selectedDemon.modernEquivalent}
            </span>
            <span className="font-mono text-[11px] text-amber-400/90">
              Relic: {selectedDemon.sealItem}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
