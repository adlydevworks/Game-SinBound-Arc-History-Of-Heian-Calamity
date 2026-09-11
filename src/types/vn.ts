export interface PlayerStats {
  honor: number; // 0 to 100 - Determines leadership, moral authority, self-sacrifice
  companionBond: number; // 0 to 100 - Collective loyalty & companion survival
  sinResonance: number; // 0 to 100 - Demonic power vs risk of becoming the 8th Demon
}

export type SceneId = 'prologue_eclipse' | 'okinawa_wrath_sealing';

export type EndingType = 'noble_sacrifice' | 'corrupted_sovereign' | 'in_progress';

export interface ScriptLine {
  id: string;
  speaker?: string;
  text: string;
  japaneseText?: string;
  bgCue?: string;
  bgmCue?: string;
  sfxCue?: 'slash' | 'clash' | 'resonance' | 'taiko' | 'bell' | 'wind' | 'heartbeat' | 'fire';
  portraitCue?: string;
  characterExpression?: 'neutral' | 'angry' | 'bleeding' | 'sad' | 'determined' | 'shadow' | 'monstrous';
  choiceNode?: ChoiceNode;
  statChanges?: Partial<PlayerStats>;
  isEndingScreen?: boolean;
  endingTitle?: string;
  endingSubtitle?: string;
  branchTag?: 'Branch A (Noble Sacrifice)' | 'Branch B (Corrupted Sovereign)' | 'Common';
}

export interface ChoiceOption {
  id: string;
  label: string;
  subtext?: string;
  statChanges: Partial<PlayerStats>;
  nextIndex?: number;
  branch?: 'A' | 'B' | 'default';
  description?: string;
  resonanceRisk?: boolean;
}

export interface ChoiceNode {
  prompt: string;
  timeLimitSeconds?: number; // For timed choice nodes
  options: ChoiceOption[];
}

export interface TrueDemon {
  id: string;
  sin: string;
  japaneseSin: string;
  location: string;
  modernEquivalent: string;
  demonName: string;
  sealItem: string;
  theme: string;
  lore: string;
  battleTactics: string;
  tragicCost: string;
}

export interface Companion {
  id: string;
  name: string;
  kanji: string;
  role: string;
  weapon: string;
  backstory: string;
  loyaltyQuest: string;
  sacrificeOutcome: string;
}
