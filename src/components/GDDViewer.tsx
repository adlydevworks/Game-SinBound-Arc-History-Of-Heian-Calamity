import React, { useState } from 'react';
import {
  GAME_OVERVIEW,
  CORE_METERS_DOCUMENTATION,
  GAMEPLAY_SYSTEMS_DOCUMENTATION,
  TIMELINE_ACT_BREAKDOWN,
  TRUE_DEMONS_DATA,
  COMPANIONS_DATA,
} from '../data/narrativeBible';
import { SCENE_1_PROLOGUE_SCRIPT, SCENE_2_OKINAWA_WRATH_SCRIPT } from '../data/scriptScenes';
import { JapanSealsMap } from './JapanSealsMap';
import {
  BookOpen,
  Scroll,
  Shield,
  Clock,
  Swords,
  Flame,
  Users,
  Map,
  Copy,
  Check,
  Compass,
  FileCode,
  Sparkles,
  Play,
  Heart,
  AlertTriangle,
} from 'lucide-react';
import { SceneId } from '../types/vn';

interface GDDViewerProps {
  onPlayScene?: (sceneId: SceneId) => void;
}

export const GDDViewer: React.FC<GDDViewerProps> = ({ onPlayScene }) => {
  const [activeTab, setActiveTab] = useState<
    'mechanics' | 'timeline' | 'demons' | 'map' | 'companions' | 'scripts'
  >('mechanics');

  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-neutral-950 via-red-950/40 to-neutral-950 border border-neutral-800 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-red-400 uppercase">
              <Sparkles className="w-4 h-4 text-red-500" />
              <span>Official Game Design Document & Narrative Bible</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-cinzel font-black text-neutral-100 tracking-wide crimson-glow">
              {GAME_OVERVIEW.title}
            </h1>
            <p className="text-sm md:text-base text-neutral-300 font-serif italic max-w-3xl">
              "{GAME_OVERVIEW.corePremise}"
            </p>
          </div>

          <div className="flex flex-col gap-2 shrink-0 bg-neutral-900/90 border border-neutral-800 p-4 rounded-xl text-xs">
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-400">Protagonist:</span>
              <span className="font-semibold text-neutral-100 font-jp">
                {GAME_OVERVIEW.protagonist.name} ({GAME_OVERVIEW.protagonist.kanji})
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-400">Setting:</span>
              <span className="font-semibold text-amber-400">Heian Period (980 – 1010 AD)</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-neutral-400">Core Conflict:</span>
              <span className="font-semibold text-red-400">The 7 Seals & Sin Residue</span>
            </div>
          </div>
        </div>

        {/* Subtle Decorative Ink Grid Background */}
        <div className="absolute inset-0 bg-[radial-gradient(#3f3f46_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
      </div>

      {/* Navigation Tab Bar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-800 pb-3">
        <button
          onClick={() => setActiveTab('mechanics')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel font-bold transition-all ${
            activeTab === 'mechanics'
              ? 'bg-red-900/60 text-red-200 border border-red-700 shadow-lg'
              : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>1. Mechanics & System Design</span>
        </button>

        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel font-bold transition-all ${
            activeTab === 'timeline'
              ? 'bg-red-900/60 text-red-200 border border-red-700 shadow-lg'
              : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>2. Chronological Timeline & Acts</span>
        </button>

        <button
          onClick={() => setActiveTab('demons')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel font-bold transition-all ${
            activeTab === 'demons'
              ? 'bg-red-900/60 text-red-200 border border-red-700 shadow-lg'
              : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          <Flame className="w-4 h-4" />
          <span>3. The Seven True Demons</span>
        </button>

        <button
          onClick={() => setActiveTab('map')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel font-bold transition-all ${
            activeTab === 'map'
              ? 'bg-red-900/60 text-red-200 border border-red-700 shadow-lg'
              : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          <Map className="w-4 h-4" />
          <span>4. Leylines & Sealing Map</span>
        </button>

        <button
          onClick={() => setActiveTab('companions')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel font-bold transition-all ${
            activeTab === 'companions'
              ? 'bg-red-900/60 text-red-200 border border-red-700 shadow-lg'
              : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>5. The Four Companions</span>
        </button>

        <button
          onClick={() => setActiveTab('scripts')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-cinzel font-bold transition-all ${
            activeTab === 'scripts'
              ? 'bg-red-900/60 text-red-200 border border-red-700 shadow-lg'
              : 'bg-neutral-900/80 text-neutral-400 hover:text-neutral-200 border border-neutral-800'
          }`}
        >
          <Scroll className="w-4 h-4" />
          <span>6. Production Scripts (2 Full Scenes)</span>
        </button>
      </div>

      {/* TAB 1: VISUAL NOVEL MECHANICS & SYSTEM DESIGN */}
      {activeTab === 'mechanics' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section 1 Header */}
          <div className="bg-neutral-900/70 border border-neutral-800 p-6 rounded-xl">
            <h2 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-amber-500" />
              <span>Section 1: Visual Novel Mechanics & System Design</span>
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-4xl">
              SINBOUND: Ancient Blood combines rich literary prose with dynamic RPG-Lite tension. The protagonist’s journey is governed by three interconnected moral and spiritual meters, tested across dynamic boss nodes and tactical decision trees.
            </p>
          </div>

          {/* 3 Core Meters Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_METERS_DOCUMENTATION.map((item, idx) => (
              <div
                key={idx}
                className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-5 flex flex-col justify-between hover:border-neutral-700 transition"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-3">
                    <span className="font-cinzel font-bold text-base text-neutral-100">
                      {item.meter.split('(')[0]}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded font-mono font-bold"
                      style={{ color: item.color, backgroundColor: `${item.color}15` }}
                    >
                      {item.range}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-300 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="space-y-2 text-xs">
                    <div className="text-neutral-400 font-semibold font-mono uppercase text-[10px]">
                      Core Dynamics & Consequences:
                    </div>
                    {item.mechanics.map((m, mIdx) => (
                      <div key={mIdx} className="text-neutral-300 flex items-start gap-1.5 leading-relaxed">
                        <span className="text-neutral-500">•</span>
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-800 text-[11px] text-neutral-400">
                  <span className="font-semibold text-neutral-300">Gameplay Perk: </span>
                  {item.gameplayBonus}
                </div>
              </div>
            ))}
          </div>

          {/* Boss Encounter Systems */}
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
              <div>
                <h3 className="text-lg font-cinzel font-bold text-neutral-100 flex items-center gap-2">
                  <Swords className="w-5 h-5 text-red-500" />
                  <span>{GAMEPLAY_SYSTEMS_DOCUMENTATION.bossFights.title}</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-1">
                  {GAMEPLAY_SYSTEMS_DOCUMENTATION.bossFights.summary}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GAMEPLAY_SYSTEMS_DOCUMENTATION.bossFights.pillars.map((pillar, idx) => (
                <div key={idx} className="bg-neutral-950 p-5 rounded-lg border border-neutral-800/80 space-y-3">
                  <div className="font-cinzel font-bold text-sm text-red-400 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    <span>{pillar.name}</span>
                  </div>
                  <p className="text-xs text-neutral-300 leading-relaxed">{pillar.details}</p>
                  {pillar.outcomes && (
                    <div className="text-xs text-amber-300/90 bg-amber-950/20 p-2.5 rounded border border-amber-900/30">
                      <span className="font-semibold">Strategic Impact: </span>
                      {pillar.outcomes}
                    </div>
                  )}
                  {pillar.commands && (
                    <div className="space-y-1.5 pt-2 border-t border-neutral-800">
                      <span className="text-[10px] uppercase font-mono text-neutral-400">Available Orders:</span>
                      {pillar.commands.map((cmd, cIdx) => (
                        <div key={cIdx} className="text-[11px] text-neutral-300 leading-tight">
                          • {cmd}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CHRONOLOGICAL TIMELINE & ACT BREAKDOWN */}
      {activeTab === 'timeline' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-neutral-900/70 border border-neutral-800 p-6 rounded-xl flex items-center justify-between">
            <div>
              <h2 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2 mb-1">
                <Clock className="w-5 h-5 text-red-500" />
                <span>Section 2: Complete Chronological Timeline & Chapter Breakdown</span>
              </h2>
              <p className="text-xs text-neutral-400">
                Minamoto no Akihiko’s entire life journey spanning 30 years from 980 AD to the 1010 AD sacrifice and the 2026 JHDD modern bridge.
              </p>
            </div>
          </div>

          <div className="relative border-l-2 border-neutral-800 ml-4 pl-6 space-y-8">
            {TIMELINE_ACT_BREAKDOWN.map((act, idx) => (
              <div key={idx} className="relative group">
                {/* Timeline node icon */}
                <div className="absolute -left-[35px] top-1.5 w-6 h-6 rounded-full bg-neutral-950 border-2 border-red-600 flex items-center justify-center text-[10px] font-bold text-red-400 font-mono">
                  {idx + 1}
                </div>

                <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="px-2 py-0.5 rounded bg-red-950 border border-red-800 text-red-400 font-mono text-xs font-bold">
                        {act.act} ({act.year})
                      </span>
                      <h3 className="text-lg font-cinzel font-bold text-neutral-100">
                        {act.title}
                      </h3>
                    </div>
                    <span className="text-xs text-neutral-400 flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-amber-400" />
                      Setting: {act.setting}
                    </span>
                  </div>

                  <div className="space-y-4">
                    {act.events.map((evt, eIdx) => (
                      <div key={eIdx} className="bg-neutral-950 p-4 rounded-lg border border-neutral-800/80">
                        <div className="font-cinzel font-bold text-sm text-amber-300/90 mb-1">
                          {evt.title}
                        </div>
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          {evt.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: THE SEVEN TRUE DEMONS & CAMPAIGNS */}
      {activeTab === 'demons' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-neutral-900/70 border border-neutral-800 p-6 rounded-xl">
            <h2 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2 mb-1">
              <Flame className="w-5 h-5 text-red-500" />
              <span>Act III Campaign Dossiers: The Seven True Demons (七大罪の討伐戦)</span>
            </h2>
            <p className="text-xs text-neutral-400">
              Detailed breakdown of all 7 True Demon encounters fought in strict chronological order across Japan (1006 – 1010 AD).
            </p>
          </div>

          <div className="space-y-6">
            {TRUE_DEMONS_DATA.map((demon, index) => (
              <div
                key={demon.id}
                className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-red-950 border border-red-800 flex items-center justify-center font-cinzel font-bold text-red-400 text-xs">
                      #{index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-cinzel font-bold text-neutral-100 flex items-center gap-2">
                        <span>{demon.sin}</span>
                        <span className="text-xs text-red-400 font-jp font-semibold">
                          ({demon.japaneseSin})
                        </span>
                      </h3>
                      <div className="text-xs text-neutral-400">
                        {demon.location} • Modern: {demon.modernEquivalent}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-950 border border-neutral-800 text-amber-300">
                      Seal Relic: {demon.sealItem}
                    </span>
                  </div>
                </div>

                <div className="text-sm font-semibold text-red-400 font-jp">
                  Demon True Title: {demon.demonName}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-neutral-950 p-4 rounded-lg border border-neutral-800">
                    <span className="text-neutral-400 font-bold font-mono uppercase text-[10px] block mb-1">
                      Origin & Manifestation:
                    </span>
                    <p className="text-neutral-300 leading-relaxed">{demon.lore}</p>
                  </div>

                  <div className="bg-neutral-950 p-4 rounded-lg border border-neutral-800">
                    <span className="text-neutral-400 font-bold font-mono uppercase text-[10px] block mb-1">
                      Boss Mechanics & Tactical Command:
                    </span>
                    <p className="text-neutral-300 leading-relaxed">{demon.battleTactics}</p>
                  </div>

                  <div className="bg-red-950/20 p-4 rounded-lg border border-red-900/40">
                    <span className="text-red-400 font-bold font-mono uppercase text-[10px] block mb-1">
                      Tragic Price & Companion Toll:
                    </span>
                    <p className="text-red-200/90 leading-relaxed">{demon.tragicCost}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: LEYLINES & SEALING MAP */}
      {activeTab === 'map' && (
        <div className="space-y-6 animate-fadeIn">
          <JapanSealsMap />
        </div>
      )}

      {/* TAB 5: THE FOUR COMPANIONS */}
      {activeTab === 'companions' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-neutral-900/70 border border-neutral-800 p-6 rounded-xl">
            <h2 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2 mb-1">
              <Users className="w-5 h-5 text-cyan-400" />
              <span>Dramatis Personae: The Four Legendary Companions</span>
            </h2>
            <p className="text-xs text-neutral-400">
              The tragic heroes recruited during Act II who walk willingly into the fires of the Heian Calamity with Minamoto no Akihiko.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMPANIONS_DATA.map((comp) => (
              <div
                key={comp.id}
                className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-3">
                    <div>
                      <h3 className="text-lg font-cinzel font-bold text-neutral-100">
                        {comp.name}
                      </h3>
                      <div className="text-xs font-jp text-cyan-400 font-medium">
                        {comp.kanji} • {comp.role}
                      </div>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-neutral-950 border border-neutral-800 text-neutral-300">
                      {comp.weapon}
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-semibold text-neutral-400 uppercase text-[10px] block mb-0.5">
                        Backstory & Burden:
                      </span>
                      <p className="text-neutral-300 leading-relaxed">{comp.backstory}</p>
                    </div>

                    <div className="bg-neutral-950 p-3 rounded border border-neutral-800">
                      <span className="font-semibold text-amber-400 uppercase text-[10px] block mb-0.5">
                        Campfire Loyalty Quest:
                      </span>
                      <p className="text-neutral-300 leading-relaxed">{comp.loyaltyQuest}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 text-xs text-red-300/90 bg-red-950/20 p-2.5 rounded border border-red-900/30">
                  <span className="font-semibold text-red-400">Sacrificial Outcome: </span>
                  {comp.sacrificeOutcome}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: PRODUCTION SCRIPTS (2 FULL SCENES) */}
      {activeTab === 'scripts' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-neutral-900/70 border border-neutral-800 p-6 rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2 mb-1">
                <Scroll className="w-5 h-5 text-red-500" />
                <span>Section 3: Full Production Visual Novel Script Examples</span>
              </h2>
              <p className="text-xs text-neutral-400 max-w-2xl">
                Two complete, production-ready script examples formatted with standard visual novel engine markup cues: [BG: ...], [BGM: ...], [SFX: ...], and [Character Portrait: ...].
              </p>
            </div>

            {onPlayScene && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onPlayScene('prologue_eclipse')}
                  className="px-3 py-1.5 rounded-lg bg-red-900/80 hover:bg-red-800 text-white text-xs font-semibold flex items-center gap-1.5 border border-red-700 transition"
                >
                  <Play className="w-3.5 h-3.5" />
                  Play Scene 1
                </button>
                <button
                  onClick={() => onPlayScene('okinawa_wrath_sealing')}
                  className="px-3 py-1.5 rounded-lg bg-amber-900/80 hover:bg-amber-800 text-amber-200 text-xs font-semibold flex items-center gap-1.5 border border-amber-700 transition"
                >
                  <Play className="w-3.5 h-3.5" />
                  Play Scene 2
                </button>
              </div>
            )}
          </div>

          {/* SCRIPT 1: PROLOGUE */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-lg font-cinzel font-bold text-neutral-100 flex items-center gap-2">
                  <span>Scene 1: The Eclipse Birth & Childhood Turning Point (980 – 990 AD)</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Setting initial stats through the village well bully encounter.
                </p>
              </div>

              <button
                onClick={() =>
                  handleCopy(
                    SCENE_1_PROLOGUE_SCRIPT.map(
                      (l) =>
                        `${l.bgCue ? l.bgCue + '\n' : ''}${l.bgmCue ? l.bgmCue + '\n' : ''}${
                          l.portraitCue ? l.portraitCue + '\n' : ''
                        }${l.speaker ? l.speaker + ': ' : ''}${l.text}`
                    ).join('\n\n'),
                    'scene1'
                  )
                }
                className="px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-xs font-mono text-neutral-300 flex items-center gap-1.5"
              >
                {copiedSection === 'scene1' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSection === 'scene1' ? 'Copied' : 'Copy Scene 1'}</span>
              </button>
            </div>

            <div className="space-y-4 font-mono text-xs max-h-[480px] overflow-y-auto pr-3 bg-neutral-950 p-4 rounded-lg border border-neutral-800/80">
              {SCENE_1_PROLOGUE_SCRIPT.map((line) => (
                <div key={line.id} className="border-b border-neutral-900 pb-3 space-y-1">
                  {line.bgCue && <div className="text-neutral-500">{line.bgCue}</div>}
                  {line.bgmCue && <div className="text-amber-500/80">{line.bgmCue}</div>}
                  {line.sfxCue && <div className="text-red-400">[SFX: {line.sfxCue.toUpperCase()}]</div>}
                  {line.portraitCue && <div className="text-cyan-400">{line.portraitCue}</div>}
                  <div className="text-neutral-200 font-sans font-medium text-sm pt-1">
                    {line.speaker && <span className="font-bold text-amber-400 mr-2">{line.speaker}:</span>}
                    {line.text}
                  </div>
                  {line.japaneseText && (
                    <div className="text-neutral-500 text-xs font-jp">{line.japaneseText}</div>
                  )}
                  {line.choiceNode && (
                    <div className="mt-2 p-3 bg-red-950/30 border border-red-800/50 rounded space-y-2">
                      <div className="font-bold text-red-300 uppercase tracking-wider text-[11px]">
                        {line.choiceNode.prompt} (Time Limit: {line.choiceNode.timeLimitSeconds}s)
                      </div>
                      {line.choiceNode.options.map((opt) => (
                        <div key={opt.id} className="pl-2 border-l-2 border-red-600 text-neutral-300">
                          <div className="font-semibold text-neutral-100">{opt.label}</div>
                          <div className="text-neutral-400 text-[11px]">{opt.description}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SCRIPT 2: OKINAWA WRATH SEALS */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <div>
                <h3 className="text-lg font-cinzel font-bold text-neutral-100 flex items-center gap-2">
                  <span>Scene 2: The Final Sealing Ritual of Wrath in Okinawa (1010 AD)</span>
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Branch A (Noble Sacrifice Ending) vs Branch B (Corrupted Sovereign Ending).
                </p>
              </div>

              <button
                onClick={() =>
                  handleCopy(
                    SCENE_2_OKINAWA_WRATH_SCRIPT.map(
                      (l) =>
                        `${l.branchTag ? '[' + l.branchTag + ']\n' : ''}${l.bgCue ? l.bgCue + '\n' : ''}${
                          l.bgmCue ? l.bgmCue + '\n' : ''
                        }${l.portraitCue ? l.portraitCue + '\n' : ''}${l.speaker ? l.speaker + ': ' : ''}${l.text}`
                    ).join('\n\n'),
                    'scene2'
                  )
                }
                className="px-3 py-1 rounded bg-neutral-800 hover:bg-neutral-700 text-xs font-mono text-neutral-300 flex items-center gap-1.5"
              >
                {copiedSection === 'scene2' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSection === 'scene2' ? 'Copied' : 'Copy Scene 2'}</span>
              </button>
            </div>

            <div className="space-y-4 font-mono text-xs max-h-[480px] overflow-y-auto pr-3 bg-neutral-950 p-4 rounded-lg border border-neutral-800/80">
              {SCENE_2_OKINAWA_WRATH_SCRIPT.map((line) => (
                <div key={line.id} className="border-b border-neutral-900 pb-3 space-y-1">
                  {line.branchTag && (
                    <span className="inline-block px-2 py-0.5 rounded bg-amber-950 text-amber-200 border border-amber-800 font-bold text-[10px] mb-1">
                      {line.branchTag}
                    </span>
                  )}
                  {line.bgCue && <div className="text-neutral-500">{line.bgCue}</div>}
                  {line.bgmCue && <div className="text-amber-500/80">{line.bgmCue}</div>}
                  {line.sfxCue && <div className="text-red-400">[SFX: {line.sfxCue.toUpperCase()}]</div>}
                  {line.portraitCue && <div className="text-cyan-400">{line.portraitCue}</div>}
                  <div className="text-neutral-200 font-sans font-medium text-sm pt-1">
                    {line.speaker && <span className="font-bold text-amber-400 mr-2">{line.speaker}:</span>}
                    {line.text}
                  </div>
                  {line.japaneseText && (
                    <div className="text-neutral-500 text-xs font-jp">{line.japaneseText}</div>
                  )}
                  {line.choiceNode && (
                    <div className="mt-2 p-3 bg-red-950/30 border border-red-800/50 rounded space-y-2">
                      <div className="font-bold text-red-300 uppercase tracking-wider text-[11px]">
                        {line.choiceNode.prompt} (Time Limit: {line.choiceNode.timeLimitSeconds}s)
                      </div>
                      {line.choiceNode.options.map((opt) => (
                        <div key={opt.id} className="pl-2 border-l-2 border-red-600 text-neutral-300">
                          <div className="font-semibold text-neutral-100">{opt.label}</div>
                          <div className="text-neutral-400 text-[11px]">{opt.description}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {line.isEndingScreen && (
                    <div className="p-3 bg-amber-950/40 border border-amber-700/60 rounded text-amber-200 font-sans">
                      <div className="font-cinzel font-bold text-sm">{line.endingTitle}</div>
                      <div className="text-xs text-neutral-300">{line.endingSubtitle}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
