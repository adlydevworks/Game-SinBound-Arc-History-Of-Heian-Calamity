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
import { Download, Copy, Check, FileText } from 'lucide-react';

export const ScriptExporter: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);

  const generateFullMarkdown = (): string => {
    let md = `# ${GAME_OVERVIEW.title}\n`;
    md += `## ${GAME_OVERVIEW.subtitle}\n\n`;
    md += `**Genre**: ${GAME_OVERVIEW.genre}\n`;
    md += `**Format**: ${GAME_OVERVIEW.engineFormat}\n`;
    md += `**Inspirations**: ${GAME_OVERVIEW.inspiration}\n\n`;
    md += `### Protagonist: ${GAME_OVERVIEW.protagonist.name} (${GAME_OVERVIEW.protagonist.kanji})\n`;
    md += `- **Epithet**: ${GAME_OVERVIEW.protagonist.epithet}\n`;
    md += `- **Birth**: ${GAME_OVERVIEW.protagonist.birthYear}\n`;
    md += `- **Weapon**: ${GAME_OVERVIEW.protagonist.weapon}\n`;
    md += `- **Philosophical Arc**: ${GAME_OVERVIEW.protagonist.corePhilosophicalArc}\n\n`;
    md += `### Core Premise & Lore\n${GAME_OVERVIEW.corePremise}\n\n`;

    md += `---\n\n# 1. VISUAL NOVEL MECHANICS & SYSTEM DESIGN\n\n`;
    md += `## 1.1 The Three Core Meters\n\n`;
    CORE_METERS_DOCUMENTATION.forEach((m) => {
      md += `### [${m.meter}] (Range: ${m.range})\n`;
      md += `${m.description}\n\n`;
      md += `**Mechanics & Rules:**\n`;
      m.mechanics.forEach((mech) => {
        md += `- ${mech}\n`;
      });
      md += `**Gameplay Bonus**: ${m.gameplayBonus}\n\n`;
    });

    md += `## 1.2 Boss Encounter Systems\n\n`;
    GAMEPLAY_SYSTEMS_DOCUMENTATION.bossFights.pillars.forEach((p) => {
      md += `### ${p.name}\n${p.details}\n\n`;
      if (p.outcomes) md += `*Strategic Impact*: ${p.outcomes}\n\n`;
      if (p.commands) {
        md += `**Companion Orders:**\n`;
        p.commands.forEach((c) => (md += `- ${c}\n`));
        md += `\n`;
      }
    });

    md += `---\n\n# 2. COMPLETE CHRONOLOGICAL TIMELINE & CHAPTER BREAKDOWN\n\n`;
    TIMELINE_ACT_BREAKDOWN.forEach((act) => {
      md += `## ${act.act}: ${act.title} (${act.year})\n`;
      md += `**Setting**: ${act.setting}\n\n`;
      act.events.forEach((e) => {
        md += `### ${e.title}\n${e.text}\n\n`;
      });
    });

    md += `---\n\n# 3. THE SEVEN CAMPAIGNS OF BLOOD (ALL 7 TRUE DEMONS IN ORDER)\n\n`;
    TRUE_DEMONS_DATA.forEach((d, i) => {
      md += `## Campaign ${i + 1}: ${d.location} – ${d.sin} (${d.japaneseSin})\n`;
      md += `**Demon Name**: ${d.demonName}\n`;
      md += `**Modern Location**: ${d.modernEquivalent}\n`;
      md += `**Sacred Seal Relic**: ${d.sealItem}\n`;
      md += `**Thematic Burden**: ${d.theme}\n\n`;
      md += `**Origin & Manifestation**:\n${d.lore}\n\n`;
      md += `**Tactical Battle Mechanics**:\n${d.battleTactics}\n\n`;
      md += `**Tragic Cost & Companion Toll**:\n${d.tragicCost}\n\n`;
    });

    md += `---\n\n# 4. DRAMATIS PERSONAE (COMPANIONS)\n\n`;
    COMPANIONS_DATA.forEach((c) => {
      md += `### ${c.name} (${c.kanji}) – ${c.role}\n`;
      md += `- **Weapon**: ${c.weapon}\n`;
      md += `- **Backstory**: ${c.backstory}\n`;
      md += `- **Loyalty Quest**: ${c.loyaltyQuest}\n`;
      md += `- **Sacrifice Outcome**: ${c.sacrificeOutcome}\n\n`;
    });

    md += `---\n\n# 5. FULL PRODUCTION VISUAL NOVEL SCRIPTS\n\n`;
    md += `## SCENE 1: The Eclipse Birth & Childhood Turning Point (980 – 990 AD)\n\n`;
    SCENE_1_PROLOGUE_SCRIPT.forEach((l) => {
      if (l.bgCue) md += `${l.bgCue}\n`;
      if (l.bgmCue) md += `${l.bgmCue}\n`;
      if (l.sfxCue) md += `[SFX: ${l.sfxCue.toUpperCase()}]\n`;
      if (l.portraitCue) md += `${l.portraitCue}\n`;
      if (l.speaker) md += `**${l.speaker}**: "${l.text}"\n`;
      else md += `${l.text}\n`;
      if (l.japaneseText) md += `*${l.japaneseText}*\n`;
      if (l.choiceNode) {
        md += `\n> **${l.choiceNode.prompt}** (Timer: ${l.choiceNode.timeLimitSeconds}s)\n`;
        l.choiceNode.options.forEach((opt) => {
          md += `> - **${opt.label}**: ${opt.description}\n`;
        });
        md += `\n`;
      }
      md += `\n`;
    });

    md += `## SCENE 2: The Final Sealing Ritual of Wrath in Okinawa (1010 AD)\n\n`;
    SCENE_2_OKINAWA_WRATH_SCRIPT.forEach((l) => {
      if (l.branchTag) md += `### [${l.branchTag}]\n`;
      if (l.bgCue) md += `${l.bgCue}\n`;
      if (l.bgmCue) md += `${l.bgmCue}\n`;
      if (l.sfxCue) md += `[SFX: ${l.sfxCue.toUpperCase()}]\n`;
      if (l.portraitCue) md += `${l.portraitCue}\n`;
      if (l.speaker) md += `**${l.speaker}**: "${l.text}"\n`;
      else md += `${l.text}\n`;
      if (l.japaneseText) md += `*${l.japaneseText}*\n`;
      if (l.choiceNode) {
        md += `\n> **${l.choiceNode.prompt}** (Timer: ${l.choiceNode.timeLimitSeconds}s)\n`;
        l.choiceNode.options.forEach((opt) => {
          md += `> - **${opt.label}**: ${opt.description}\n`;
        });
        md += `\n`;
      }
      if (l.isEndingScreen) {
        md += `\n**[${l.endingTitle}]**\n*${l.endingSubtitle}*\n\n`;
      }
      md += `\n`;
    });

    return md;
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(generateFullMarkdown());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([generateFullMarkdown()], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = 'SINBOUND_Ancient_Blood_GDD_Script.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleCopyMarkdown}
        className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1.5 border border-neutral-700 transition"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
        <span>{copied ? 'Markdown Copied!' : 'Copy Markdown'}</span>
      </button>

      <button
        onClick={handleDownload}
        className="px-3 py-1.5 rounded-lg bg-red-900/60 hover:bg-red-800 text-red-200 text-xs font-semibold flex items-center gap-1.5 border border-red-700 transition"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Export .MD File</span>
      </button>
    </div>
  );
};
