import React, { useState } from 'react';
import { Chapter } from '../types';
import { ROADMAP_INDEX } from '../data/chapters';
import { Compass, BookOpen, Lock, CheckCircle, ChevronRight, Map, Star } from 'lucide-react';

interface WorldMapProps {
  chapters: Chapter[];
  completedChapters: string[];
  activeChapterId: string | null;
  onSelectChapter: (chapterId: string) => void;
  level: number;
}

interface MapNode {
  id: string;
  key: Chapter['region'];
  name: string;
  coordinates: { x: number; y: number }; // Percentage values
  colorClass: string;
  lineColor: string;
  emoji: string;
  description: string;
  details: string;
  levelRequired: number;
}

export const MAP_NODES: MapNode[] = [
  {
    id: "ch1",
    key: "kh_nguyen",
    name: "Vùng đất Khởi nguyên",
    coordinates: { x: 18, y: 35 },
    colorClass: "from-emerald-500 to-teal-600 shadow-emerald-500/50",
    lineColor: "stroke-emerald-500",
    emoji: "🪵",
    description: "Nhận vũ khí luyện tập & lệnh cout/cin cơ bản",
    details: "Chương 0 & 1 - Nơi bắt đầu chuẩn bị gươm đao. Bạn rèn dũa lò IDE và nạp năng lượng dòng dữ liệu.",
    levelRequired: 1
  },
  {
    id: "ch3_9", // This links to Ch 3 (Trạm Xá Gỡ Lỗi)
    key: "debugging_clinic",
    name: "Trạm Xá Gỡ Lỗi",
    coordinates: { x: 42, y: 18 },
    colorClass: "from-amber-500 to-orange-600 shadow-amber-500/50",
    lineColor: "stroke-amber-400",
    emoji: "🏥",
    description: "Tiêu trừ bùa chú, học Breakpoints & cách Debug",
    details: "Chương 3 & 9 - Sửa chữa các vũ khí lỗi ngữ nghĩa và điều hành thế trận ma thuật với try-catch.",
    levelRequired: 1
  },
  {
    id: "ch2",
    key: "magic_city",
    name: "Thành phố Phép thuật",
    coordinates: { x: 48, y: 55 },
    colorClass: "from-blue-500 to-indigo-600 shadow-blue-500/50",
    lineColor: "stroke-blue-500",
    emoji: "🔮",
    description: "Sáng chế Hàm ma đạo, định giá HP double",
    details: "Chương 2, 4 & 6 - Tiếp thu tuyệt chiêu tái sử dụng Hàm, định dạng biến dữ liệu chính xác và tối ưu bộ môn Toán tử.",
    levelRequired: 2
  },
  {
    id: "ch8",
    key: "dungeon",
    name: "Hầm ngục Vô tận",
    coordinates: { x: 78, y: 40 },
    colorClass: "from-rose-500 to-red-700 shadow-rose-500/50",
    lineColor: "stroke-rose-500",
    emoji: "☠️",
    description: "Vượt ải ngã rẽ và gieo xúc xắc mt19937",
    details: "Chương 8 - Thử thách sảnh rải đầy switch-case, khống chế lũ yêu tinh bằng for-while và tạc bạo kích ngẫu nhiên mt19937.",
    levelRequired: 3
  },
  {
    id: "ch12",
    key: "space_treasure",
    name: "Kho báu Không gian",
    coordinates: { x: 50, y: 85 },
    colorClass: "from-purple-500 to-fuchsia-600 shadow-purple-500/50",
    lineColor: "stroke-purple-500",
    emoji: "🎒",
    description: "Khám phá Con Trỏ và bảo bối std::vector",
    details: "Chương 12 & 16 - Hiểu vị trí địa chỉ RAM. Chế tác đai kho báu vector tự động tăng tải ô giữ đồ.",
    levelRequired: 3
  },
  {
    id: "ch14",
    key: "summoner",
    name: "Học viện Triệu hồi sư",
    coordinates: { x: 82, y: 80 },
    colorClass: "from-pink-500 to-violet-600 shadow-pink-500/50",
    lineColor: "stroke-pink-500",
    emoji: "🏰",
    description: "Kiến tạo Boss với Class & Kế Thừa OOP",
    details: "Chương 14, 15 & 24 - Đỉnh cao rèn đúc sinh vật ảo. Khóa yếu điểm private, nhân bản gen boss siêu phàm.",
    levelRequired: 4
  }
];

export const WorldMap: React.FC<WorldMapProps> = ({
  chapters,
  completedChapters,
  activeChapterId,
  onSelectChapter,
  level,
}) => {
  const [hoverNode, setHoverNode] = useState<MapNode | null>(null);
  const [showRoadmapList, setShowRoadmapList] = useState(false);

  // Determine if a chapter/node is unlocked based on level & prerequisites
  const isNodeUnlocked = (node: MapNode) => {
    if (node.id === "ch1") return true; // first node is always unlocked
    
    // Previous node requirement check
    if (node.id === "ch3_9" || node.id === "ch2") {
      return completedChapters.includes("ch1");
    }
    if (node.id === "ch8") {
      return completedChapters.includes("ch2") || completedChapters.includes("ch3");
    }
    if (node.id === "ch12") {
      return completedChapters.includes("ch8");
    }
    if (node.id === "ch14") {
      return completedChapters.includes("ch12");
    }
    return level >= node.levelRequired;
  };

  const getNodeProgressionStatus = (node: MapNode) => {
    // Map Ch ID equivalents to look in completedChapters
    let lookId = node.id;
    if (node.id === "ch3_9") lookId = "ch3"; // Map node points to Ch 3 (Trạm xá)
    
    if (completedChapters.includes(lookId)) {
      return 'completed';
    }
    if (isNodeUnlocked(node)) {
      return 'unlocked';
    }
    return 'locked';
  };

  return (
    <div id="rpg-world-map-container" className="flex flex-col gap-5">
      {/* Map Control Bar Banner */}
      <div className="bg-slate-900 border border-slate-705 border-slate-700/60 p-4 rounded-xl flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-2">
          <Map className="w-5 h-5 text-indigo-400" />
          <div>
            <h2 className="font-bold text-sm text-slate-100">Bản Đồ Đại Lục C++ (C++ RPG World Map)</h2>
            <p className="text-xs text-slate-400">Chọn một vùng đất và hoàn tất bài tập để mở khóa bí kíp ma đạo tiếp theo</p>
          </div>
        </div>
        <button
          onClick={() => setShowRoadmapList(!showRoadmapList)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold font-mono px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow"
        >
          <BookOpen className="w-3.5 h-3.5" /> 
          {showRoadmapList ? "Dấu Bản Đồ" : "Tài Khoản Lộ Trình (Chương 0-28)"}
        </button>
      </div>

      {/* Main Map Box */}
      <div className="relative bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-2xl min-h-[460px] flex items-center justify-center p-2 map-container rpg-border">
        {/* Cartography Background Grid Grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-30" />
        
        {/* Compass Rose rose */}
        <div className="absolute bottom-6 left-6 opacity-20 hidden md:block">
          <Compass className="w-20 h-20 text-indigo-500 animate-[spin_120s_linear_infinite]" />
        </div>

        {/* Dynamic Status panel on overlay */}
        <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 p-3 rounded-lg z-10 max-w-xs backdrop-blur-md">
          <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider font-bold">Chỉ Thao Vùng Đất</div>
          {hoverNode ? (
            <div className="mt-1">
              <span className="text-sm font-bold block text-slate-100">{hoverNode.emoji} {hoverNode.name}</span>
              <p className="text-xs text-indigo-300 font-medium mt-1">{hoverNode.description}</p>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{hoverNode.details}</p>
              <div className="mt-2 flex items-center justify-between text-[9px] font-mono border-t border-slate-800 pt-1.5">
                <span className="text-slate-500">Yêu cầu cấp: {hoverNode.levelRequired}</span>
                <span className={`font-bold uppercase ${
                  getNodeProgressionStatus(hoverNode) === 'completed' 
                    ? 'text-emerald-400' 
                    : isNodeUnlocked(hoverNode) 
                      ? 'text-indigo-400' 
                      : 'text-red-400'
                }`}>
                  {getNodeProgressionStatus(hoverNode) === 'completed' 
                    ? 'Đã Khai Sáng' 
                    : isNodeUnlocked(hoverNode) 
                      ? 'Khả Dụng' 
                      : 'Bị Khóa'}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400 mt-1 italic">Di chuột qua từng vùng đất ma pháp hoặc chọn trực tiếp để lĩnh ngộ môn phái.</p>
          )}
        </div>

        {/* SVG Links Vector Path Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ minHeight: '460px' }}>
          {/* Construct trails between nodes */}
          <line x1="18%" y1="35%" x2="42%" y2="18%" className="stroke-slate-800 stroke-2 stroke-dasharray-[5,5] animate-[dash_10s_linear_infinite]" style={{ strokeDasharray: '4 6' }} />
          <line x1="18%" y1="35%" x2="48%" y2="55%" className="stroke-slate-800 stroke-2" style={{ strokeDasharray: '4 6' }} />
          <line x1="42%" y1="18%" x2="78%" y2="40%" className="stroke-slate-800 stroke-2" style={{ strokeDasharray: '4 6' }} />
          <line x1="48%" y1="55%" x2="78%" y2="40%" className="stroke-slate-800 stroke-2" style={{ strokeDasharray: '4 6' }} />
          <line x1="48%" y1="55%" x2="50%" y2="85%" className="stroke-slate-800 stroke-2" style={{ strokeDasharray: '4 6' }} />
          <line x1="50%" y1="85%" x2="82%" y2="80%" className="stroke-slate-800 stroke-2" style={{ strokeDasharray: '4 6' }} />

          {/* Highlight path trail for COMPLETED connections */}
          {completedChapters.includes("ch1") && (
            <>
              <line x1="18%" y1="35%" x2="42%" y2="18%" className="stroke-emerald-500/50 stroke-[3px]" />
              <line x1="18%" y1="35%" x2="48%" y2="55%" className="stroke-blue-500/50 stroke-[3px]" />
            </>
          )}
        </svg>

        {/* Map Nodes Layer */}
        <div className="absolute inset-0 w-full h-full" style={{ minHeight: '460px' }}>
          {MAP_NODES.map((node) => {
            const status = getNodeProgressionStatus(node);
            const unlocked = status !== 'locked';
            const isActive = activeChapterId === node.id || (node.id === "ch3_9" && activeChapterId === "ch3");

            return (
              <button
                key={node.id}
                onMouseEnter={() => setHoverNode(node)}
                onMouseLeave={() => setHoverNode(null)}
                onClick={() => {
                  if (unlocked) {
                    // map has Ch3_9 pointing to Ch3
                    const targetId = node.id === "ch3_9" ? "ch3" : node.id;
                    const foundCh = chapters.find(c => c.id === targetId);
                    if (foundCh) {
                      onSelectChapter(foundCh.id);
                    } else {
                      // Trigger fallback ch1 if chapter database hasn't loaded fully
                      onSelectChapter(chapters[0]?.id || "ch1");
                    }
                  }
                }}
                style={{ 
                  left: `${node.coordinates.x}%`, 
                  top: `${node.coordinates.y}%` 
                }}
                className={`absolute shrink-0 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group z-20 ${
                  unlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'
                }`}
              >
                {/* Node Orb */}
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-300 ${
                    status === 'completed'
                      ? 'bg-emerald-600 border-2 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.6)] group-hover:scale-110'
                      : status === 'unlocked'
                        ? isActive 
                          ? 'bg-indigo-600 border-2 border-indigo-400 scale-110 animate-pulse shadow-[0_0_15px_rgba(99,102,241,0.8)]'
                          : 'bg-indigo-950 border-2 border-indigo-500 group-hover:bg-indigo-900 group-hover:scale-115 shadow-[0_0_10px_rgba(99,102,241,0.4)]'
                        : 'bg-slate-900 border-2 border-slate-800'
                  }`}
                >
                  {status === 'completed' ? (
                    <CheckCircle className="w-5 h-5 text-emerald-100" />
                  ) : status === 'locked' ? (
                    <Lock className="w-4 h-4 text-slate-500" />
                  ) : (
                    <span>{node.emoji}</span>
                  )}
                </div>

                {/* Node Name Tag */}
                <div className={`mt-2 px-2 py-0.5 rounded text-[10px] font-bold font-mono transition-transform group-hover:scale-105 select-none ${
                    status === 'completed'
                      ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-800/80'
                      : status === 'unlocked'
                        ? isActive
                          ? 'bg-indigo-900 text-indigo-200 border border-indigo-500'
                          : 'bg-slate-900/90 text-slate-200 border border-slate-800'
                        : 'bg-slate-950 text-slate-500 border border-slate-900'
                  }`}
                >
                  {node.name}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ROADMAP DRAWER / DRAWER VIEW */}
      {showRoadmapList && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-inner transition-all duration-300">
          <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2 mb-4">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500/20" />
            <h3 className="text-sm font-bold text-slate-100 font-mono uppercase">Lộ trình 28 Chương từ số 0 đến Chuyên gia (LearnCpp standard)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[350px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-800">
            {ROADMAP_INDEX.map((node) => {
              // Map displaying region to see whether user unlocked it
              const isRegionUnlocked = completedChapters.length > 0; // Simple simulation or checking level
              
              return (
                <div 
                  key={node.ch} 
                  className={`p-3 rounded-lg border text-xs flex flex-col justify-between transition-colors ${
                    completedChapters.some(c => c.toLowerCase().includes(node.region)) 
                      ? 'bg-emerald-950/20 border-emerald-500/30' 
                      : 'bg-slate-950 border-slate-800/80 hover:border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-mono text-[10px] font-bold text-indigo-400 bg-indigo-950/50 px-1.5 py-0.2 rounded">Chương {node.ch}</span>
                      <span className="text-[9px] uppercase font-mono text-slate-500">{node.region.replace('_', ' ')}</span>
                    </div>
                    <h4 className="font-bold text-slate-200 text-xs">{node.title}</h4>
                    <p className="text-[10px] text-slate-400 leading-snug mt-1">{node.desc}</p>
                  </div>

                  <div className="mt-2.5 pt-1.5 border-t border-slate-900 flex items-center justify-between text-[9px] font-mono">
                    <span className="text-slate-500">Mốc chuẩn LearnCpp</span>
                    <span className="text-indigo-400 flex items-center gap-0.5">
                      Xem môn phái <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
