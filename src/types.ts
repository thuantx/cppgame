export interface Lesson {
  id: string; // e.g. "L1_1"
  title: string;
  concept: string; // The specific C++ concept being taught
  lore: string; // RPG Story wrapper
  objective: string; // RPG quest requirements + coding instructions
  codeTemplate: string;
  expectedOutput: string | string[]; // Expected stdout printed by compile/run
  standardSolution: string; // Code used to validate or show solution
  hints: string[];
  testCases: {
    input?: string;
    description: string;
    validate?: (output: string, code: string) => boolean;
  }[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  damage: number; // Attack power of this question against the boss
}

export interface Chapter {
  id: string; // e.g. "ch0"
  chapterNumber: number;
  title: string;
  learnCppRef: string; // "Chapter 0" etc.
  region: 'kh_nguyen' | 'magic_city' | 'dungeon' | 'summoner' | 'space_treasure' | 'debugging_clinic' | 'advanced_realms';
  regionName: string;
  description: string;
  bossName: string;
  bossHp: number;
  bossImage: string; // SVG path pattern or monster emblem representation
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export type EquipmentSlot = 'weapon' | 'armor' | 'shield' | 'accessory';

export interface EquipmentItem {
  id: string;
  name: string;
  description: string;
  slot: EquipmentSlot;
  attrBonus: string;
  icon: string;
  levelRequired: number;
}

export interface CharacterState {
  name: string;
  title: string; // "Thợ rèn tập sự", "Đại pháp sư C++", etc.
  level: number;
  exp: number;
  expToNextLevel: number;
  hp: number;
  maxHp: number;
  mana: number;
  maxMana: number;
  gold: number;
  inventory: EquipmentItem[];
  equipped: Record<EquipmentSlot, EquipmentItem | null>;
  completedLessons: string[]; // lesson IDs
  completedChapters: string[]; // chapter IDs
  readTheories: string[]; // lesson IDs of read theories
  guildId: string | null;
}

export interface SharedSnippet {
  id: string;
  sender: string;
  senderTitle: string;
  senderLevel: number;
  chapterTitle: string;
  code: string;
  comment: string;
  timestamp: string;
  likes: number;
  likedBy: string[]; // names of likers
}

export interface Guild {
  id: string;
  name: string;
  tag: string;
  description: string;
  level: number;
  members: {
    name: string;
    level: number;
    title: string;
    role: 'Chủ Hội' | 'Phó Hội' | 'Thành Viên';
    isCurrentUser?: boolean;
  }[];
  sharedSnippets: SharedSnippet[];
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  title: string;
  level: number;
  totalExp: number;
  guildTag: string | null;
  avgCompileTime: string; // e.g. "0.45s"
  solvedBosses: number;
  badgeCount: number;
  isCurrentUser?: boolean;
}
