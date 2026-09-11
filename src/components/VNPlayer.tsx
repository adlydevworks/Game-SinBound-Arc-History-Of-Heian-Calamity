import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PlayerStats, ScriptLine, SceneId } from '../types/vn';
import { SCENE_1_PROLOGUE_SCRIPT, SCENE_2_OKINAWA_WRATH_SCRIPT } from '../data/scriptScenes';
import { soundEngine } from '../utils/audioSynthesizer';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  BookOpen,
  FastForward,
  Play,
  Pause,
  Clock,
  Shield,
  Heart,
  Flame,
  AlertTriangle,
  Sparkles,
  ChevronRight,
} from 'lucide-react';

interface VNPlayerProps {
  initialScene?: SceneId;
  onSceneChange?: (sceneId: SceneId) => void;
  onViewScriptDocs?: () => void;
}

export const VNPlayer: React.FC<VNPlayerProps> = ({
  initialScene = 'prologue_eclipse',
  onSceneChange,
  onViewScriptDocs,
}) => {
  const [currentSceneId, setCurrentSceneId] = useState<SceneId>(initialScene);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Player Stats
  const [stats, setStats] = useState<PlayerStats>({
    honor: 50,
    companionBond: 60,
    sinResonance: 15,
  });

  // History backlog for VN readers
  const [history, setHistory] = useState<ScriptLine[]>([]);
  const [isBacklogOpen, setIsBacklogOpen] = useState<boolean>(false);

  // Auto-play and audio state
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  // Timed choice countdown state
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Active script sequence
  const script: ScriptLine[] =
    currentSceneId === 'prologue_eclipse'
      ? SCENE_1_PROLOGUE_SCRIPT
      : SCENE_2_OKINAWA_WRATH_SCRIPT;

  const currentLine: ScriptLine | undefined = script[currentIndex] || script[0];

  // Switch scenes cleanly
  const loadScene = (sceneId: SceneId) => {
    setCurrentSceneId(sceneId);
    setCurrentIndex(0);
    setHistory([]);
    if (sceneId === 'prologue_eclipse') {
      setStats({ honor: 40, companionBond: 50, sinResonance: 15 });
    } else {
      setStats({ honor: 70, companionBond: 85, sinResonance: 80 });
    }
    if (onSceneChange) onSceneChange(sceneId);
  };

  // Play sound cue when a line changes
  useEffect(() => {
    if (currentLine?.sfxCue) {
      soundEngine.playSFX(currentLine.sfxCue);
    }
    // Update backlog
    if (currentLine && !history.some((h) => h.id === currentLine.id)) {
      setHistory((prev) => [...prev, currentLine]);
    }
  }, [currentIndex, currentSceneId]);

  // Handle Timed Choice Node timer
  useEffect(() => {
    if (currentLine?.choiceNode?.timeLimitSeconds) {
      setTimeLeft(currentLine.choiceNode.timeLimitSeconds);
      const startTime = Date.now();
      const totalSeconds = currentLine.choiceNode.timeLimitSeconds;

      timerRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        const remaining = Math.max(0, totalSeconds - elapsed);
        setTimeLeft(Math.round(remaining * 10) / 10);

        // Periodic heartbeat sound for tension
        if (remaining > 0 && Math.floor(elapsed * 2) % 2 === 0) {
          soundEngine.playSFX('heartbeat');
        }

        if (remaining <= 0) {
          if (timerRef.current) clearInterval(timerRef.current);
          // Auto-select first choice on timeout
          if (currentLine.choiceNode?.options[0]) {
            handleChoiceSelect(currentLine.choiceNode.options[0]);
          }
        }
      }, 100);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    } else {
      setTimeLeft(null);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [currentIndex, currentSceneId]);

  // Auto-play timer
  useEffect(() => {
    let autoTimer: NodeJS.Timeout | null = null;
    if (isAutoPlay && !currentLine?.choiceNode && !currentLine?.isEndingScreen) {
      autoTimer = setTimeout(() => {
        handleNext();
      }, 3500);
    }
    return () => {
      if (autoTimer) clearTimeout(autoTimer);
    };
  }, [isAutoPlay, currentIndex, currentLine]);

  const handleNext = useCallback(() => {
    if (currentLine?.choiceNode) return; // Must pick choice
    if (currentIndex < script.length - 1) {
      // If we are in Okinawa branch and we just finished branch A or B, skip to end
      const nextLine = script[currentIndex + 1];
      if (currentLine?.branchTag && nextLine?.branchTag && currentLine.branchTag !== nextLine.branchTag) {
        // Find next line matching current branch or end
        const matchingIndex = script.findIndex(
          (l, i) => i > currentIndex && (l.branchTag === currentLine.branchTag || !l.branchTag)
        );
        if (matchingIndex !== -1) {
          setCurrentIndex(matchingIndex);
          return;
        }
      }
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, script, currentLine]);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleChoiceSelect = (option: {
    statChanges: Partial<PlayerStats>;
    branch?: 'A' | 'B' | 'default';
    description?: string;
  }) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimeLeft(null);

    // Apply stat changes with bounds
    setStats((prev) => ({
      honor: Math.max(0, Math.min(100, prev.honor + (option.statChanges.honor || 0))),
      companionBond: Math.max(0, Math.min(100, prev.companionBond + (option.statChanges.companionBond || 0))),
      sinResonance: Math.max(0, Math.min(100, prev.sinResonance + (option.statChanges.sinResonance || 0))),
    }));

    if (option.statChanges.sinResonance && option.statChanges.sinResonance > 0) {
      soundEngine.playSFX('resonance');
    } else {
      soundEngine.playSFX('clash');
    }

    // Branch navigation for Okinawa Wrath
    if (currentSceneId === 'okinawa_wrath_sealing' && option.branch) {
      if (option.branch === 'A') {
        // Go to sc2_07_A
        const indexA = script.findIndex((l) => l.id === 'sc2_07_A');
        if (indexA !== -1) {
          setCurrentIndex(indexA);
          return;
        }
      } else if (option.branch === 'B') {
        // Go to sc2_07_B
        const indexB = script.findIndex((l) => l.id === 'sc2_07_B');
        if (indexB !== -1) {
          setCurrentIndex(indexB);
          return;
        }
      }
    }

    // Standard next line
    if (currentIndex < script.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const toggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    soundEngine.isMuted = nextMute;
  };

  // Determine atmospheric background visual styling
  const isEclipse = currentSceneId === 'prologue_eclipse';
  const isOkinawa = currentSceneId === 'okinawa_wrath_sealing';
  const isCorrupted = stats.sinResonance >= 70;

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl">
      {/* Top Navigation & Status Bar */}
      <div className="bg-neutral-900/90 border-b border-neutral-800 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs backdrop-blur-md z-30 relative">
        <div className="flex items-center gap-3">
          <span className="font-cinzel font-bold text-neutral-100 tracking-wider flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
            SINBOUND: Ancient Blood
          </span>
          <span className="text-neutral-600">|</span>
          <div className="flex items-center gap-1 bg-neutral-950 px-2.5 py-1 rounded border border-neutral-800">
            <span className="text-neutral-400">Act:</span>
            <span className="font-semibold text-neutral-200">
              {isEclipse ? 'Prologue (980 – 990 AD)' : 'Act IV Finale (1010 AD)'}
            </span>
          </div>
        </div>

        {/* Scene Switcher Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => loadScene('prologue_eclipse')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              currentSceneId === 'prologue_eclipse'
                ? 'bg-red-900/50 text-red-200 border border-red-700'
                : 'bg-neutral-800/80 text-neutral-400 hover:text-neutral-200 border border-neutral-700'
            }`}
          >
            Scene 1: Eclipse & Bully Choice
          </button>
          <button
            onClick={() => loadScene('okinawa_wrath_sealing')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              currentSceneId === 'okinawa_wrath_sealing'
                ? 'bg-red-900/50 text-red-200 border border-red-700'
                : 'bg-neutral-800/80 text-neutral-400 hover:text-neutral-200 border border-neutral-700'
            }`}
          >
            Scene 2: Okinawa Wrath Sealing (Branch A & B)
          </button>
        </div>

        {/* Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            className="p-1.5 rounded bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white transition"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-neutral-200" />}
          </button>
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            title={isAutoPlay ? 'Pause Auto-Play' : 'Start Auto-Play'}
            className={`px-2 py-1 rounded flex items-center gap-1 transition ${
              isAutoPlay ? 'bg-amber-900/40 text-amber-200 border border-amber-700' : 'bg-neutral-800 text-neutral-300'
            }`}
          >
            {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>Auto</span>
          </button>
          <button
            onClick={() => setIsBacklogOpen(true)}
            className="px-2 py-1 rounded bg-neutral-800 text-neutral-300 hover:bg-neutral-700 flex items-center gap-1"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Log</span>
          </button>
          <button
            onClick={() => loadScene(currentSceneId)}
            title="Restart Scene"
            className="p-1.5 rounded bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Real-time Player Stats Bar (3 Core Meters) */}
      <div className="bg-neutral-950/90 border-b border-neutral-800/80 px-4 py-2.5 grid grid-cols-3 gap-4 text-xs">
        {/* Meter 1: Honor / Resolve */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-neutral-300">
            <span className="flex items-center gap-1.5 font-medium text-amber-400">
              <Shield className="w-3.5 h-3.5" />
              Honor / Resolve (義理)
            </span>
            <span className="font-mono font-bold text-amber-400">{stats.honor} / 100</span>
          </div>
          <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden border border-neutral-800">
            <div
              className="h-full bg-gradient-to-r from-amber-600 to-amber-400 transition-all duration-500 rounded-full"
              style={{ width: `${stats.honor}%` }}
            ></div>
          </div>
        </div>

        {/* Meter 2: Companion Bond */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-neutral-300">
            <span className="flex items-center gap-1.5 font-medium text-cyan-400">
              <Heart className="w-3.5 h-3.5" />
              Companion Bond (絆)
            </span>
            <span className="font-mono font-bold text-cyan-400">{stats.companionBond} / 100</span>
          </div>
          <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden border border-neutral-800">
            <div
              className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-500 rounded-full"
              style={{ width: `${stats.companionBond}%` }}
            ></div>
          </div>
        </div>

        {/* Meter 3: Sin Resonance / Corruption */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-neutral-300">
            <span
              className={`flex items-center gap-1.5 font-medium ${
                isCorrupted ? 'text-red-500 font-bold animate-pulse' : 'text-red-400'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              Sin Resonance (穢れ)
              {isCorrupted && <span className="text-[10px] bg-red-950 px-1 rounded border border-red-700">DANGER</span>}
            </span>
            <span className="font-mono font-bold text-red-400">{stats.sinResonance} / 100</span>
          </div>
          <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden border border-neutral-800">
            <div
              className={`h-full transition-all duration-500 rounded-full ${
                isCorrupted
                  ? 'bg-gradient-to-r from-red-600 to-rose-400 animate-pulse'
                  : 'bg-gradient-to-r from-rose-900 to-red-600'
              }`}
              style={{ width: `${stats.sinResonance}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Visual Stage (Visual Novel Theater) */}
      <div className="relative h-[480px] w-full overflow-hidden flex flex-col justify-between p-6">
        {/* Atmospheric Dynamic Background Backdrop */}
        <div className="absolute inset-0 z-0 select-none">
          {isEclipse ? (
            /* Eclipse Background Artwork */
            <div className="relative w-full h-full bg-gradient-to-b from-neutral-950 via-zinc-950 to-neutral-900">
              {/* Blood Eclipse Sun */}
              <div className="absolute top-12 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full bg-black border-2 border-red-600/80 shadow-[0_0_80px_rgba(220,38,38,0.7)] flex items-center justify-center">
                <div className="w-44 h-44 rounded-full bg-black"></div>
                <div className="absolute inset-0 rounded-full border border-amber-500/40 animate-spin" style={{ animationDuration: '30s' }}></div>
              </div>
              {/* Mountain Silhouettes */}
              <div className="absolute bottom-0 inset-x-0 h-40 opacity-30 bg-repeat-x" style={{
                background: 'radial-gradient(ellipse at bottom, #7f1d1d 0%, transparent 70%)'
              }}></div>
              {/* Falling Dark Embers */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-neutral-950/80"></div>
            </div>
          ) : (
            /* Okinawa Ryukyu Crimson Shore Backdrop */
            <div className="relative w-full h-full bg-gradient-to-b from-red-950/60 via-zinc-950 to-neutral-950">
              {/* Lightning / Energy Rift */}
              <div className="absolute inset-0 opacity-25 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-600/30 via-amber-900/10 to-transparent"></div>
              {/* Raging Waves silhouette */}
              <div className="absolute bottom-20 inset-x-0 h-44 bg-gradient-to-t from-red-950/90 via-red-900/30 to-transparent opacity-80"></div>
              {/* Ancient Black Iron Stele Silhouette */}
              <div className="absolute bottom-16 right-16 w-16 h-56 bg-neutral-900 border-x border-t border-red-700/60 rounded-t-md shadow-[0_0_40px_rgba(220,38,38,0.4)] flex flex-col items-center pt-3 opacity-90">
                <span className="text-[10px] font-jp writing-vertical text-red-400 font-bold tracking-widest opacity-80">
                  七大封印
                </span>
                <span className="text-[9px] font-jp writing-vertical text-amber-400 font-bold mt-2">
                  憤怒之楔
                </span>
              </div>
            </div>
          )}
          {/* Subtle Vignette */}
          <div className="absolute inset-0 vignette-overlay pointer-events-none"></div>
        </div>

        {/* Cues Overlay Chips */}
        <div className="relative z-10 flex flex-wrap items-center gap-2 text-[11px] font-mono">
          {currentLine?.bgCue && (
            <span className="px-2.5 py-1 rounded bg-black/70 border border-neutral-700 text-neutral-300 backdrop-blur-sm">
              {currentLine.bgCue}
            </span>
          )}
          {currentLine?.bgmCue && (
            <span className="px-2.5 py-1 rounded bg-neutral-900/80 border border-neutral-700 text-amber-300/90 backdrop-blur-sm">
              {currentLine.bgmCue}
            </span>
          )}
          {currentLine?.sfxCue && (
            <span className="px-2.5 py-1 rounded bg-red-950/80 border border-red-800 text-red-300 backdrop-blur-sm font-semibold animate-pulse">
              [SFX: {currentLine.sfxCue.toUpperCase()}]
            </span>
          )}
          {currentLine?.branchTag && (
            <span className="px-2.5 py-1 rounded bg-amber-950/90 border border-amber-700 text-amber-200 backdrop-blur-sm font-bold">
              {currentLine.branchTag}
            </span>
          )}
        </div>

        {/* Character Portrait Cue & Visual Indicator */}
        <div className="relative z-10 flex items-end justify-between min-h-[140px]">
          {currentLine?.portraitCue ? (
            <div className="flex items-center gap-3 bg-neutral-950/80 border border-neutral-700/80 rounded-xl p-3 backdrop-blur-md max-w-md shadow-xl">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-red-900/40 to-neutral-900 border border-red-700/50 flex items-center justify-center font-cinzel text-lg font-bold text-red-200 shrink-0">
                {currentLine.speaker ? currentLine.speaker.charAt(0) : '源'}
              </div>
              <div>
                <div className="text-xs text-neutral-400 font-mono">PORTRAIT CUE:</div>
                <div className="text-sm font-semibold text-neutral-100">{currentLine.portraitCue}</div>
              </div>
            </div>
          ) : (
            <div></div>
          )}

          {/* Timed Choice Active Countdown HUD */}
          {timeLeft !== null && currentLine?.choiceNode && (
            <div className="bg-red-950/90 border-2 border-red-600 rounded-xl p-3 text-center shadow-[0_0_30px_rgba(220,38,38,0.5)] animate-pulse backdrop-blur-md">
              <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider justify-center">
                <Clock className="w-4 h-4 animate-spin text-red-400" />
                <span>DECISION TENSION NODE</span>
              </div>
              <div className="text-2xl font-cinzel font-black text-red-100 mt-1">
                {timeLeft.toFixed(1)}s
              </div>
              <div className="text-[10px] text-neutral-300 mt-0.5">Choose before timeout occurs</div>
            </div>
          )}
        </div>

        {/* Dialogue & Choice Interface Container */}
        <div className="relative z-20 w-full mt-auto">
          {/* Ending Screen Banner */}
          {currentLine?.isEndingScreen ? (
            <div className="bg-neutral-950/95 border-2 border-amber-600/80 rounded-xl p-6 text-center shadow-2xl backdrop-blur-lg">
              <div className="text-xs font-cinzel tracking-widest text-amber-400 font-bold uppercase mb-1">
                CAMPAIGN CONCLUDED
              </div>
              <h2 className="text-2xl font-cinzel font-black text-neutral-100 tracking-wide crimson-glow">
                {currentLine.endingTitle}
              </h2>
              <p className="text-sm text-neutral-300 max-w-2xl mx-auto mt-2 leading-relaxed">
                {currentLine.endingSubtitle}
              </p>
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  onClick={() => loadScene(currentSceneId)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-2 border border-neutral-700 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  Replay Scene
                </button>
                <button
                  onClick={() =>
                    loadScene(currentSceneId === 'prologue_eclipse' ? 'okinawa_wrath_sealing' : 'prologue_eclipse')
                  }
                  className="px-4 py-2 rounded-lg bg-red-900/80 hover:bg-red-800 text-white text-xs font-semibold flex items-center gap-2 border border-red-700 transition"
                >
                  <FastForward className="w-4 h-4" />
                  Jump to {currentSceneId === 'prologue_eclipse' ? 'Scene 2 (Okinawa)' : 'Scene 1 (Prologue)'}
                </button>
                {onViewScriptDocs && (
                  <button
                    onClick={onViewScriptDocs}
                    className="px-4 py-2 rounded-lg bg-amber-900/60 hover:bg-amber-800 text-amber-200 text-xs font-semibold flex items-center gap-2 border border-amber-700 transition"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Master GDD
                  </button>
                )}
              </div>
            </div>
          ) : currentLine?.choiceNode ? (
            /* Interactive Choice Node Box */
            <div className="bg-neutral-950/95 border-2 border-red-700/80 rounded-xl p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
                <div className="flex items-center gap-2 text-red-400 text-xs font-bold font-cinzel">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  <span>{currentLine.choiceNode.prompt}</span>
                </div>
                {timeLeft !== null && (
                  <span className="text-xs font-mono font-bold text-red-400 bg-red-950 px-2 py-0.5 rounded border border-red-800">
                    {timeLeft}s
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentLine.choiceNode.options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleChoiceSelect(opt)}
                    className="group text-left p-4 rounded-lg bg-neutral-900/90 hover:bg-neutral-800/90 border border-neutral-700 hover:border-red-500 transition-all flex flex-col justify-between relative overflow-hidden"
                  >
                    <div>
                      <div className="font-cinzel font-bold text-sm text-neutral-100 group-hover:text-red-300 transition">
                        {opt.label}
                      </div>
                      {opt.subtext && (
                        <div className="text-xs text-neutral-400 mt-1 leading-relaxed">
                          {opt.subtext}
                        </div>
                      )}
                    </div>

                    <div className="mt-3 pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[11px] font-mono">
                      <div className="flex items-center gap-2">
                        {opt.statChanges.honor !== undefined && (
                          <span
                            className={
                              opt.statChanges.honor > 0 ? 'text-amber-400 font-bold' : 'text-neutral-500'
                            }
                          >
                            Honor {opt.statChanges.honor > 0 ? `+${opt.statChanges.honor}` : opt.statChanges.honor}
                          </span>
                        )}
                        {opt.statChanges.sinResonance !== undefined && (
                          <span
                            className={
                              opt.statChanges.sinResonance > 0 ? 'text-red-400 font-bold' : 'text-cyan-400'
                            }
                          >
                            Sin {opt.statChanges.sinResonance > 0 ? `+${opt.statChanges.sinResonance}` : opt.statChanges.sinResonance}
                          </span>
                        )}
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-red-400 group-hover:translate-x-1 transition" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Standard Dialogue Box */
            <div
              onClick={handleNext}
              className="bg-neutral-950/95 border border-neutral-800 hover:border-neutral-700 rounded-xl p-5 shadow-2xl backdrop-blur-md cursor-pointer transition select-none"
            >
              {/* Speaker Tag */}
              {currentLine?.speaker && (
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-cinzel font-bold text-base text-red-400 tracking-wider">
                      {currentLine.speaker}
                    </span>
                    <span className="text-[11px] text-neutral-500 font-mono">
                      [Scene {currentSceneId === 'prologue_eclipse' ? 'I' : 'II'} • Line {currentIndex + 1}/{script.length}]
                    </span>
                  </div>
                  <span className="text-xs text-neutral-500 hover:text-neutral-300 font-sans flex items-center gap-1">
                    Click anywhere to advance <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              )}

              {/* Main Dialogue Text */}
              <p className="text-base text-neutral-200 leading-relaxed font-serif font-normal">
                {currentLine?.text}
              </p>

              {/* Japanese Subtitle Text */}
              {currentLine?.japaneseText && (
                <p className="text-xs text-neutral-500 font-jp mt-2 border-t border-neutral-900 pt-2 tracking-wide">
                  {currentLine.japaneseText}
                </p>
              )}

              {/* Bottom Step Indicator Bar */}
              <div className="mt-4 pt-2 flex items-center justify-between text-xs text-neutral-500">
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    disabled={currentIndex === 0}
                    className="px-2 py-1 rounded bg-neutral-900 text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none"
                  >
                    Previous
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    disabled={currentIndex === script.length - 1}
                    className="px-2 py-1 rounded bg-neutral-900 text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none"
                  >
                    Next
                  </button>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span>Progress:</span>
                  <div className="w-24 bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-red-600 h-full rounded-full transition-all"
                      style={{ width: `${((currentIndex + 1) / script.length) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Dialogue Backlog Modal */}
      {isBacklogOpen && (
        <div className="absolute inset-0 z-50 bg-neutral-950/95 p-6 backdrop-blur-md flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4">
            <h3 className="font-cinzel text-lg font-bold text-neutral-100 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-red-500" />
              <span>Dialogue Backlog & Script History</span>
            </h3>
            <button
              onClick={() => setIsBacklogOpen(false)}
              className="px-3 py-1 rounded bg-neutral-800 text-neutral-300 hover:bg-neutral-700 text-xs font-semibold"
            >
              Close Log
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-sm">
            {history.map((line, idx) => (
              <div key={`${line.id}-${idx}`} className="border-b border-neutral-900 pb-3">
                {line.speaker && (
                  <div className="font-cinzel font-bold text-red-400 text-xs mb-1">
                    {line.speaker}
                  </div>
                )}
                <div className="text-neutral-300 font-serif leading-relaxed">{line.text}</div>
                {line.japaneseText && (
                  <div className="text-neutral-500 text-xs font-jp mt-1">{line.japaneseText}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
