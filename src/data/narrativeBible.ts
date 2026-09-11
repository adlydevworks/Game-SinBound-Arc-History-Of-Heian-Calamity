import { Companion, TrueDemon } from '../types/vn';

export const GAME_OVERVIEW = {
  title: 'SINBOUND: Ancient Blood',
  subtitle: 'Prequel Arc (980 – 1010 AD)',
  genre: 'Dark Fantasy Historical Visual Novel / Tactical Choice-Driven RPG-Lite',
  inspiration: 'Fate/stay night (Heaven\'s Feel), Tsukihime, Sekiro: Shadows Die Twice, The House in Fata Morgana',
  engineFormat: 'Multi-Path Branching Visual Novel with Real-time Resonance Meters, Timed Tension Nodes, and Campfire Loyalty Matrices',
  protagonist: {
    name: 'Minamoto no Akihiko',
    kanji: '源 明彦',
    birthYear: '980 AD (Total Solar Eclipse)',
    epithet: 'The Child of the Eclipse (Tatarii-ko) / The Bearer of the Seven Seals',
    weapon: 'Kusanagi-ha Muramasa (Spirit-tempered Katana bound with Sin-quenched steel)',
    corePhilosophicalArc: 'Born despised by humanity, choosing to bleed for their preservation. "Humanity is flawed, but worth saving."',
  },
  corePremise: `Demons are not alien monsters; they are the physical coagulations of human Sin Residue (Tsumi no Zansho 罪の残滓). Because human beings never cease sinning, demons cannot be slaughtered into extinction—they can only be bound through supreme sacrifice into geographic anchors across the Japanese archipelago. This is the chronicle of Minamoto no Akihiko's tragic 30-year journey from an abandoned eclipse child to the sacrificial architect of the Seven Great Seals.`,
};

export const CORE_METERS_DOCUMENTATION = [
  {
    meter: 'Honor / Resolve (Giri & Kakugo 義理と覚悟)',
    range: '0 – 100',
    color: '#eab308', // Amber gold
    description: `Tracks Akihiko's adherence to samurai ethics, unyielding mental fortitude, and willingness to bear suffering without succumbing to cynicism.`,
    mechanics: [
      'Increases when Akihiko protects innocent civilians, shields his allies, and upholds vows despite personal mutilation or political disgrace.',
      'Decreases when choosing pragmatic cruelty, abandoning collateral victims, or yielding to despair in the face of demonic mockery.',
      'Threshold Impact: If Honor >= 75 at Act IV, unlocks the "Noble Sacrifice Ending" (Branch A), preserving the leylines for a millennium at the cost of his mortal existence. If Honor < 35, Akihiko loses the spiritual authority to bind the final seal.',
    ],
    gameplayBonus: 'Grants "Unwavering Blade" (recovers companion morale during boss enrage phases) and reduces terror stun in Timed Choice Nodes.',
  },
  {
    meter: 'Companion Bond (Kizuna 絆)',
    range: '0 – 100',
    color: '#38bdf8', // Azure
    description: `Measures the collective trust, emotional intimacy, and spiritual resonance between Akihiko and his four comrades (Dokan, Ayame, Kagehisa, Kurogane).`,
    mechanics: [
      'Gained during Act II recruitment choices, post-battle campfire dialogue branches, and by choosing companion-assisted tactical commands in boss fights.',
      'Lost when Akihiko treats companions as expendable pawns, ignores their personal traumas, or conceals demonic corruption symptoms.',
      'Threshold Impact: Each individual companion has a survival/sacrifice check. High bond allows a companion to willingly perform a self-sacrificing catalytic ritual to anchor a Great Seal; low bond causes a companion to succumb to the Sin Demon’s psychic whisper, triggering tragic party infighting.',
    ],
    gameplayBonus: 'Unlocks dual-technique "Kizuna Strikes" that interrupt lethal demon attacks and dispel environmental sin miasma.',
  },
  {
    meter: 'Sin Resonance / Corruption (Kegare / Jaki 穢れと邪気)',
    range: '0 – 100 (Critical at 80+)',
    color: '#ef4444', // Crimson
    description: `The concentration of demonic Sin Residue absorbed into Akihiko's bloodstream and katana edge through direct combat with the True Demons.`,
    mechanics: [
      'Increases every time Akihiko parries True Demon strikes with his bare hands, draws upon forbidden Sin Arts (e.g., Blood-Curse Sever), or fails Timed Choice parries.',
      'Can be temporarily suppressed by Shrine Maiden Ayame’s sacred salt rituals or Monk Dokan’s sutras, but never fully washed away.',
      'Double-Edged Sword: Higher Resonance unlocks terrifyingly potent combat arts (screen-clearing demonic cleaves, slow-motion perception).',
      'Game Over / Alternate Ending Risk: If Resonance hits 100, Akihiko undergoes irreversible demonic metamorphoses, usurping the Wrath Demon to become the 8th True Demon in the "Corrupted Sovereign Ending" (Branch B).',
    ],
    gameplayBonus: 'Grants access to "Resonance Burst" during Timed Nodes, allowing the player to shatter impossible demon defenses at the cost of permanent corruption.',
  },
];

export const GAMEPLAY_SYSTEMS_DOCUMENTATION = {
  bossFights: {
    title: 'True Demon Boss Encounters: Tactical Choice-Driven Tension',
    summary: 'Boss fights in SINBOUND: Ancient Blood abandon generic turn-based repetition in favor of high-stakes, cinematic visual novel encounters governed by three interconnected mechanics:',
    pillars: [
      {
        name: 'Timed Choice Nodes (刹那の岐路 - Setsuna no Kiro)',
        details: 'During climactic boss strikes, a pulsing crimson countdown bar (3.5 to 7.0 seconds) triggers alongside an accelerated heartbeat SFX. The player must evaluate combat cues in the dialogue text (e.g., "The Pride Demon shifts weight to its left talon, feathers igniting in black flame") and select the correct defensive or offensive reaction.',
        outcomes: 'Choosing correctly advances the battle advantage, inflicts heavy spiritual stagger, and builds Honor. Hesitating until the timer expires results in severe damage, a spike in Sin Resonance, and potential companion injury.',
      },
      {
        name: 'Resonance Management (Sin vs. Purity Equilibrium)',
        details: 'Players can toggle between "Purity Stance" (relying on mortal steel, high stamina cost, builds Honor) and "Sin Resonance Stance" (channeling absorbed demonic miasma for blinding speed, high damage, but increases Corruption meter by +15-25% per strike).',
        outcomes: 'Players are constantly tempted: taking the honorable road makes bosses punishingly difficult, while tapping demonic resonance trivializes lethal phases at the cost of Akihiko\'s humanity.',
      },
      {
        name: 'Tactical Companion Commands (軍配 - Gunbai)',
        details: 'At key tactical decision junctures, Akihiko can issue commands to his active companions based on their unique combat disciplines:',
        commands: [
          'Ayame (Sacred Miko Ward): Ethereal barrier that nullifies demon mental corruption and reveals weak points.',
          'Dokan (Iron Vajra Stance): Interposes his colossal frame to tank an unparryable lethal cleave, sustaining wounds.',
          'Kagehisa (Shadow Smoke Feint): Detonates blinding flash powder to reset a failed Timed Node reaction.',
          'Kurogane (Spirit Blade Tempering): Coats Akihiko\'s katana in sacred quicksilver, enabling the blade to pierce immortal demonic carapaces.',
        ],
      },
    ],
  },
};

export const TRUE_DEMONS_DATA: TrueDemon[] = [
  {
    id: 'pride_kyoto',
    sin: 'Pride (Kyōman 驕慢)',
    japaneseSin: '傲慢 / 驕慢',
    location: 'Kyoto (Heian-kyō Imperial Palace)',
    modernEquivalent: 'Kyoto Imperial Grounds & Historic Ward',
    demonName: 'Taimatsuten-O (大天狗皇・火松天王 - The Luciferian Sovereign)',
    sealItem: 'The Imperial Mirror Shard & Golden Chrysanthemum Brand',
    theme: 'Vanity of kings, nobility who view commoners as vermin, celestial delusion',
    lore: 'Born from centuries of imperial court intrigue, vanity, and the aristocrats\' absolute belief that their royal bloodlines placed them above the gods. Manifests as an eight-winged raven sovereign whose feathers burn with golden ego-fire.',
    battleTactics: 'Perches on the burning eaves of the Suzaku Gate. Emits auditory illusions of mocking courtiers. Akihiko must command Kurogane to anchor iron stakes into the earth while Ayame strips its blinding radiance.',
    tragicCost: 'Dozens of young imperial guards burned to cinders; Akihiko realizes the Emperor fled through secret tunnels, abandoning the citizenry to burn.',
  },
  {
    id: 'greed_edo',
    sin: 'Greed (Gōyoku 強欲)',
    japaneseSin: '強欲',
    location: 'Tokyo / Edo Marshlands',
    modernEquivalent: 'Edo Castle Grounds / Modern Chiyoda & Nihonbashi',
    demonName: 'Kin-Mō Gaki (金盲餓鬼 - The Gilded Leviathan of Avarice)',
    sealItem: 'The Crucible of the Hundred Merchant Seals',
    theme: 'Insatiable hoarders, currency minted in blood, drowning in liquid metal',
    lore: 'Congealed from the predatory trade syndicates and corrupt moneylenders who choked the Kanto plains. It possesses the body of a monstrous serpent constructed of fused copper coins, melted gold ingots, and petrified human skeletons grasping for coin.',
    battleTactics: 'Floods the battlefield with boiling liquid copper. Players must use Kagehisa\'s subterranean shadow tunnels to lure the beast into cold riverbeds to solidify its armored hide before Akihiko delivers the piercing strike.',
    tragicCost: 'A flourishing river hamlet was submerged in molten copper; Kurogane permanently loses sensation in his left arm after wrenching the seal crucible into place.',
  },
  {
    id: 'lust_kabukicho',
    sin: 'Lust (Shikiyoku 色欲)',
    japaneseSin: '色欲',
    location: 'Kabukichō / Shinjuku Swamplands',
    modernEquivalent: 'Shinjuku Entertainment District / Kabukichō',
    demonName: 'Jorōgumo-Taifu (花魁蜘蛛・傾城太夫 - The Courtesan of Weaving Flesh)',
    sealItem: 'The Silver Hairpin of the Betrayed Maiden',
    theme: 'Obsession masquerading as love, predation masked by beauty, predatory desire',
    lore: 'Fed on the discarded corpses and desperate tears of women traded into northern pleasure houses. It weaves iridescent crimson silk threads that hijack the nervous systems of anyone who looks upon its porcelain facade.',
    battleTactics: 'Psychic phantom domain. The demon creates mirages of Akihiko\'s birth mother and Ayame\'s deceased sister. Akihiko must blindfold himself and fight entirely through auditory cues (sound-based Timed Nodes).',
    tragicCost: 'Ayame\'s sacred sight is permanently burned by demonic silk; Kagehisa must execute several bewitched comrades who refuse to break from the demon\'s intoxicating trance.',
  },
  {
    id: 'gluttony_osaka',
    sin: 'Gluttony (Bōshoku 暴食)',
    japaneseSin: '暴食',
    location: 'Osaka (Naniwa Bay & Granaries)',
    modernEquivalent: 'Naniwa Port & Osaka Castle Granary Vaults',
    demonName: 'Kagutsuchi-Ibukuro (飢餓大口・餓鬼王 - The Bottomless Stomach of Naniwa)',
    sealItem: 'The Stone Rice Measure of the Famine Harvest',
    theme: 'Desperate famine, consuming one\'s own children, endless empty void',
    lore: 'A catastrophic drought caused widespread cannibalism along the Yodo river in 1007. From the dying breaths of starving mothers arose this colossal mountain of teeth, distended bellies, and acid fog that devours entire storehouses in seconds.',
    battleTactics: 'The demon constantly pulls the party toward its gaping throat. Dokan drives his iron kanabo deep into bedrock to anchor the party, while Akihiko cuts through falling acidic bile using pure water-breathing kata.',
    tragicCost: 'Dokan suffers third-degree acid burns across his torso to shield a refugee child; half of Naniwa’s strategic grain reserves are incinerated to starve the demon\'s regenerative cycle.',
  },
  {
    id: 'sloth_hokkaido',
    sin: 'Sloth (Taida 怠惰)',
    japaneseSin: '怠惰',
    location: 'Hokkaido / Ezo Frozen Tundra',
    modernEquivalent: 'Ishikari Plain & Northern Mountain Passes',
    demonName: 'Mumyō-Hyōketsu (無明白氷 - The Creeping Glacial Slumber)',
    sealItem: 'The Ever-Burning Cinder of the Ainu Hearth',
    theme: 'Apathy, freezing numbness, surrender to death, refusing to fight fate',
    lore: 'Unlike violent demons, the Sloth Demon radiates a soul-chilling miasma that saps the will to live. Entire mountain garrisons laid down their weapons and peacefully froze to death with smiles on their faces, consumed by intoxicating apathy.',
    battleTactics: 'The VN player faces a degrading reaction timer where choices literally slow down and blur. Akihiko must cut his own palms with his sword to use the sharp sting of pain to keep his mind awake and kindle Dokan’s spirit fire.',
    tragicCost: 'Akihiko permanently loses feeling in two fingers; the expedition party barely escapes frostbite madness; the seal must be anchored deep within permafrost that requires eternal vigilance.',
  },
  {
    id: 'envy_yokohama',
    sin: 'Envy (Shitto 嫉妬)',
    japaneseSin: '嫉妬',
    location: 'Yokohama / Musashi Seacoast',
    modernEquivalent: 'Yokohama Bay & Minato Mirai Shoreline',
    demonName: 'Dokugan-Kagami (緑毒の鏡鬼 - The Viridian Mirror Fiend)',
    sealItem: 'The Cracked Obsidian Mirror of Discord',
    theme: 'Jealousy of brothers, resentment of another\'s light, toxic self-loathing',
    lore: 'Sprouted from the bitter jealousy among rival samurai clans who sabotaged one another rather than unite against the Heian Calamity. The demon has no face of its own—it reflects the darkest, most envious subconscious thoughts of whoever confronts it.',
    battleTactics: 'Creates exact shadow clones of Akihiko and his companions. Dokan is forced to fight a mirror version of himself that screams all the suppressed monastic resentments he buried for thirty years.',
    tragicCost: 'Kagehisa\'s brotherly bond with Akihiko is tested to the brink of death; Kagehisa takes a fatal sword strike meant for Akihiko before the mirror is shattered.',
  },
  {
    id: 'wrath_okinawa',
    sin: 'Wrath (Fundo 憤怒)',
    japaneseSin: '憤怒',
    location: 'Okinawa / Ryukyu Crimson Shore',
    modernEquivalent: 'Naha Coast & Shuri Coral Cliffs',
    demonName: 'Guren-Rasetsu (紅蓮羅刹・獄門王 - The Asura of Infinite Vengeance)',
    sealItem: 'The Ryukyuan Black Iron Stele & Akihiko’s Spirit Anchor',
    theme: 'Blind bloodlust, cyclical vengeance, fury that consumes both victim and killer',
    lore: 'The ultimate and most terrifying of the Seven True Demons. Fed by centuries of clan massacres, executed prisoners of war, and Akihiko\'s own lifelong suppressed fury against the world that deemed him a cursed demon-child. Its skin is cooling basalt magma; its roar creates shockwaves that boil the ocean.',
    battleTactics: 'A titanic 4-phase confrontation on a blood-red tide beach during a raging typhoon. Akihiko\'s Sin Resonance meter automatically surges by +10 every phase. The player must choose between embracing Wrath to match the monster\'s speed or holding onto tranquil grief.',
    tragicCost: 'The climatic branching point: sealing this beast requires a living human soul of matched spiritual density to become the core anchor for eternity.',
  },
];

export const COMPANIONS_DATA: Companion[] = [
  {
    id: 'dokan',
    name: 'Dokan the Iron Pillar',
    kanji: '道寛 (鉄柱)',
    role: 'Warrior Monk (Sōhei) of Mount Hiei',
    weapon: 'Eight-sided Black Iron Kanabō (Gōtetsu-bō)',
    backstory: 'Exiled from Mount Hiei after slaughtering corrupt abbots who embezzled famine relief funds. Carries overwhelming guilt for breaking his monastic vows, seeking an honorable death to balance his karmic ledger.',
    loyaltyQuest: 'The Temple of Broken Bells (reclaiming his dead master\'s prayer beads from the Osaka Gluttony horde).',
    sacrificeOutcome: 'In the Osaka campaign, he permanently shatters his knees holding back the collapsing granary roof, swearing to guard the Osaka seal until his bones turn to dust.',
  },
  {
    id: 'ayame',
    name: 'Ayame of the Mist',
    kanji: 'あやめ (霞の巫女)',
    role: 'Blind Shrine Maiden & Spirit Seer (Miko)',
    weapon: 'Sacred梓弓 (Azusa-yumi / Catalpa Bow) & Gohei Wand',
    backstory: 'Born without physical sight, she perceives the world purely through Sin Residue and spiritual leylines. Her village sacrificed her twin sister to a water serpent demon; Akihiko arrived too late to save the sister, but saved Ayame.',
    loyaltyQuest: 'The Cleansing of the Weeping Spring (severing her sister’s bound lingering spirit in the Kabukicho pleasure quarter).',
    sacrificeOutcome: 'Weaves her very soul into the spiritual barrier surrounding the Kyoto and Edo leylines, becoming a guiding spirit across Japan’s sacred waterways.',
  },
  {
    id: 'kagehisa',
    name: 'Kagehisa',
    kanji: '影久 (抜忍)',
    role: 'Rogue Shinobi Assassin (Nukenin)',
    weapon: 'Twin Chokutō & Concealed Kusarigama',
    backstory: 'Raised by an underground assassination syndicate contracted by corrupt Kyoto ministers. Sentenced to death after refusing to slit the throat of an infant target. Cynical, sardonic, but fiercely protective of the weak.',
    loyaltyQuest: 'Severing the Kurozuka Scroll (hunting down his former shinobi grandmaster who allied with the Greed Demon in Edo).',
    sacrificeOutcome: 'In Yokohama, he shields Akihiko from the Envy Demon\'s cursed obsidian needle, losing his life with a peaceful smirk: "Finally... I died for someone worth a damn."',
  },
  {
    id: 'kurogane',
    name: 'Kurogane',
    kanji: '黒鉄 (呪禁鍛冶)',
    role: 'Disgraced Cursed Blacksmith & Onmyō Smith',
    weapon: 'Heavy Forging Hammer & Quicksilver Chisel',
    backstory: 'Once the premier armorer to the Fujiwara clan. He experimented with quenching blades in Sin Residue to forge immortal weapons; his masterpiece blade awoke the first demon that murdered his wife and apprentice.',
    loyaltyQuest: 'The Quenched Soul (reforging Akihiko’s broken ancestral katana using celestial meteoric ore to resist demon corrosion).',
    sacrificeOutcome: 'Spends his final years forging the seven sealing steles with his own blood as flux, dying of metal-poisoning upon finishing the Okinawa Wrath Stele.',
  },
];

export const TIMELINE_ACT_BREAKDOWN = [
  {
    act: 'PROLOGUE',
    year: '980 – 990 AD',
    title: 'The Child of the Eclipse (Tatarii-ko 祟り子)',
    setting: 'Foot of Mount Hiei & Rural Yamashiro Province',
    events: [
      {
        title: 'Scene 1: The Total Solar Eclipse & The Bloody Delivery',
        text: 'The sun is swallowed by a black rim of fire at midday. Akihiko is born with pitch-black irises and a faint, birthmark-like stigma of Sin Residue on his right shoulder. The village elders declare him a Tatarii-ko (cursed omen). His terrified mother abandons him on the riverbank of the Kamo River, wrapped only in a hemp robe marked with the Minamoto crest.',
      },
      {
        title: 'Scene 2: Growing Up as the Village Pariah',
        text: 'Surviving through the grudging charity of a reclusive blind woodsman, Akihiko grows up enduring stones thrown by villagers whenever crops fail or blights occur. He is forbidden from setting foot on shrine grounds.',
      },
      {
        title: 'Choice Node 1 (The Turning Point): Confrontation at the Well',
        text: 'Village youths corner 10-year-old Akihiko with sharpened bamboo poles, blaming him for a cattle disease. Player chooses: [A. Quiet Compassion & Endurance] (Takes the beating to shield a crying toddler; +15 Honor, -10 Sin Resonance) OR [B. Cold Resentment & Threat of Blood] (Drives a bamboo stake through the ringleader’s hand; +20 Sin Resonance, -10 Honor, unlocks Intimidation path).',
      },
    ],
  },
  {
    act: 'ACT I',
    year: '995 AD',
    title: 'The Blade Forged in Solitude (孤高の剣)',
    setting: 'Deep Bamboo Forest of Mount Kurama',
    events: [
      {
        title: 'Training Under Master Genryu',
        text: 'Akihiko is taken in by Genryu, a retired warrior who mastered the Shinkage flow. He spends five grueling years swinging a waterlogged iron bokken 3,000 times a day under the icy spray of the Kurama Waterfall.',
      },
      {
        title: 'First Blood: The Kegare Fiend Incursion',
        text: 'A wandering band of minor Sin Residue monsters (Gaki) slaughter a merchant caravan. Akihiko draws mortal steel for the first time. He discovers that normal swords chip against demon flesh unless the wielder channels spiritual will (Ki) into the edge.',
      },
      {
        title: 'The Crystallization of Philosophy',
        text: 'Standing over the carnage, watching villagers flee from him even after he saved them, Akihiko carves his oath into a stone jizō statue: "Humanity is cowardly, venal, and cruel. Yet they love, they weep, and they rebuild. I will be their shield from the shadows."',
      },
    ],
  },
  {
    act: 'ACT II',
    year: '1005 AD',
    title: 'The Gathering & The Heian Calamity (平安の劫火)',
    setting: 'The Burning Provinces of Central Japan',
    events: [
      {
        title: 'The Day the Sky Wept Blood',
        text: 'A celestial convergence causes accumulated centuries of human greed, lust, and wrath to rupture the spiritual leylines. Black pillars of Sin Residue erupt in seven regions. The Emperor retreats behind sealed wards, abandoning the nation to anarchy.',
      },
      {
        title: 'Recruiting the Four Companions',
        text: 'Akihiko travels across war-torn provinces: he rescues Monk Dokan from an angry mob of peasants; frees Ayame from an onmyōji sacrificial pyre; out-duels the assassin Kagehisa in a rain-drenched bamboo grove; and recovers Kurogane from a burning forge where he sought suicide.',
      },
      {
        title: 'Campfire Dialogue Systems & The Oath of Fellowship',
        text: 'Nightly campfires serve as the emotional heart of Act II. Players choose which companion to sit with, unraveling their deepest regrets. The party realizes they are not fighting to conquer an empire, but to walk willingly into a collective grave.',
      },
    ],
  },
  {
    act: 'ACT III',
    year: '1006 – 1009 AD',
    title: 'The Seven Campaigns of Blood (七大罪の討伐戦)',
    setting: 'All Across the Japanese Archipelago (Kyoto to Okinawa)',
    events: [
      {
        title: 'Campaign 1 (Kyoto - Pride): The Falling Court',
        text: 'Battle at the burning Suzaku Gate against Taimatsuten-O. Aristocrats offer gold to save themselves while women and children are trampled. Akihiko refuses the imperial bribe, prioritizing civilian rescue. The Pride Demon is battered into submission and anchored to the capital bedrock.',
      },
      {
        title: 'Campaign 2 (Tokyo/Edo - Greed): The Gilded Mire',
        text: 'The Kanto marshlands are turned into a swamp of molten coin by Kin-Mo Gaki. Kagehisa lures the beast into a freezing tidal surge. Kurogane hammers the Crucible Seal into the demon\'s maw, burning his flesh forever.',
      },
      {
        title: 'Campaign 3 (Kabukicho - Lust): The Hall of Mirrors',
        text: 'Infiltrating the phantasmagoria pleasure houses. Akihiko resists hallucinations of the loving mother he never had. Ayame pierces the Courtesan Demon\'s heart with an Azusa arrow, but the spiritual fallout blinds her spirit-sight permanently.',
      },
      {
        title: 'Campaign 4 (Osaka - Gluttony): Famine’s Maw',
        text: 'Confronting the bottomless devouring beast in the scorched granaries. Dokan takes the brute force of the demon’s acid maw, holding the line while Akihiko delivers a seven-fold vacuum slash that severs its digestive core.',
      },
      {
        title: 'Campaign 5 (Hokkaido/Ezo - Sloth): The Frost That Sleeps',
        text: 'Traversing the sub-zero blizzard where soldiers freeze smiling. Akihiko cuts his own hands to maintain focus. They defeat the Glacial Sloth Demon by detonating a volcanic fissure discovered by Kurogane, sealing it in permanent permafrost.',
      },
      {
        title: 'Campaign 6 (Yokohama - Envy): The Mirror of Blood',
        text: 'The Envy Demon assumes the faces of the party, attempting to pit Akihiko against Kagehisa. Kagehisa realizes the trick and leaps onto Akihiko\'s blade to expose the real demon\'s core, sacrificing his life to grant Akihiko the killing blow.',
      },
      {
        title: 'Campaign 7 (Okinawa - Wrath): The Final Sea of Fire',
        text: 'Arrival at the Ryukyu shores. The sea burns with demonic ichor. Guren-Rasetsu unleashes the combined fury of all fallen souls. The ultimate clash that pushes Akihiko to the brink of demonization.',
      },
    ],
  },
  {
    act: 'ACT IV',
    year: '1010 AD',
    title: 'The Discovery & The Seven Seals Ritual (七封の理)',
    setting: 'The Coastal Cliffs of Ryukyu & The Spiritual Map of Japan',
    events: [
      {
        title: 'The Crushing Revelation',
        text: 'Examining ancient stone tablets in an undersea cavern, Ayame and Akihiko uncover the horrifying cosmic truth: demons are not invaders—they are humanity\'s own spiritual exhaust. Slaughtering a demon only scatters its Sin Residue to coalesce again within decades. They CANNOT be destroyed.',
      },
      {
        title: 'Engineering the Seven Great Seals',
        text: 'The only solution is to construct seven eternal spiritual anchors at the cardinal leylines across Japan: Kyoto, Edo, Kabukicho, Osaka, Hokkaido, Yokohama, and Okinawa. Each seal requires a catalyst: an artifact quenched in demonic blood and bound to a living, self-sacrificing human soul.',
      },
      {
        title: 'The Heartbreaking Sacrifice of the Companions',
        text: 'One by one, the surviving companions embrace their eternal duty. Dokan guards the Osaka vault; Ayame anchors the central Kyoto ward; Kurogane hammers his final breath into the Edo and Okinawa steles. Akihiko is left alone with the Wrath Demon.',
      },
    ],
  },
  {
    act: 'EPILOGUE',
    year: '1010 AD & Modern Day (2026 AD)',
    title: 'The Hero Fades into Myth (神話の彼方へ)',
    setting: 'Ryukyu Sunrise / Modern Tokyo Surveillance Room',
    events: [
      {
        title: 'The Final Sunrise at the Cliffs',
        text: 'Akihiko drives his shattered katana into the black iron stele on the Okinawa cliff. The crimson ocean clears into crystal turquoise. His body begins to turn to petrified spirit stone. He smiles softly toward the rising sun: "Let them forget my name. Let them live in peace."',
      },
      {
        title: 'The Erasure from History',
        text: 'In Kyoto, the Imperial Bureau of Records systematically expunges all mention of Minamoto no Akihiko and the Seven Calamity campaigns to avoid admitting the government abandoned its people. His deeds survive only in obscure lullabies and mountain ghost folklore.',
      },
      {
        title: 'The Modern Bridge (JHDD Surveillance, 2026 AD)',
        text: 'A sleek underground control room beneath modern Tokyo. High-definition seismic and spiritual monitors flash red: [CRITICAL WARNING: SEAL #1 KYOTO STRUCTURAL INTEGRITY AT 41% - SEAL #3 SHINJUKU KABUKICHO SIN RESONANCE SURPASSING THRESHOLD]. A cold voice speaks: "The thousand-year seal of Minamoto no Akihiko is breaking. Prepare the Sinbound Project."',
      },
    ],
  },
];
