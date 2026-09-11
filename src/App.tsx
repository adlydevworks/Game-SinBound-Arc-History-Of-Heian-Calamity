import React, { useState } from 'react';
import { VNPlayer } from './components/VNPlayer';
import { GDDViewer } from './components/GDDViewer';
import { ScriptExporter } from './components/ScriptExporter';
import { SceneId } from './types/vn';
import {
  Gamepad2,
  BookOpen,
  Sparkles,
  Compass,
  Flame,
  Shield,
  Layers,
  ChevronRight,
} from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'player' | 'gdd'>('player');
  const [selectedScene, setSelectedScene] = useState<SceneId>('prologue_eclipse');

  const handlePlayScene = (sceneId: SceneId) => {
    setSelectedScene(sceneId);
    setActiveView('player');
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-red-900/60 selection:text-red-100">
      {/* Top Application Header */}
      <header className="sticky top-0 z-40 bg-neutral-950/90 border-b border-neutral-800/80 backdrop-blur-md px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-900 via-neutral-900 to-black border border-red-700/60 flex items-center justify-center font-cinzel text-xl font-black text-red-100 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
              源
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-cinzel font-black text-lg text-neutral-100 tracking-wider">
                  SINBOUND: Ancient Blood
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-red-950/80 border border-red-800 text-red-400 font-mono font-bold uppercase">
                  Prequel Arc
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-jp">
                Minamoto no Akihiko & The Seven Seals (980 – 1010 AD)
              </p>
            </div>
          </div>

          {/* Primary View Switcher */}
          <div className="flex items-center gap-2 bg-neutral-900 p-1 rounded-xl border border-neutral-800">
            <button
              onClick={() => setActiveView('player')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-cinzel font-bold transition-all ${
                activeView === 'player'
                  ? 'bg-red-900/80 text-white shadow-lg border border-red-700'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Interactive VN Player</span>
            </button>

            <button
              onClick={() => setActiveView('gdd')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-cinzel font-bold transition-all ${
                activeView === 'gdd'
                  ? 'bg-red-900/80 text-white shadow-lg border border-red-700'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Game Design Bible & Scripts</span>
            </button>
          </div>

          {/* Export and Tools */}
          <div className="flex items-center gap-2">
            <ScriptExporter />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeView === 'player' ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-cinzel font-bold text-neutral-100 flex items-center gap-2">
                  <Gamepad2 className="w-5 h-5 text-red-500" />
                  <span>Visual Novel Playback Engine</span>
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Simulating timed choice nodes, procedural sound synthesis, real-time resonance tracking, and branching endings.
                </p>
              </div>

              <button
                onClick={() => setActiveView('gdd')}
                className="text-xs text-red-400 hover:text-red-300 font-cinzel font-semibold flex items-center gap-1 group"
              >
                <span>Read Full 30-Year Timeline & Lore Bible</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" />
              </button>
            </div>

            <VNPlayer
              initialScene={selectedScene}
              onSceneChange={(id) => setSelectedScene(id)}
              onViewScriptDocs={() => setActiveView('gdd')}
            />

            {/* Quick Feature Highlights under Player */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-cinzel font-bold text-neutral-200">Honor / Resolve Meter</span>
                  <p className="text-neutral-400 leading-relaxed">
                    Governs Akihiko’s moral fortitude. High honor unlocks Branch A: The Noble Sacrifice Ending at the Okinawa Stele.
                  </p>
                </div>
              </div>

              <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 flex items-start gap-3">
                <Flame className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-cinzel font-bold text-neutral-200">Sin Resonance (Corruption)</span>
                  <p className="text-neutral-400 leading-relaxed">
                    Increases when parrying True Demons. Maxing resonance triggers Branch B: The Corrupted Sovereign Ending.
                  </p>
                </div>
              </div>

              <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 flex items-start gap-3">
                <Layers className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-cinzel font-bold text-neutral-200">The 7 Great Seals of Japan</span>
                  <p className="text-neutral-400 leading-relaxed">
                    Kyoto (Pride), Edo (Greed), Kabukicho (Lust), Osaka (Gluttony), Hokkaido (Sloth), Yokohama (Envy), Okinawa (Wrath).
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <GDDViewer onPlayScene={handlePlayScene} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-900 bg-neutral-950 py-6 px-6 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-cinzel font-bold text-neutral-400">SINBOUND: Ancient Blood</span>
            <span>•</span>
            <span>Lead Narrative Designer & Visual Novel Script Suite</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <span>Heian Calamity Canon (980 – 1010 AD)</span>
            <span>•</span>
            <span>Modern Bridge: JHDD Protocol (2026 AD)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
