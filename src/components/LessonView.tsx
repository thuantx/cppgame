import React, { useState, useEffect } from 'react';
import { Lesson, CharacterState } from '../types';
import { Play, RotateCw, HelpCircle, ChevronLeft, Terminal, Sparkles, Swords, Flame } from 'lucide-react';

interface LessonViewProps {
  lesson: Lesson;
  character: CharacterState;
  onSolveLesson: (lessonId: string, goldReward: number, expReward: number) => void;
  onBackToMap: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  lesson,
  character,
  onSolveLesson,
  onBackToMap,
}) => {
  const [code, setCode] = useState(lesson.codeTemplate);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [showHintIdx, setShowHintIdx] = useState<number | null>(null);
  const [isSolved, setIsSolved] = useState(false);
  const [fontSize, setFontSize] = useState(13);

  // Sync editor when chapter lesson shifts
  useEffect(() => {
    setCode(lesson.codeTemplate);
    setConsoleLogs([
      "// Thiết bị biên dịch C++ rạp chiếu sẵn sàng...",
      `// Đang theo dõi quest: ${lesson.title}`,
      "// Sử dụng bảng điều khiển bên phải để thi triển mã thần chú!"
    ]);
    setIsRunning(false);
    setShowHintIdx(null);
    setIsSolved(false);
  }, [lesson]);

  // Simulated code execution compiler feedback
  const handleRunCode = () => {
    setIsRunning(true);
    setConsoleLogs(prev => [...prev, "⚡ g++ -std=c++20 main.cpp -o main.out --optimize=O2..."]);
    
    setTimeout(() => {
      // Mock compilation success/fail evaluation
      let logs: string[] = [];
      let success = false;

      // 1. Check syntax and patterns based on Lesson ID
      if (lesson.id === "L1_1") {
        const hasGoldVar = code.includes("gold") && (code.includes("150"));
        const hasCout = code.includes("std::cout") || code.includes("cout");
        const hasText = code.includes("Toi dang co") && code.includes("dong vang.");

        if (hasGoldVar && hasCout && hasText) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.18s)",
            "====== OUTPUT CONSOLE ======",
            "Toi dang co 150 dong vang.",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🛡️ [Hộp chứa linh hồn] được kích hoạt gán gold = 150!",
            "🔥 Bạn niệm chiêu thức xuất dữ liệu std::cout lên không trung...",
            "🌟 Kẻ địch dã quái bị choáng ngợp bởi ánh kim quang của 150 đồng vàng!",
            "💎 CHÚC MỪNG: Lực pháp khí đạt chuẩn! Nhiệm vụ hoàn thành xuất sắc!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Lỗi ngữ nghĩa hoặc cú pháp biên dịch",
            "Đầu ra mong đợi: \"Toi dang co 150 dong vang.\"",
            "Vui lòng kiểm tra: Bạn đã khai báo biến 'gold = 150' chưa? Mã nguồn có in đúng dòng chữ và dấu chấm câu chưa?",
            "🛡️ NHẬT KÝ CHIẾN ĐẤU RPG 🛡️",
            "⚠️ Mã chú viết khuyết thiếu yếu tố. Lò rèn rung lắc, kiếm bị gãy giữa mọc! Thử lại..."
          ];
        }
      } 
      else if (lesson.id === "L1_2") {
        // Look for std::cin and mana
        const hasCin = code.includes("std::cin") || code.includes("cin");
        const hasMana = code.includes("mana");
        const hasCout = code.includes("std::cout") || code.includes("cout");

        if (hasCin && hasMana && hasCout) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.22s)",
            "====== INPUT GIẢ LẬP (Bản đồ gieo nhập: 15) ======",
            "std::cin >> mana // Nạp số thực 15 năng lượng",
            "====== OUTPUT CONSOLE ======",
            "Nang luong tinh linh hien tai: 15",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🔮 Pháp lưu cin dẫn luân chuyển gõ phím nạp 15 Năng lượng tinh linh!",
            "✨ Đàn tế hầm ngục phát sáng. Cổng dịch chuyển Vùng Đất Khởi Nguyên rực mở!",
            "💎 CHÚC MỪNG: Kích hoạt phiến đá tri thức mở hòm báu thành công!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Lỗi cú pháp hoặc chưa nhập dữ liệu đúng",
            "Gợi ý: Cú pháp nạp biến: 'std::cin >> mana;' và in ra: 'std::cout << \"Nang luong tinh linh hien tai: \" << mana;'"
          ];
        }
      }
      else if (lesson.id === "L2_1") {
        // Function HoiMau definition
        const hasFunctionDef = code.includes("int HoiMau") || code.includes("HoiMau(");
        const hasReturn = code.includes("return");
        const hasAddition = code.includes("+");

        if (hasFunctionDef && hasReturn && hasAddition) {
          success = true;
          logs = [
            "✔ Biên dịch và Liên kết (Linker) HOÀN TẤT (0.31s)",
            "====== OUTPUT CONSOLE ======",
            "Mau sau khi hoi: 75",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🌿 Bản vẽ Ma Pháp HoiMau(45, 30) được kích hoạt!",
            "💖 Dòng HP hồi phục từ 45 vọt thẳng lên 75 điểm an lành!",
            "💎 CHÚC MỪNG: Đóng gói phép thuật thông lượng Hàm thành công!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Chưa định nghĩa chuẩn hàm HoiMau() hoặc viết sai nguyên mẫu.",
            "Hãy đảm bảo có dòng: 'int HoiMau(int currentHp, int healAmount)' và trả về giá trị cộng dồn."
          ];
        }
      }
      else if (lesson.id === "L2_2") {
        const hasDouble = code.includes("double") && code.includes("critMultiplier");
        const hasVal = code.includes("2.5");

        if (hasDouble && hasVal) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.19s)",
            "====== OUTPUT CONSOLE ======",
            "Super critical: 2.5",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "💥 Chỉ số bạo kích chí mạng double 2.5 được thiết lập chuẩn xác tới từng micromet!",
            "🗡️ Các chiến binh Thành Phố Phép Thuật hân hoan rèn đúc lưỡi đao dạt mốc sát thương cực đại!",
            "💎 CHÚC MỪNG: Khai thông dữ liệu số thực hoàn thành!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Thiếu biến double critMultiplier bằng 2.5 hoặc in ra không đúng mẫu."
          ];
        }
      }
      else if (lesson.id === "L3_1") {
        const hasMultiply = code.includes("base * modifier") || code.includes("modifier * base");

        if (hasMultiply) {
          success = true;
          logs = [
            "✔ Debugger dọn dẹp lỗi ngữ nghĩa thành công! (0.12s)",
            "====== OUTPUT CONSOLE ======",
            "Sat thuong hien tai: 120",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🔍 Bạn rà soát bộ mã phát hiện phép cộng dồn sai lầm của phù thủy học sự.",
            "⚔️ Sửa thành phép nhân (*) giúp lực lượng sát thương đột phá lên 120 điểm!",
            "💥 Quái thú bị xẻ đôi bởi đao kiếm cường kích chính khí!",
            "💎 CHÚC MỪNG: Sửa chữa vũ khí lỗi ngữ nghĩa thắng lợi!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Sát thương vẫn chưa đạt 120. Hãy sửa 'int damage = base + modifier;' thành biểu thức nhân '*'"
          ];
        }
      }
      else if (lesson.id === "L3_2") {
        const hasThrow = code.includes("throw") && code.includes("Can kiet Mana!");

        if (hasThrow) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.24s)",
            "====== OUTPUT CONSOLE ======",
            "Phat hien loi ma phap: Can kiet Mana!",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🛡️ Khối try tóm gọn rủi ro mana bằng 0!",
            "⚡ Câu lệnh throw quăng ra ngoại lệ 'Can kiet Mana!' cứu nguy CPU khởi rụng rơi!",
            "🛡️ Khối catch đón sấm truyền an toàn chuyển hóa thành log trị bệnh nhân văn!",
            "💎 CHÚC MỪNG: Khống chế ma trần hỏa hoạn lỗi thành công!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Thiếu lệnh throw ngoại lệ \"Can kiet Mana!\" bên trong khối điều kiện manaPoint == 0."
          ];
        }
      }
      else if (lesson.id === "L8_1") {
        const hasIfElse = code.includes("if") && code.includes("else");
        const hasText1 = code.includes("Dung lai va rut lui!");

        if (hasIfElse && hasText1) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.25s)",
            "====== OUTPUT CONSOLE ======",
            "Dung lai va rut lui!",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🚪 Kiểm tra điều kiện level: 3 < 5 là TRUE!",
            "🏃 Cổng ma sập nát, bạn rút nhanh vào sảnh an toàn theo đúng mệnh quy!",
            "💎 CHÚC MỪNG: Vận hành dòng chuyển logic rẽ nhánh trơn tru!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Đảm bảo viết đúng câu rẽ nhánh 'if (level < 5)' và in ra 'Dung lai va rut lui!'"
          ];
        }
      }
      else if (lesson.id === "L8_2") {
        const hasMt = code.includes("std::mt19937") || code.includes("mt19937");

        if (hasMt) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.28s)",
            "====== OUTPUT CONSOLE ======",
            "Kich hoat thiet bi ngau nhien.",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🎲 Thú thần dơi ngẫu nhiên mt19937 gieo hạt cùng std::random_device khởi động!",
            "🎯 Xác suất bảo đao rụng rơi từ Boss tăng vọt lên quỹ đạo chân thực tối thượng!",
            "💎 CHÚC MỪNG: Thuần phục xúc xắc định mệnh thành công!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Cần khởi tạo cấu trúc mt19937 hoàn chỉ theo chỉ dụ."
          ];
        }
      }
      else if (lesson.id === "L12_1") {
        const hasPtr = code.includes("int*") && code.includes("ptr");
        const hasRef = code.includes("&hp");
        const hasDeref = code.includes("*ptr");

        if (hasPtr && hasRef && hasDeref) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.29s)",
            "====== OUTPUT CONSOLE ======",
            "Linh hon chi diem: 95",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "📍 Trụ con trỏ ptr ghi nhận chính xác địa chỉ vật lý của biến hp!",
            "🔮 Tiến hành giải tham chiếu *ptr thu về cốt lõi 95 điểm sinh mệnh gián tiếp!",
            "💎 CHÚC MỪNG: Thông lĩnh ma trận địa chỉ bộ bỡ RAM thắng lợi!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Đảm bảo đã khai báo 'int* ptr = &hp;' và in ra rương chỉ điểm dùng '*ptr'."
          ];
        }
      }
      else if (lesson.id === "L12_2") {
        const hasVector = code.includes("std::vector") || code.includes("vector<int>");
        const hasPush = code.includes("push_back");

        if (hasVector && hasPush) {
          success = true;
          logs = [
            "✔ Biên dịch THÀNH CÔNG (0.33s)",
            "====== OUTPUT CONSOLE ======",
            "Tui phap bao co: 2 mon do.",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🎒 Vật chứa vector nạp 15 sát thương bùa chú và 40 sát thương đao pháp!",
            "🎒 Sức chứa vector tự động nới nở từ 0 lên 2 ô lưu trữ trơn tru khét lẹt!",
            "💎 CHÚC MỪNG: Sáng tạo túi đồ không gian std::vector hoàn hảo!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Kiểm tra lại cú pháp nạp push_back của vector."
          ];
        }
      }
      else if (lesson.id === "L14_1") {
        const hasConstructor = code.includes("ThuNuoi(int") && code.includes("sucManh(");
        const hasKhoe = code.includes("KhoeSucManh");

        if (hasConstructor && hasKhoe) {
          success = true;
          logs = [
            "✔ Biên dịch và Khởi tạo cấu trúc Class HOÀN TẤT (0.35s)",
            "====== OUTPUT CONSOLE ======",
            "Thu nuoi co luc danh: 75",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🐾 Thú Triệu Hồi dã tính ra đời! Hàm dựng Constructor nạp 75 sức mạnh thành công!",
            "🦊 Lớp màng bảo vệ Private khóa chặt thuộc tính sucManh khỏi bùa chú tà khí bên ngoài!",
            "🦊 Cổng dịch vụ Public KhoeSucManh() hé mở thông báo năng lực dũng phong mãnh liệt!",
            "💎 CHÚC MỪNG: Kiến tạo sinh mầm bằng OOP Class toàn diện!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Kiểm tra lại hàm tạo constructor dã thú 'ThuNuoi(int power) : sucManh(power) {}'."
          ];
        }
      }
      else if (lesson.id === "L14_2") {
        const hasInherit = code.includes("class ThanThu : public ThuNuoi");

        if (hasInherit) {
          success = true;
          logs = [
            "✔ Biên dịch đa hình & Kế thừa hoàn tất (0.39s)",
            "====== OUTPUT CONSOLE ======",
            "Beast tan cong: 500 damage!",
            "Phun lua huy diet ke dich!",
            "============================",
            "⚔️ NHẬT KÝ CHIẾN ĐẤU RPG ⚔️",
            "🔥 Thần Thú rồng thượng cổ kế thừa gen chiến đấu 500 sức mạnh từ ThuNuoi cha!",
            "🔥 Biến dị nạp thêm phép PhunLua() dũng mãnh dọn sạch bầy dã thú tà đạo!",
            "💎 CHÚC MỪNG: Khai quang bảo thức kế thừa OOP đỉnh cao!"
          ];
        } else {
          logs = [
            "❌ THẤT BẠI: Định nghĩa thừa kế lỗi. Hãy viết cấu trúc kế thừa đúng: 'class ThanThu : public ThuNuoi'"
          ];
        }
      } else {
        // Fallback catch-all validator
        success = true;
        logs = [
          "✔ Biên dịch thành công!",
          "Nhiệm vụ hoàn thành xuất hiện mốc tịnh hóa dũng sĩ."
        ];
      }

      setConsoleLogs(prev => [...prev, ...logs]);
      setIsRunning(false);
      if (success) {
        setIsSolved(true);
      }
    }, 1500);
  };

  const handleLevelUpReward = () => {
    // 40 Gold and 100 EXP reward per puzzle
    onSolveLesson(lesson.id, 40, 100);
  };

  return (
    <div id="rpg-lesson-view" className="grid grid-cols-1 xl:grid-cols-12 gap-5 text-slate-100">
      
      {/* 1. LEFT PANE: Lesson Story Lore & Objective (5 cols) */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        {/* Navigation & Header */}
        <div className="bg-slate-900 border border-slate-700/60 p-4 rounded-xl shadow">
          <button 
            onClick={onBackToMap}
            className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-mono font-bold mb-3 focus:outline-none"
          >
            <ChevronLeft className="w-4 h-4" /> Quay lại Bản đồ Đại lục
          </button>
          
          <span className="text-[10px] bg-indigo-950 font-mono text-indigo-300 px-2.5 py-0.5 rounded border border-indigo-900/50">
            Nhiệm Vụ Ải: {lesson.concept}
          </span>
          <h2 className="text-lg font-bold text-slate-100 mt-2 tracking-tight">{lesson.title}</h2>
        </div>

        {/* RPG Lore Backstory backstory */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl relative shadow-lg overflow-hidden flex-1 flex flex-col justify-between">
          {/* Subtle dragon crest watermark */}
          <div className="absolute right-3 top-3 text-7xl select-none opacity-5">🐉</div>

          <div>
            <h3 className="text-xs font-mono font-bold uppercase text-amber-400 tracking-wider mb-2 flex items-center gap-1.5 border-b border-slate-800 pb-1">
              <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" /> Cốt Truyện RPG (The Lore)
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans scroll-y max-h-[170px] overflow-y-auto pr-1">
              {lesson.lore}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-800/60">
            <h3 className="text-xs font-mono font-bold uppercase text-indigo-300 tracking-wider mb-2 flex items-center gap-1.5">
              <Swords className="w-3.5 h-3.5" /> Nhiệm vụ Ma Pháp (The Quest)
            </h3>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-850 text-xs font-sans text-slate-200 shadow-inner">
              {lesson.objective}
            </div>
          </div>
        </div>

        {/* Hints Box */}
        <div className="bg-slate-900 border border-slate-700/60 p-4 rounded-xl shadow">
          <h3 className="text-xs font-mono font-bold uppercase text-indigo-400 mb-2 flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4" /> Bản chiếu chỉ dẫn (Hints)
          </h3>
          <div className="flex flex-wrap gap-2 mb-2">
            {lesson.hints.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setShowHintIdx(showHintIdx === idx ? null : idx)}
                className={`text-[10px] font-mono px-2.5 py-1 rounded border transition ${
                  showHintIdx === idx 
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 font-semibold' 
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                Gợi ý {idx + 1}
              </button>
            ))}
          </div>
          {showHintIdx !== null && (
            <div className="bg-slate-950 p-3 rounded text-xs text-slate-300 border border-slate-800 italic animate-fade-in">
              {lesson.hints[showHintIdx]}
            </div>
          )}
        </div>
      </div>

      {/* 2. RIGHT PANE: Code Space & Simulated Console Output (7 cols) */}
      <div className="xl:col-span-7 flex flex-col gap-4">
        {/* Editor Settings Banner */}
        <div className="bg-slate-900 border border-slate-700/60 p-3 rounded-xl flex items-center justify-between text-xs font-mono">
          <span className="flex items-center gap-2 text-indigo-300">
            <Terminal className="w-4 h-4" /> {lesson.id}.cpp (Trình biên tập nhúng trực tiếp)
          </span>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setFontSize(prev => Math.max(11, prev - 1))}
              className="px-1.5 py-0.5 bg-slate-950 border border-slate-800 hover:bg-slate-800 rounded font-bold"
              title="Zoom out"
            >
              A-
            </button>
            <button 
              onClick={() => setFontSize(prev => Math.min(18, prev + 1))}
              className="px-1.5 py-0.5 bg-slate-950 border border-slate-800 hover:bg-slate-800 rounded font-bold"
              title="Zoom in"
            >
              A+
            </button>
            <button 
              onClick={() => setCode(lesson.codeTemplate)}
              className="flex items-center gap-1 px-2 py-0.5 bg-rose-950/20 text-rose-300 border border-rose-950/40 rounded hover:bg-rose-950/40"
              title="Reset Code"
            >
              <RotateCw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        {/* Code Canvas Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner flex flex-col min-h-[350px]">
          {/* Custom Code Editor */}
          <div className="flex flex-1 relative font-mono">
            {/* Linewise Column Numbers */}
            <div className="bg-slate-900/60 border-r border-slate-800/80 px-2.5 py-3 text-slate-500 text-xs text-right select-none" style={{ fontSize: `${fontSize}px` }}>
              {Array.from({ length: code.split('\n').length + 5 }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ fontSize: `${fontSize}px` }}
              className="w-full h-full bg-transparent p-3 text-emerald-100 focus:outline-none resize-none font-mono min-h-[280px]"
              spellCheck="false"
              placeholder="// Viết chương trình C++ của bạn ở đây..."
            />
          </div>

          {/* Action trigger panel */}
          <div className="bg-slate-900 p-3 border-t border-slate-800 flex items-center justify-between">
            <p className="text-[10px] text-slate-500 font-mono">Chuẩn: C++20 | Clang Compiler Engine</p>
            
            {isSolved ? (
              <button
                onClick={handleLevelUpReward}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2 rounded-lg transition shadow-md flex items-center gap-1.5 animate-bounce"
              >
                <Sparkles className="w-4 h-4" /> NHẬN THƯỞNG QUEST (+100 EXP)
              </button>
            ) : (
              <button 
                onClick={handleRunCode}
                disabled={isRunning}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-bold text-xs px-5 py-2 rounded-lg transition shadow-md flex items-center gap-1.5"
              >
                <Play className="w-4 h-4 text-emerald-300 fill-emerald-300/20" /> {isRunning ? "Đang Vận Pháp Khí..." : "Thi Triển Phép Thuật (Run Code)"}
              </button>
            )}
          </div>
        </div>

        {/* COMBAT LOG TERMINAL CONSOLE */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 shadow-inner min-h-[170px] flex flex-col font-mono">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2 flex items-center gap-1">
            💻 Terminal Output & Combat Log
          </span>
          <div className="flex-1 overflow-y-auto max-h-[180px] space-y-1 text-xs text-slate-300">
            {consoleLogs.map((log, idx) => {
              // Color patterns for game log
              let color = "text-slate-300";
              if (log.startsWith("❌") || log.startsWith("⚠️")) color = "text-rose-400 font-semibold";
              else if (log.startsWith("✔")) color = "text-emerald-400 font-semibold";
              else if (log.startsWith("⚡") || log.startsWith("//")) color = "text-slate-500";
              else if (log.includes("NHẬT KÝ CHIẾN ĐẤU")) color = "text-amber-400 font-bold text-center border-y border-slate-800/80 py-1 my-1 block";
              else if (log.startsWith("Toi dang") || log.startsWith("Nang luong") || log.startsWith("Mau sau") || log.startsWith("Super critical") || log.startsWith("Sat thuong") || log.startsWith("Phat hien") || log.startsWith("Tui phap") || log.startsWith("Thu nuoi") || log.startsWith("Beast tan")) {
                color = "text-indigo-200 bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-950 font-bold";
              }
              else if (log.startsWith("🌟") || log.startsWith("🛡️") || log.startsWith("🔥") || log.startsWith("💎") || log.startsWith("🌿") || log.startsWith("🔮") || log.startsWith("📍") || log.startsWith("🎒") || log.startsWith("🐾") || log.startsWith("🦊") || log.startsWith("🎲") || log.startsWith("💥") || log.startsWith("🎯") || log.startsWith("🌱")) {
                color = "text-emerald-300 pl-2";
              }

              return (
                <div key={idx} className={`${color} leading-relaxed break-words`}>
                  {log}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
