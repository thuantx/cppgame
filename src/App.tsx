import { useState, useEffect, FormEvent } from 'react';
import { Chapter, CharacterState, Guild, LeaderboardEntry, EquipmentItem, SharedSnippet } from './types';
import { ALL_CHAPTERS } from './data/chapters';
import { ACADEMY_THEORIES } from './data/theories';
import { WorldMap } from './components/WorldMap';
import { LessonView } from './components/LessonView';
import { BossFight } from './components/BossFight';
import { Leaderboard } from './components/Leaderboard';
import { GuildView } from './components/GuildView';
import { CharacterSheet } from './components/CharacterSheet';
import { 
  Map as MapIcon, 
  Users, 
  Trophy, 
  User, 
  Sparkles, 
  Coins, 
  ArrowRight, 
  Volume2, 
  VolumeX, 
  ShieldAlert, 
  Award,
  ChevronRight,
  Flame,
  Globe,
  LogIn,
  LogOut,
  RefreshCw,
  CloudLightning,
  CloudOff,
  CheckCircle,
  Key
} from 'lucide-react';
import { auth, db, FirebaseUser, googleProvider, signInWithPopup, handleFirestoreError, OperationType } from './lib/firebase';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

const LOCAL_STORAGE_KEY = 'cpp_rpg_academy_character_v2';

export default function App() {
  // --- SOUND AND SFX TOGGLE STATES ---
  const [isMuted, setIsMuted] = useState(true);

  // --- INITIAL MOCK GUILDS DATA ---
  const INITIAL_GUILDS: Guild[] = [
    {
      id: "guild_clang",
      name: "Phái Pháp Sư Clang (Clang Sorcerers)",
      tag: "CLANG",
      description: "Hội nhóm nghiên cứu chuẩn C++20 tối giản, chuyên biên dịch siêu tốc và tịnh hóa lỗi rò rỉ RAM.",
      level: 4,
      members: [
        { name: "Pháp Sư Bjarne", level: 15, title: "Kiến trúc sư tối thượng C++", role: "Chủ Hội" },
        { name: "Tiểu Long Trỏ", level: 6, title: "Pháp sư Con trỏ C++", role: "Phó Hội" },
        { name: "RòRỉRAM", level: 4, title: "Kỵ sĩ OOP Thượng cổ", role: "Thành Viên" }
      ],
      sharedSnippets: [
        {
          id: "sn_1",
          sender: "Pháp Sư Bjarne",
          senderTitle: "Kiến trúc sư tối thượng C++",
          senderLevel: 15,
          chapterTitle: "Chương 12: Con Trỏ Cơ Bản",
          code: `// Bí quyết giải phóng con trỏ rương vàng\nint* goldBox = new int(500);\nstd::cout << "Gia tri: " << *goldBox << std::endl;\n\ndelete goldBox; // Luôn giải phóng!\ngoldBox = nullptr; // Khử hoang dã!`,
          comment: "Đừng bao giờ quên gán con trỏ bằng nullptr sau khi delete để loại bỏ hoàn toàn Trụ Con Trỏ Hoang Dã (Dangling Pointer) gây mập mờ vùng nhớ!",
          timestamp: "Hôm qua lúc 18:42",
          likes: 12,
          likedBy: ["Tiểu Long Trỏ"]
        },
        {
          id: "sn_2",
          sender: "Tiểu Long Trỏ",
          senderTitle: "Pháp sư Con trỏ C++",
          senderLevel: 6,
          chapterTitle: "Chương 1: Cơ bản về C++",
          code: `// Tối ưu dòng cin/cout\nstd::ios_base::sync_with_stdio(false);\nstd::cin.tie(NULL);`,
          comment: "Bỏ đồng bộ hóa luồng C và C++ giúp tốc độ nhập xuất (cin/cout) tăng lên gấp 3 lần trong các bài đấu bạo kích Chương 28!",
          timestamp: "Hôm nay lúc 09:15",
          likes: 7,
          likedBy: []
        }
      ]
    },
    {
      id: "guild_gcc",
      name: "Bang Hội Thợ Rèn GCC (GCC Hammers)",
      tag: "GCC",
      description: "Chiến sĩ hăng say rèn vũ khí C++ tối ưu. Thích tối giảm mã nguồn và ép dung lượng file nhị phân nhỏ nhất.",
      level: 3,
      members: [
        { name: "Alex LearnCpp", level: 12, title: "Thợ rèn vĩ đại", role: "Chủ Hội" },
        { name: "CúPhápĐạiVương", level: 5, title: "Thần Sứ Thừa Kế", role: "Phó Hội" }
      ],
      sharedSnippets: [
        {
          id: "sn_3",
          sender: "Alex LearnCpp",
          senderTitle: "Thợ rèn vĩ đại",
          senderLevel: 12,
          chapterTitle: "Chương 14: Lập Trình Hướng Đối Tượng",
          code: `// Constructor khởi tạo danh sách tối ưu\nclass Warrior {\nprivate:\n    int m_hp;\npublic:\n    Warrior(int hp) : m_hp { hp } {} // Uniform list init!\n};`,
          comment: "Dùng danh sách khởi tạo ngoặc nhọn `{}` ngăn chặn ép kiểu thu hẹp và chạy nhanh hơn nạp gán bình thường trong constructor!",
          timestamp: "2 ngày trước",
          likes: 14,
          likedBy: []
        }
      ]
    }
  ];

  const [guilds, setGuilds] = useState<Guild[]>(() => {
    const saved = localStorage.getItem('cpp_rpg_guilds_state');
    return saved ? JSON.parse(saved) : INITIAL_GUILDS;
  });

  useEffect(() => {
    localStorage.setItem('cpp_rpg_guilds_state', JSON.stringify(guilds));
  }, [guilds]);

  // --- CHARACTER PERSISTENCE STATE ---
  const DEFAULT_CHARACTER: CharacterState = {
    name: "Kỵ Sĩ Tập Sự",
    title: "Thợ rèn tập sự",
    level: 1,
    exp: 0,
    expToNextLevel: 100,
    hp: 100,
    maxHp: 100,
    mana: 50,
    maxMana: 50,
    gold: 25,
    inventory: [],
    equipped: {
      weapon: null,
      armor: null,
      shield: null,
      accessory: null,
    },
    completedLessons: [],
    completedChapters: [],
    readTheories: [],
    guildId: null,
  };

  const [character, setCharacter] = useState<CharacterState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_CHARACTER;
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(character));
  }, [character]);

  // --- FIREBASE USER AUTHENTICATION & SYNC MANAGEMENT ---
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authIsSignUp, setAuthIsSignUp] = useState(false);
  const [authError, setAuthError] = useState("");
  const [syncStatus, setSyncStatus] = useState<"synced" | "syncing" | "error" | "offline">("offline");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Track the authentication state changed
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        setSyncStatus("syncing");
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          let userDoc;
          try {
            userDoc = await getDoc(userDocRef);
          } catch (err) {
            handleFirestoreError(err, OperationType.GET, "users/" + firebaseUser.uid);
          }

          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data && data.character) {
              // Priority is cloud character when they first log in, to preserve progress across devices!
              setCharacter({
                ...data.character,
                readTheories: data.character.readTheories || []
              });
              setNamingInput(data.character.name);
            }
          } else {
            // First time registration or missing cloud record, push standard/current local state
            try {
              await setDoc(userDocRef, {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                character: character,
                updatedAt: new Date().toISOString()
              });
            } catch (err) {
              handleFirestoreError(err, OperationType.WRITE, "users/" + firebaseUser.uid);
            }
          }
          setSyncStatus("synced");
        } catch (error) {
          console.error("Lỗi đồng bộ Firebase:", error);
          setSyncStatus("error");
        }
      } else {
        setSyncStatus("offline");
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Automatic cloudsync on code level or chapter progress completions
  useEffect(() => {
    if (!user) return;

    const saveDataToCloud = async () => {
      setSyncStatus("syncing");
      try {
        const userDocRef = doc(db, "users", user.uid);
        try {
          await setDoc(userDocRef, {
            uid: user.uid,
            email: user.email,
            character: character,
            updatedAt: new Date().toISOString()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, "users/" + user.uid);
        }
        setSyncStatus("synced");
      } catch (err) {
        console.error("Lỗi đồng bộ mây:", err);
        setSyncStatus("error");
      }
    };

    const delayDebounceFn = setTimeout(() => {
      saveDataToCloud();
    }, 1500);

    return () => clearTimeout(delayDebounceFn);
  }, [character, user]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (authSubmitting) return;
    setAuthError("");
    setAuthSubmitting(true);
    try {
      if (authIsSignUp) {
        const userCredential = await createUserWithEmailAndPassword(auth, authEmail, authPassword);
        const userId = userCredential.user.uid;
        try {
          await setDoc(doc(db, "users", userId), {
            uid: userId,
            email: authEmail,
            character: character,
            updatedAt: new Date().toISOString()
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, "users/" + userId);
        }
        setSyncStatus("synced");
      } else {
        const userCredential = await signInWithEmailAndPassword(auth, authEmail, authPassword);
        const userId = userCredential.user.uid;
        const userDocRef = doc(db, "users", userId);
        let userDoc;
        try {
          userDoc = await getDoc(userDocRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, "users/" + userId);
        }
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data && data.character) {
            setCharacter({
              ...data.character,
              readTheories: data.character.readTheories || []
            });
            setNamingInput(data.character.name);
          }
        } else {
          try {
            await setDoc(userDocRef, {
              uid: userId,
              email: authEmail,
              character: character,
              updatedAt: new Date().toISOString()
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, "users/" + userId);
          }
        }
        setSyncStatus("synced");
      }
      setShowAuthModal(false);
      setAuthPassword("");
      setAuthEmail("");
    } catch (err: any) {
      let codeMessage = err.message;
      if (err.code === "auth/invalid-credential") {
        codeMessage = "Sai thông tin tài khoản hoặc mật khẩu!";
      } else if (err.code === "auth/weak-password") {
        codeMessage = "Mật khẩu quá ngắn! Phải từ 6 ký tự trở lên.";
      } else if (err.code === "auth/email-already-in-use") {
        codeMessage = "Thư chuyển thư (Email) đã được quân đoàn quân khác sử dụng!";
      } else if (err.code === "auth/invalid-email") {
        codeMessage = "Pháp danh Email không đúng định dạng!";
      }
      setAuthError(codeMessage);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (authSubmitting) return;
    setAuthError("");
    setAuthSubmitting(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const userResult = result.user;
      if (userResult) {
        const userId = userResult.uid;
        const userDocRef = doc(db, "users", userId);
        let userDoc;
        try {
          userDoc = await getDoc(userDocRef);
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, "users/" + userId);
        }
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data && data.character) {
            setCharacter({
              ...data.character,
              readTheories: data.character.readTheories || []
            });
            setNamingInput(data.character.name);
          }
        } else {
          try {
            await setDoc(userDocRef, {
              uid: userId,
              email: userResult.email,
              character: character,
              updatedAt: new Date().toISOString()
            });
          } catch (err) {
            handleFirestoreError(err, OperationType.WRITE, "users/" + userId);
          }
        }
        setSyncStatus("synced");
        setShowAuthModal(false);
      }
    } catch (err: any) {
      console.error("Lỗi đăng nhập Google:", err);
      let errMsg = err.message;
      if (err.code === "auth/popup-closed-by-user") {
        errMsg = "Cửa sổ đăng nhập đã bị đóng trước khi hoàn tất.";
      } else if (err.code === "auth/popup-blocked") {
        errMsg = "Trình duyệt đã chặn cửa sổ pop-up. Vui lòng cho phép hiện cửa sổ con!";
      } else if (err.code === "auth/cancelled-popup-request") {
        errMsg = "Liên kết popup đã bị hủy hoặc đang mở ở một lượt nhấn trước đó. Quý hiệp xin bấm lại từ từ.";
      }
      setAuthError(errMsg);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setSyncStatus("offline");
    } catch (err) {
      console.error("Lỗi khi đăng xuất dũng sĩ:", err);
    }
  };

  // --- WORLD MAP & SELECTION PATH STATE ---
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [activeTheoryLessonId, setActiveTheoryLessonId] = useState<string | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'map' | 'lesson' | 'boss_fight'>('map');
  const [activeTab, setActiveTab] = useState<'map' | 'guild' | 'leaderboard' | 'character'>('map');

  // --- RENAME MODAL ON START ---
  const [namingInput, setNamingInput] = useState(character.name);
  const [showNamingBox, setShowNamingBox] = useState(character.name === "Kỵ Sĩ Tập Sự");

  // --- LEVELING TITLES FORMULATION ---
  const getTitleForLevel = (lvl: number): string => {
    if (lvl === 1) return "Thợ rèn tập sự";
    if (lvl === 2) return "Pháp sư C++ tập sự";
    if (lvl === 3) return "Hiệp sĩ Con Trỏ C++";
    if (lvl === 4) return "Kiến trúc sư OOP Thượng cổ";
    return "Đại Pháp sư C++ Tối Thượng";
  };

  // --- COMPILING LEADERBOARD ENTRIES MULTIPLIER ---
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([
    { rank: 1, name: "Pháp Sư Bjarne", title: "Cha đẻ C++ vĩ đại", level: 28, totalExp: 9800, guildTag: "CLANG", avgCompileTime: "0.11s", solvedBosses: 6, badgeCount: 15 },
    { rank: 2, name: "Alex LearnCpp", title: "Thần Sứ Truyền Giáo LearnCpp", level: 25, totalExp: 7500, guildTag: "GCC", avgCompileTime: "0.19s", solvedBosses: 5, badgeCount: 12 },
    { rank: 3, name: "Tiểu Long Trỏ", title: "Đại pháp sư Con Trỏ", level: 6, totalExp: 2200, guildTag: "CLANG", avgCompileTime: "0.28s", solvedBosses: 3, badgeCount: 6 },
    { rank: 4, name: "CúPhápĐạiVương", level: 5, totalExp: 1400, guildTag: "GCC", avgCompileTime: "0.35s", solvedBosses: 2, badgeCount: 4 },
  ]);

  // Sync current user rankings into leaderboard state dynamically
  useEffect(() => {
    const userTotalExp = (character.level - 1) * 600 + character.exp + (character.completedChapters.length * 1000);
    const userEntry: LeaderboardEntry = {
      rank: 99, // position calculated at runtime on sort
      name: character.name,
      title: character.title,
      level: character.level,
      totalExp: userTotalExp,
      guildTag: character.guildId ? guilds.find(g => g.id === character.guildId)?.tag || null : null,
      avgCompileTime: character.equipped.accessory?.id === "eq_vector_ring" ? "0.22s" : "0.38s",
      solvedBosses: character.completedChapters.length,
      badgeCount: character.completedLessons.length + character.completedChapters.length,
      isCurrentUser: true,
    };

    // Filter out previous current user item
    const otherEntries = leaderboard.filter(e => !e.isCurrentUser);
    const combined = [...otherEntries, userEntry];
    setLeaderboard(combined);
  }, [character, guilds]);

  // --- CORE GAME ACTIONS ---

  // Equip legend item and boost stats
  const handleEquipItem = (item: EquipmentItem) => {
    setCharacter(prev => {
      const currentEquipped = prev.equipped[item.slot];
      
      // Compute inventory update swapping items
      let updatedInventory = prev.inventory.filter(i => i.id !== item.id);
      if (currentEquipped) {
        updatedInventory = [...updatedInventory, currentEquipped];
      }

      return {
        ...prev,
        equipped: {
          ...prev.equipped,
          [item.slot]: item
        },
        inventory: updatedInventory,
        // Boosted health mana limits on equipment additions
        maxHp: item.slot === 'armor' ? 150 : prev.maxHp,
        hp: item.slot === 'armor' ? 150 : prev.hp,
      };
    });
  };

  // Solve C++ mini puzzle from lesson panel
  const handleSolveLesson = (lessonId: string, goldReward: number, expReward: number) => {
    setCharacter(prev => {
      // Avoid duplication of rewards
      const alreadyLoved = prev.completedLessons.includes(lessonId);
      const nextCompleted = alreadyLoved ? prev.completedLessons : [...prev.completedLessons, lessonId];
      
      let nextExp = prev.exp + (alreadyLoved ? 0 : expReward);
      let nextLevel = prev.level;
      let nextExpLimit = prev.expToNextLevel;
      let levelUpOccurred = false;

      if (nextExp >= nextExpLimit) {
        nextLevel += 1;
        nextExp -= nextExpLimit;
        nextExpLimit = nextLevel * 100; // quadratic curves scaling
        levelUpOccurred = true;
      }

      return {
        ...prev,
        completedLessons: nextCompleted,
        gold: prev.gold + (alreadyLoved ? 0 : goldReward),
        exp: nextExp,
        level: nextLevel,
        expToNextLevel: nextExpLimit,
        title: getTitleForLevel(nextLevel),
        maxHp: nextLevel * 20 + 80,
        hp: nextLevel * 20 + 85,
        maxMana: nextLevel * 10 + 40,
        mana: nextLevel * 10 + 45
      };
    });

    setCurrentScreen('map');
  };

  const handleReadTheory = (lessonId: string) => {
    setCharacter(prev => {
      const alreadyRead = prev.readTheories?.includes(lessonId);
      if (alreadyRead) return prev;
      return {
        ...prev,
        readTheories: [...(prev.readTheories || []), lessonId]
      };
    });
    setActiveTheoryLessonId(null);
  };

  // Defeat final boss and win epic loot
  const handleVictoryOfBoss = (
    chapterId: string, 
    goldReward: number, 
    expReward: number, 
    epicGear: EquipmentItem | null
  ) => {
    setCharacter(prev => {
      const alreadyCleared = prev.completedChapters.includes(chapterId);
      const nextChapters = alreadyCleared ? prev.completedChapters : [...prev.completedChapters, chapterId];

      let nextExp = prev.exp + (alreadyCleared ? 0 : expReward);
      let nextLevel = prev.level;
      let nextExpLimit = prev.expToNextLevel;

      if (nextExp >= nextExpLimit) {
        nextLevel += 1;
        nextExp -= nextExpLimit;
        nextExpLimit = nextLevel * 100;
      }

      // Append epic drop item of the chapter if not already owned
      const inventoryHasIt = prev.inventory.some(i => i.id === epicGear?.id) || prev.equipped[epicGear?.slot || 'weapon']?.id === epicGear?.id;
      const nextInventory = (epicGear && !inventoryHasIt) ? [...prev.inventory, epicGear] : prev.inventory;

      return {
        ...prev,
        completedChapters: nextChapters,
        inventory: nextInventory,
        gold: prev.gold + (alreadyCleared ? 0 : goldReward),
        exp: nextExp,
        level: nextLevel,
        expToNextLevel: nextExpLimit,
        title: getTitleForLevel(nextLevel),
      };
    });

    setCurrentScreen('map');
  };

  // Joins a coding workspace faction / guild
  const handleJoinGuildState = (guildId: string) => {
    setCharacter(prev => ({
      ...prev,
      guildId: guildId
    }));

    setGuilds(prevGuilds => {
      return prevGuilds.map(guild => {
        if (guild.id === guildId) {
          // Add user as Member if not already in list
          const hasMember = guild.members.some(m => m.name === character.name);
          return {
            ...guild,
            members: hasMember ? guild.members : [...guild.members, {
              name: character.name,
              level: character.level,
              title: character.title,
              role: 'Thành Viên',
              isCurrentUser: true,
            }]
          };
        }
        return guild;
      });
    });
  };

  // Send / post client logic snippet to the active guild board
  const handleShareCodeSnippet = (code: string, comment: string, chapterTitle: string) => {
    if (!character.guildId) return;

    const newSnippet: SharedSnippet = {
      id: `sn_${Date.now()}`,
      sender: character.name,
      senderTitle: character.title,
      senderLevel: character.level,
      chapterTitle: chapterTitle,
      code: code,
      comment: comment,
      timestamp: "Vừa xong",
      likes: 0,
      likedBy: []
    };

    setGuilds(prev => prev.map(g => {
      if (g.id === character.guildId) {
        return {
          ...g,
          sharedSnippets: [newSnippet, ...g.sharedSnippets]
        };
      }
      return g;
    }));
  };

  // Upvote friend codes
  const handleLikeSnippet = (snippetId: string) => {
    setGuilds(prev => prev.map(g => {
      if (g.id === character.guildId) {
        return {
          ...g,
          sharedSnippets: g.sharedSnippets.map(sn => {
            if (sn.id === snippetId) {
              const alreadyLiked = sn.likedBy.includes(character.name);
              return {
                ...sn,
                likes: alreadyLiked ? sn.likes - 1 : sn.likes + 1,
                likedBy: alreadyLiked 
                  ? sn.likedBy.filter(n => n !== character.name) 
                  : [...sn.likedBy, character.name]
              };
            }
            return sn;
          })
        };
      }
      return g;
    }));
  };

  const handleApplyRename = () => {
    if (!namingInput.trim()) return;
    setCharacter(prev => ({
      ...prev,
      name: namingInput.trim()
    }));
    setShowNamingBox(false);
  };

  // Chapter fetching context variables
  const currentChapter = ALL_CHAPTERS.find(c => c.id === selectedChapterId) || ALL_CHAPTERS[0];
  const currentLesson = currentChapter.lessons.find(l => l.id === selectedLessonId) || currentChapter.lessons[0];

  const findLessonById = (id: string) => {
    for (const ch of ALL_CHAPTERS) {
      const found = ch.lessons.find(l => l.id === id);
      if (found) return found;
    }
    return null;
  };

  const activeLesson = activeTheoryLessonId ? findLessonById(activeTheoryLessonId) : null;
  const activeTheory = activeTheoryLessonId ? ACADEMY_THEORIES[activeTheoryLessonId] : null;

  return (
    <div id="rpg-applet-root" className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col justify-between">
      
      {/* 1. MASTER COGNITIVE HEADER BAR */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 shadow-md flex flex-wrap items-center justify-between gap-4">
        {/* Brand Crest */}
        <div 
          onClick={() => {
            setCurrentScreen('map');
            setActiveTab('map');
            setSelectedChapterId(null);
          }}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-xl font-bold shadow-md shadow-indigo-600/30 group-hover:scale-105 transition-transform duration-200">
            ⚔️
          </div>
          <div>
            <h1 className="text-sm font-extrabold font-display uppercase tracking-widest text-slate-100 flex items-center gap-1">
              C++ RPG Academy <span className="text-[10px] bg-indigo-950 text-indigo-400 font-mono px-1 rounded lowercase">beta</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">Dựa trên nền tảng LearnCpp.com</p>
          </div>
        </div>

        {/* Global Level Indicator Quick Display Display */}
        <div className="flex items-center gap-4 text-xs font-mono bg-slate-950/70 border border-slate-800 rounded-full px-3.5 py-1.5 self-center2 shrink-0">
          <div className="flex items-center gap-1.5 border-r border-slate-800 pr-3.5">
            <Award className="w-4 h-4 text-amber-500" />
            <span className="font-bold text-slate-200">{character.name}</span>
            <span className="bg-indigo-600 text-white text-[9px] font-bold px-1.5 rounded-sm">LV {character.level}</span>
          </div>

          <div className="flex items-center gap-1 text-amber-400 font-bold">
            <Coins className="w-4 h-4" />
            <span>{character.gold} G</span>
          </div>
        </div>

        {/* Firebase Cloud Sync & Authenticated User Status */}
        <div className="flex items-center gap-3">
          {/* Cloud Connection status badge */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono px-3 py-1 bg-slate-950/60 rounded-full border border-slate-800">
            {syncStatus === "synced" && (
              <>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold text-[10px]">Đã sao lưu</span>
              </>
            )}
            {syncStatus === "syncing" && (
              <>
                <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                <span className="text-amber-400 font-bold text-[10px]">Đang lưu...</span>
              </>
            )}
            {syncStatus === "error" && (
              <>
                <CloudOff className="w-3.5 h-3.5 text-red-500" />
                <span className="text-red-500 font-bold text-[10px]">Lỗi kết nối</span>
              </>
            )}
            {syncStatus === "offline" && (
              <>
                <CloudOff className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-slate-500 font-bold text-[10px]">Lưu cục bộ</span>
              </>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-indigo-300 max-w-[120px] truncate hidden md:inline" title={user.email || ""}>
                {user.email}
              </span>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-1 text-[11px] font-bold font-mono px-3 py-1.5 bg-slate-850 hover:bg-slate-800 hover:text-red-400 text-slate-300 rounded border border-slate-700 transition cursor-pointer"
                title="Đăng xuất khỏi mây"
              >
                <LogOut className="w-3.5 h-3.5 text-rose-500" /> <span>Đăng Xuất</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setAuthError("");
                setShowAuthModal(true);
              }}
              className="flex items-center gap-1.5 text-[11px] font-extrabold font-mono px-3.5 py-1.5 bg-indigo-650 hover:bg-indigo-600 text-white rounded shadow-lg shadow-indigo-600/30 transition border border-indigo-600 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-amber-400" /> <span>Đăng nhập / Đăng ký</span>
            </button>
          )}
        </div>

        {/* Responsive System Operations Navigation Tabs */}
        <nav className="flex items-center gap-1">
          <button
            onClick={() => {
              setCurrentScreen('map');
              setActiveTab('map');
              setSelectedChapterId(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'map' && currentScreen === 'map'
                ? 'bg-indigo-600 text-white shadow shadow-indigo-600/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MapIcon className="w-4 h-4" /> Đại Lục Map
          </button>

          <button
            onClick={() => {
              setCurrentScreen('map');
              setActiveTab('guild');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'guild'
                ? 'bg-indigo-600 text-white shadow shadow-indigo-600/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" /> Bang Hội
          </button>

          <button
            onClick={() => {
              setCurrentScreen('map');
              setActiveTab('leaderboard');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'leaderboard'
                ? 'bg-indigo-600 text-white shadow shadow-indigo-600/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Trophy className="w-4 h-4" /> Bảng Xếp Hạng
          </button>

          <button
            onClick={() => {
              setCurrentScreen('map');
              setActiveTab('character');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'character'
                ? 'bg-indigo-600 text-white shadow shadow-indigo-600/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-4 h-4" /> Pháp Khí & Hồ Sơ
          </button>
        </nav>
      </header>

      {/* 2. RENAME DIALOG MOD AL ON FIRST VISIT ONLY */}
      {showNamingBox && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-sm w-full p-6 rounded-xl text-center space-y-4 shadow-2xl">
            <div className="w-16 h-16 bg-indigo-950 border border-indigo-600/50 text-indigo-400 rounded-full flex items-center justify-center text-3xl mx-auto shadow-inner animate-[pulse_2s_infinite]">
              ⛩️
            </div>
            <h3 className="font-extrabold text-base text-slate-100">Khai Tên Lập Thệ Nhập Đại Lục!</h3>
            <p className="text-xs text-slate-400 leading-normal">
              Chào mừng học sinh dũng cảm! Hãy điền danh xưng anh hùng của bạn để khắc sâu thành tựu rèn luyện lên bảng vàng C++ Thế giới RPG.
            </p>
            <div className="space-y-3">
              <input 
                type="text"
                value={namingInput}
                onChange={(e) => setNamingInput(e.target.value)}
                maxLength={20}
                required
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-center rounded px-3 py-2 text-sm focus:outline-none focus:border-indigo-500"
                placeholder="Nhập danh xưng dũng sĩ..."
              />
              <button
                onClick={handleApplyRename}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 rounded transition-colors"
              >
                Tuyên Thệ & Vào Game
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2.5 CLOUD BACKUP & AUTHENTICATION DIALOG OVERLAY */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 max-w-md w-full p-6 rounded-xl space-y-5 shadow-2xl relative">
            
            {/* Close button */}
            <button 
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200 font-bold text-lg cursor-pointer"
            >
              ×
            </button>

            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-indigo-950/50 border border-indigo-500/30 text-indigo-400 rounded-full flex items-center justify-center text-2xl mx-auto shadow-md">
                ☁️
              </div>
              <h3 className="font-extrabold text-base font-display uppercase tracking-wider text-slate-100">Liên Kết Mây Pháp Lực</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Đăng ký tài khoản để đồng bộ hóa sinh mệnh dũng sĩ, tài nguyên vàng (Gold) và toàn bộ hành trình rèn vũ khí C++ vinh quang!
              </p>
            </div>

            {/* Auth Tab Selector */}
            <div className="flex border-b border-slate-800">
              <button 
                onClick={() => {
                  setAuthIsSignUp(false);
                  setAuthError("");
                }}
                className={`flex-1 pb-2.5 text-xs font-bold font-mono border-b-2 text-center transition ${
                  !authIsSignUp 
                    ? 'border-indigo-500 text-indigo-400 font-extrabold' 
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Đăng Nhập (Login)
              </button>
              <button 
                onClick={() => {
                  setAuthIsSignUp(true);
                  setAuthError("");
                }}
                className={`flex-1 pb-2.5 text-xs font-bold font-mono border-b-2 text-center transition ${
                  authIsSignUp 
                    ? 'border-indigo-500 text-indigo-400 font-extrabold' 
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                Đăng Ký Mới (Register)
              </button>
            </div>

            {/* Error Indicator Box */}
            {authError && (
              <div className="bg-rose-950/40 border border-rose-800/60 p-3 rounded text-[11px] text-rose-300 font-mono text-center flex items-center justify-center gap-1.5 animate-[shake_0.4s_ease-in-out]">
                ⚠️ <span className="flex-1 leading-normal">{authError}</span>
              </div>
            )}

            {/* Auth Input Fields Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-450 block text-slate-400">
                  Pháp Danh Email
                </label>
                <input 
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                  disabled={authSubmitting}
                  placeholder="viethiep@academy.com"
                  className="w-full bg-slate-950 border border-slate-800 disabled:opacity-55 rounded px-3.5 py-2.5 text-slate-200 font-mono text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-450 block text-slate-400">
                  Bùa Hộ Vệ (Mật Mã)
                </label>
                <div className="relative">
                  <input 
                    type="password"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    required
                    minLength={6}
                    disabled={authSubmitting}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-800 disabled:opacity-55 rounded px-3.5 py-2.5 text-slate-200 font-mono text-xs focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                  <div className="absolute right-3.5 top-3.5 text-slate-600">
                    <Key className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {authIsSignUp && (
                <div className="text-[10px] bg-slate-950/50 p-3 rounded text-slate-300 border border-slate-800 flex items-center gap-2 leading-relaxed">
                  ✨ <span>Mẹo: Quá trình học C++ cục bộ hiện tại của dũng sĩ sẽ được đồng bộ ngay lên máy chủ mây sau khi bái nhập thành công!</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-400 disabled:border-slate-700 disabled:cursor-not-allowed text-white font-extrabold text-xs py-3 rounded shadow-lg shadow-indigo-600/20 transition cursor-pointer flex items-center justify-center gap-1.5 border border-indigo-500"
              >
                {authSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>Đang Pháp Thuật...</span>
                  </>
                ) : (
                  <>
                    <span>{authIsSignUp ? "Khai Hội & Đăng Ký Tài Khoản" : "Hiệp Điệp & Đăng Nhập"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative flex items-center justify-center my-1 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              <span className="absolute inset-x-0 h-px bg-slate-800"></span>
              <span className="relative bg-slate-900 px-3 z-10">Bùa Đăng Nhập Nhanh</span>
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={authSubmitting}
              className="w-full bg-slate-950 hover:bg-slate-900 disabled:opacity-50 disabled:cursor-not-allowed text-slate-200 border border-slate-800 hover:border-slate-700 font-bold text-xs py-2.5 rounded transition cursor-pointer flex items-center justify-center gap-2"
            >
              {authSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-400" />
                  <span>Đang mở mây...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                  </svg>
                  <span>Đại Nhập Bằng Gmail (Google)</span>
                </>
              )}
            </button>

            <div className="pt-2 text-center">
              <button
                onClick={() => setShowAuthModal(false)}
                className="text-slate-450 hover:text-slate-350 text-[11px] font-mono transition underline text-slate-400 cursor-pointer"
              >
                Tiếp tục chơi với tư cách Khách Lữ Hành
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 2.8 CORE THEORY DETAIL PORTAL DIALOG */}
      {activeTheoryLessonId && activeLesson && activeTheory && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border-2 border-amber-500 max-w-2xl w-full rounded-2xl shadow-2xl p-6 space-y-6 md:my-8 text-left relative max-h-[90vh] overflow-y-auto">
            {/* Corner retro details */}
            <div className="absolute top-2 left-2 text-[10px] text-amber-500/40 font-mono select-none">C++ BOOK</div>
            <div className="absolute top-2 right-2 text-[10px] text-amber-500/40 font-mono select-none">ACADEMY</div>
            
            {/* Header details */}
            <div className="text-center pt-2 space-y-2 border-b border-slate-800 pb-4">
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                📖 Bí Kíp Thần Chú: {activeTheoryLessonId}
              </span>
              <h3 className="font-extrabold text-xl text-slate-100 font-display tracking-tight leading-tight pt-1">
                {activeLesson.title}
              </h3>
              <p className="text-xs text-indigo-300 font-mono">{activeTheory.concept}</p>
            </div>

            {/* Explanation section */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono font-extrabold uppercase text-slate-200 tracking-wider flex items-center gap-1.5 border-l-2 border-slate-500 pl-2">
                🔮 Bản Chất Phép Thuật (Core Concept)
              </h4>
              <div className="text-xs text-slate-300 pl-2 leading-relaxed space-y-2 whitespace-pre-line font-sans">
                {activeTheory.explanation}
              </div>
            </div>

            {/* Code example section */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-mono font-extrabold uppercase text-slate-200 tracking-wider flex items-center gap-1.5 border-l-2 border-slate-500 pl-2">
                📜 Trận Pháp Mẫu (Example Code)
              </h4>
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl relative">
                <div className="absolute top-2 right-3 text-[9px] font-mono text-slate-600 select-none">C++ ISO Standard</div>
                <pre className="font-mono text-xs text-emerald-400 overflow-x-auto whitespace-pre leading-relaxed scrollbar-thin">
                  {activeTheory.codeExample}
                </pre>
              </div>
            </div>

            {/* Pro tip helper banner */}
            <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl flex items-start gap-3">
              <div className="text-xl shrink-0">💡</div>
              <div className="space-y-1">
                <h5 className="text-[11px] font-mono font-bold tracking-wider uppercase text-amber-300">Cẩm nang Tu Luyện (Pro Tip)</h5>
                <p className="text-[11px] text-amber-150 leading-normal font-sans">
                  {activeTheory.proTip}
                </p>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <button
                onClick={() => setActiveTheoryLessonId(null)}
                className="w-full sm:w-auto px-4 py-2.5 text-xs font-bold font-mono text-slate-400 hover:text-slate-200 bg-slate-955 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-lg cursor-pointer text-center"
              >
                Hành Trang Trở Về (Đóng)
              </button>
              
              <button
                onClick={() => handleReadTheory(activeTheoryLessonId)}
                className="w-full sm:w-auto bg-amber-600 hover:bg-amber-500 shadow-xl shadow-amber-600/10 text-white font-mono font-extrabold text-xs px-6 py-2.5 rounded-lg border border-amber-500 animate-[pulse_3s_infinite] text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Tôi Đã Lĩnh Ngộ Lý Thuyết! ⚔️</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 3. MAIN GAME SCREEN ROUTER STAGE */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {currentScreen === 'lesson' && (
          <LessonView 
            lesson={currentLesson}
            character={character}
            onSolveLesson={handleSolveLesson}
            onBackToMap={() => {
              setCurrentScreen('map');
              setActiveTab('map');
            }}
          />
        )}

        {currentScreen === 'boss_fight' && (
          <BossFight 
            chapter={currentChapter}
            character={character}
            onVictory={handleVictoryOfBoss}
            onBackToMap={() => {
              setCurrentScreen('map');
              setActiveTab('map');
            }}
          />
        )}

        {currentScreen === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* RIGHT DRAWER BAR / LEFT NAVIGATION CORNER BASED ON TAB */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {activeTab === 'map' && (
                <>
                  <WorldMap 
                    chapters={ALL_CHAPTERS}
                    completedChapters={character.completedChapters}
                    activeChapterId={selectedChapterId}
                    onSelectChapter={(id) => setSelectedChapterId(id)}
                    level={character.level}
                  />

                  {/* ACTIVE CHAPTER QUESTS PANEL SECTION LIST */}
                  {selectedChapterId && (
                    <div className="bg-slate-900 border border-slate-700/60 p-5 rounded-xl shadow-xl animate-fade-in space-y-4">
                      {/* Chapter Title & objective */}
                      <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                        <div>
                          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 border border-indigo-950 px-2 py-0.5 rounded">
                            Chương {currentChapter.chapterNumber}
                          </span>
                          <h3 className="font-bold text-base text-slate-100 mt-1.5 flex items-center gap-1.5">
                            🏰 Vùng Học Lộ: {currentChapter.title}
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">{currentChapter.description}</p>
                        </div>
                        
                        {/* Battle BOSS action Trigger */}
                        <button
                          onClick={() => {
                            // Require at least all lessons completed or some chapter progression before fighting Boss
                            const unsolved = currentChapter.lessons.some(l => !character.completedLessons.includes(l.id));
                            if (unsolved) {
                              alert("⚠️ CHƯA KHAI THÔNG PHÉP LỰC! Bạn cần học hết các ải nhiệm vụ (nhiệm vụ mã nguồn) trong hàng ngũ trước khi khiêu chiến Thủ Vệ Boss!");
                            } else {
                              setCurrentScreen('boss_fight');
                            }
                          }}
                          className={`flex items-center gap-1.5 text-xs font-bold font-mono px-4 py-2 rounded-lg transition shadow-lg ${
                            currentChapter.lessons.every(l => character.completedLessons.includes(l.id))
                              ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                              : 'bg-slate-950 text-slate-500 cursor-not-allowed border border-slate-850'
                          }`}
                        >
                          👿 Đấu Boss: {currentChapter.bossName}
                        </button>
                      </div>

                      {/* Quests Node Items Lists */}
                      <div className="space-y-3">
                        <h4 className="text-[10px] text-indigo-300 font-mono tracking-wider uppercase font-bold">Danh sách Môn Phái Ải Nhiệm Vụ</h4>
                        {currentChapter.lessons.map((lesson) => {
                          const isCompleted = character.completedLessons.includes(lesson.id);
                          const isTheoryRead = (character.readTheories || []).includes(lesson.id) || isCompleted;
                          
                          return (
                            <div 
                              key={lesson.id}
                              className={`p-4 rounded-xl border flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 transition-all duration-200 ${
                                isCompleted 
                                  ? 'bg-emerald-950/25 border-emerald-900/50 text-emerald-100' 
                                  : isTheoryRead
                                    ? 'bg-slate-900/50 border-slate-800/70 text-slate-200'
                                    : 'bg-slate-950 border-slate-900/80 text-slate-300'
                              }`}
                            >
                              <div className="text-left flex-1 space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className={`w-2.5 h-2.5 rounded-full ${isCompleted ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-slate-700'}`} />
                                  <span className="font-mono text-[9px] bg-slate-900 px-2 py-0.5 rounded border border-slate-850 text-slate-400">{lesson.id}</span>
                                  <h5 className="font-bold text-xs text-slate-100">{lesson.title}</h5>
                                  
                                  {isTheoryRead ? (
                                    <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/40 px-2 py-0.5 rounded flex items-center gap-1 font-bold">
                                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" /> Đã thông lý thuyết
                                    </span>
                                  ) : (
                                    <span className="text-[9px] font-mono text-amber-400 bg-amber-950/40 border border-amber-900/30 px-2 py-0.5 rounded flex items-center gap-1 font-bold animate-pulse">
                                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" /> Chưa xem lý thuyết
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-400 pl-4 leading-normal">{lesson.concept}</p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                                {/* Button read theory */}
                                <button
                                  onClick={() => setActiveTheoryLessonId(lesson.id)}
                                  className={`text-[11px] font-bold font-mono px-3 py-1.5 rounded-lg border transition duration-200 flex items-center gap-1 cursor-pointer ${
                                    isTheoryRead
                                      ? 'bg-slate-905 bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-350'
                                      : 'bg-amber-600/15 hover:bg-amber-500/20 text-amber-300 border-amber-500/40 animate-[pulse_2.5s_infinite]'
                                  }`}
                                >
                                  📖 {isTheoryRead ? "Xem lại Lý thuyết" : "Bản lý thuyết"}
                                </button>

                                {/* Button take quest */}
                                <button
                                  disabled={!isTheoryRead}
                                  onClick={() => {
                                    if (!isTheoryRead) return;
                                    setSelectedLessonId(lesson.id);
                                    setCurrentScreen('lesson');
                                  }}
                                  className={`text-[11px] font-bold font-mono px-3.5 py-1.5 rounded-lg transition duration-200 flex items-center gap-1 cursor-pointer ${
                                    !isTheoryRead
                                      ? 'bg-slate-900 text-slate-600 border border-slate-950 cursor-not-allowed opacity-45'
                                      : isCompleted 
                                        ? 'bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-800' 
                                        : 'bg-indigo-600 hover:bg-indigo-505 hover:bg-indigo-550 text-white shadow shadow-indigo-600/20'
                                  }`}
                                >
                                  {!isTheoryRead ? "🔒 Khóa" : isCompleted ? "Học Lại (Review)" : "Vượt Ải Luyện Đan"}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              {activeTab === 'guild' && (
                <GuildView 
                  character={character}
                  guilds={guilds}
                  onJoinGuild={handleJoinGuildState}
                  onShareCode={handleShareCodeSnippet}
                  onLikeSnippet={handleLikeSnippet}
                />
              )}

              {activeTab === 'leaderboard' && (
                <Leaderboard entries={leaderboard} />
              )}

              {activeTab === 'character' && (
                <CharacterSheet 
                  character={character}
                  onEquipItem={handleEquipItem}
                />
              )}
            </div>

            {/* LEFT COLUMN: HERO AVATAR DISPLAY (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6 sticky top-20">
              <CharacterSheet 
                character={character}
                onEquipItem={handleEquipItem}
              />

              {/* CLOUD CONNECTION STATUS CONTAINER */}
              <div className="bg-slate-900 border border-slate-700/60 rounded-xl p-4 text-xs space-y-3 text-slate-300">
                <span className="font-mono text-indigo-400 font-bold uppercase tracking-wide flex items-center gap-1">
                  ☁️ Mây Pháp Bảo (Cloud Sync)
                </span>
                
                <div className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-slate-400">Trạng thái:</span>
                    {user ? (
                      <span className="text-emerald-400 font-bold">● Đã liên kết mây</span>
                    ) : (
                      <span className="text-amber-500 font-bold">● Khách (Chưa lưu mây)</span>
                    )}
                  </div>

                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-slate-400">Pháp danh:</span>
                    <span className="text-slate-200 truncate max-w-[150px] font-bold" title={user?.email || "Chưa đăng nhập"}>
                      {user ? user.email : "Vô danh hiệp"}
                    </span>
                  </div>

                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-slate-400">Ghi nhận:</span>
                    <span className={user ? "text-emerald-400 font-bold" : "text-slate-500 font-bold"}>
                      {user ? "Đồng bộ tức thời" : "Tự chọn lưu"}
                    </span>
                  </div>
                </div>

                {!user ? (
                  <button
                    onClick={() => {
                      setAuthError("");
                      setShowAuthModal(true);
                    }}
                    className="w-full bg-indigo-650/40 hover:bg-indigo-600/60 border border-indigo-600/50 py-2 rounded text-[11px] font-mono text-indigo-300 font-bold uppercase transition cursor-pointer"
                  >
                    Đăng Ký Lưu Tiến Trình
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={async () => {
                        setSyncStatus("syncing");
                        try {
                          const userDocRef = doc(db, "users", user.uid);
                          try {
                            await setDoc(userDocRef, {
                              uid: user.uid,
                              email: user.email,
                              character: character,
                              updatedAt: new Date().toISOString()
                            });
                          } catch (err) {
                            handleFirestoreError(err, OperationType.WRITE, "users/" + user.uid);
                          }
                          setSyncStatus("synced");
                        } catch (err: any) {
                          setSyncStatus("error");
                          alert("❌ Có lỗi xảy ra trong quá trình đồng bộ: " + err.message);
                        }
                      }}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-550 py-2 rounded text-[11px] font-mono text-white font-bold transition flex items-center justify-center gap-1 shadow cursor-pointer text-center"
                    >
                      <RefreshCw className="w-3 h-3 animate-pulse" /> Sao lưu thủ công
                    </button>
                  </div>
                )}
              </div>

              {/* RPG ACADEMY ADVICE BAR */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs space-y-2 text-slate-300">
                <span className="font-mono text-indigo-400 font-bold uppercase tracking-wide flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" /> Sấm ngôn từ Trưởng Lão
                </span>
                <p className="leading-relaxed">
                  "Trên nẻo đường rèn kiếm C++, việc tối ưu bộ nhớ là cảnh giới tối thượng. Từ Chương 19 Smart pointer (Con trỏ thông minh), hãy khước từ 'new' và 'delete' vụng về, chuyển sang dùng bùa hộ vệ **std::unique_ptr** để hào kiệt tự quản lý RAM an hảo!"
                </p>
                <div className="pt-1 select-none flex items-center gap-1.5 font-mono text-[9px] text-slate-500">
                  <Globe className="w-3.5 h-3.5" /> Giáo án đối chiếu: LearnCpp.com Chapter 19
                </div>
              </div>
            </div>

          </div>
        )}
      </main>

      {/* 4. FOOTER CREDITS */}
      <footer className="bg-slate-900 border-t border-slate-800/80 px-4 py-3 mt-10 text-center text-xs text-slate-500 select-none">
        <p>© 2026 C++ RPG Academy. Giáo trình rèn luyện dựa trên học thuật chuẩn của LearnCpp.com. Mọi thử mã được biên cấu bằng tình thương và chuẩn ma đạo C++20.</p>
      </footer>
    </div>
  );
}
