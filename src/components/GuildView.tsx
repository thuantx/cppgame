import React, { useState } from 'react';
import { Guild, SharedSnippet, CharacterState } from '../types';
import { Users, Send, Heart, Code2, PlusCircle, HelpCircle, Flame, CheckCircle, AlertOctagon } from 'lucide-react';

interface GuildViewProps {
  character: CharacterState;
  guilds: Guild[];
  onJoinGuild: (guildId: string) => void;
  onShareCode: (code: string, comment: string, chapterTitle: string) => void;
  onLikeSnippet: (snippetId: string) => void;
}

export const GuildView: React.FC<GuildViewProps> = ({
  character,
  guilds,
  onJoinGuild,
  onShareCode,
  onLikeSnippet,
}) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'members' | 'puzzles'>('feed');
  const [newComment, setNewComment] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newChapterRef, setNewChapterRef] = useState('Chương 1: Cơ bản về C++');
  const [selectedGuildId, setSelectedGuildId] = useState<string | null>(character.guildId);

  // Group Cooperate Puzzles (Simulation of Joint Guild Tasks)
  const [puzzleAnswer, setPuzzleAnswer] = useState('');
  const [puzzleFeedback, setPuzzleFeedback] = useState<{ success?: boolean; msg?: string } | null>(null);

  const currentGuild = guilds.find(g => g.id === character.guildId);

  const handleShareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim()) return;
    onShareCode(newCode, newComment, newChapterRef);
    setNewCode('');
    setNewComment('');
  };

  const handleSolvePuzzle = (e: React.FormEvent) => {
    e.preventDefault();
    const ans = puzzleAnswer.trim().toLowerCase();
    if (ans.includes('delete[]') || ans.includes('delete []')) {
      setPuzzleFeedback({
        success: true,
        msg: "Chính xác! Hội viên cùng hợp lực thành công dọn sạch mảng động! Phép toán giải phóng mảng động cấp phát từ 'new int[size]' buộc phải dùng 'delete[] ptr;' thay vì 'delete ptr;' thông thường để tránh rò rỉ dung lượng RAM của Guild!"
      });
    } else {
      setPuzzleFeedback({
        success: false,
        msg: "Sát thương chưa đủ! Mã lệnh giải phóng con trỏ rương động vẫn làm rò rỉ (Memory Leak) ô nhớ của bang hội. Gợi ý: Hãy xem lại pháp toán giải phóng mảng []!"
      });
    }
  };

  return (
    <div id="rpg-guild-view" className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 text-slate-100 shadow-2xl">
      {/* Title & Banner */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-emerald-400" />
          <div>
            <h2 className="font-bold text-lg text-slate-100">Hội Lập Trình (Guilds & Guild Code Exchange)</h2>
            <p className="text-xs text-slate-400">Kết nối, học tập và chia sẻ mã nguồn cùng đồng đội giải cứu bộ nhớ Đại lục</p>
          </div>
        </div>
        {currentGuild && (
          <span className="bg-emerald-500/20 text-emerald-300 font-mono text-xs px-3 py-1 rounded-full border border-emerald-500/30">
            {currentGuild.name} [{currentGuild.tag}] · Cấp {currentGuild.level}
          </span>
        )}
      </div>

      {/* If Not In Guild */}
      {!character.guildId ? (
        <div className="py-8 text-center max-w-md mx-auto">
          <div className="w-14 h-14 bg-emerald-950 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl shadow-inner mb-4">
            🏯
          </div>
          <h3 className="font-bold text-base text-slate-200">Bạn chưa gia nhập Bang Hội lập trình</h3>
          <p className="text-xs text-slate-400 mt-2 mb-6">
            Gia nhập bang phái giúp bạn mở khóa bảng thảo luận dòng mã bí truyền, trao đổi code sửa lỗi tầm vực (Chapter 3) và cùng các pháp sư bang phái xới tung hầm ngục rò rỉ bộ nhớ động (Chapter 19)!
          </p>
          <div className="space-y-3">
            {guilds.map((g) => (
              <div key={g.id} className="p-4 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between hover:border-slate-700 transition">
                <div className="text-left">
                  <p className="text-sm font-bold text-slate-200">{g.name} <span className="text-emerald-400 font-mono">[{g.tag}]</span></p>
                  <p className="text-[11px] text-slate-400 mt-1">{g.description}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-1">Đồng đội: {g.members.length} Đạo hữu · Cấp Hội: {g.level}</p>
                </div>
                <button 
                  onClick={() => onJoinGuild(g.id)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-1.5 rounded transition shadow-md"
                >
                  Gia Nhập
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* If In Guild - Show Interactive Tabs */
        <div className="mt-4">
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 mb-5">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex-1 text-center py-2 text-xs font-semibold rounded-md transition ${activeTab === 'feed' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              📖 Thư Viện Snippet
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`flex-1 text-center py-2 text-xs font-semibold rounded-md transition ${activeTab === 'members' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              👥 Thành Viên Guild ({currentGuild?.members.length})
            </button>
            <button
              onClick={() => setActiveTab('puzzles')}
              className={`flex-1 text-center py-2 text-xs font-semibold rounded-md transition relative ${activeTab === 'puzzles' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
            >
              ⚔️ Thử thách Đồng Đội
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full" />
            </button>
          </div>

          {/* TAB 1: CODE SHARING FEED */}
          {activeTab === 'feed' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Write Snippet Column */}
              <div className="lg:col-span-1 bg-slate-950 p-4 rounded-lg border border-slate-800/80 self-start">
                <h3 className="font-bold text-xs font-mono uppercase text-indigo-300 mb-3 flex items-center gap-1.5">
                  <PlusCircle className="w-4 h-4 text-indigo-400" /> Khắc Bản Đồ Snippet
                </h3>
                <form onSubmit={handleShareSubmit} className="space-y-3">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Mốc Truy Thầm (Chương)</label>
                    <select 
                      value={newChapterRef} 
                      onChange={(e) => setNewChapterRef(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
                    >
                      <option>Chương 1: Cơ bản về C++</option>
                      <option>Chương 2: Hàm Ma Pháp (Functions)</option>
                      <option>Chương 3: Trạm Xá Gỡ Lỗi (Debugger)</option>
                      <option>Chương 8: Ngã Rẽ Hầm Ngục (Control Flow)</option>
                      <option>Chương 12: Ma Thần Chỉ Điểm (Pointers)</option>
                      <option>Chương 14: Sinh Vật Triệu Hồi (OOP Class)</option>
                      <option>Chương 19: Bộ Nhớ Thông Minh (Smart Pointers)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Lời bàn đạo lý (Bình luận)</label>
                    <input 
                      type="text" 
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="e.g. Cách tránh dột rò rỉ RAM..."
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase font-mono mb-1">Phong ấn C++ Code</label>
                    <textarea 
                      value={newCode}
                      onChange={(e) => setNewCode(e.target.value)}
                      placeholder={`#include <iostream>\n\nint main() {\n    std::cout << "Kinh nghiệm bang hội!" << std::endl;\n}`}
                      rows={6}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 rounded transition flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" /> Khắc Khởi & Chia sẻ
                  </button>
                </form>
              </div>

              {/* Snippet Explorer */}
              <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {currentGuild?.sharedSnippets && currentGuild.sharedSnippets.length === 0 ? (
                  <div className="text-center py-10 bg-slate-950/30 border border-slate-805 rounded-lg border-dashed">
                    <Code2 className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                    <p className="text-xs text-slate-500">Chưa có ai khắc chữ vào vách núi tri thức. Hãy là người đầu tiên!</p>
                  </div>
                ) : (
                  currentGuild?.sharedSnippets.map((snippet) => {
                    const hasLiked = snippet.likedBy.includes(character.name);

                    return (
                      <div key={snippet.id} className="bg-slate-950 p-4 rounded-lg border border-slate-800/80 shadow-md">
                        {/* Header snippet */}
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-950 text-indigo-300 rounded-full flex items-center justify-center font-bold text-xs border border-indigo-800">
                              {snippet.sender.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-slate-200">{snippet.sender}</span>
                                <span className="bg-slate-900 text-slate-400 font-mono text-[9px] px-1 py-0.2 rounded border border-slate-800">Cấp {snippet.senderLevel}</span>
                              </div>
                              <p className="text-[10px] text-slate-500 font-mono leading-none">{snippet.senderTitle}</p>
                            </div>
                          </div>
                          <span className="text-[10px] text-slate-500 font-mono bg-indigo-950/20 text-indigo-300 border border-indigo-950/30 px-2 py-0.5 rounded">
                            {snippet.chapterTitle}
                          </span>
                        </div>

                        {/* Comment text */}
                        <p className="text-xs text-slate-300 bg-slate-900 border-l-2 border-slate-700/60 pl-2.5 py-1.5 my-2 italic">
                          "{snippet.comment}"
                        </p>

                        {/* Code box */}
                        <pre className="bg-slate-900/90 text-[11px] text-emerald-300/90 font-mono p-3 rounded border border-slate-800 overflow-x-auto max-h-[160px] leading-relaxed">
                          <code>{snippet.code}</code>
                        </pre>

                        {/* Footer likes */}
                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-900 text-[10px] text-slate-500">
                          <span>{snippet.timestamp}</span>
                          <button 
                            onClick={() => onLikeSnippet(snippet.id)}
                            className={`flex items-center gap-1 text-xs transition px-2 py-1 rounded hover:bg-slate-900 ${hasLiked ? 'text-rose-500' : 'text-slate-400 hover:text-rose-400'}`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${hasLiked ? 'fill-rose-500 text-rose-500' : ''}`} /> {snippet.likes} Thích
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MEMBERS LIST */}
          {activeTab === 'members' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentGuild?.members.map((member, idx) => (
                <div key={idx} className={`p-3.5 rounded-lg border flex items-center justify-between ${member.isCurrentUser ? 'bg-indigo-950/30 border-indigo-500/40' : 'bg-slate-950 border-slate-800/80'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-slate-900 text-lg rounded-full flex items-center justify-center border border-slate-800">
                      🧙‍♂️
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-bold text-slate-200">{member.name}</span>
                        {member.isCurrentUser && <span className="bg-indigo-600 text-white text-[9px] px-1 rounded font-mono font-bold">BẠN</span>}
                      </div>
                      <p className="text-xs text-slate-400 font-mono">{member.title} · Cấp {member.level}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    member.role === 'Chủ Hội' 
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                      : member.role === 'Phó Hội'
                        ? 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}>
                    {member.role}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: JOINT PUZZLE COOP */}
          {activeTab === 'puzzles' && (
            <div className="bg-slate-950 p-5 rounded-lg border border-slate-800 max-w-2xl mx-auto">
              <div className="flex items-start gap-3">
                <AlertOctagon className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-sm text-slate-200 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-rose-500 animate-pulse" /> Sửa Trị Rò Rỉ Vực Động Hội Quán (Chương 19)
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    <strong>Tình huống khẩn cấp:</strong> Thợ thủ kho Guild tạo một chuỗi hầm chứa vàng bằng mảng nạp động `new int[size]` nhưng khi dọn kho chỉ gọi `delete rương;` gây rò rỉ 5000 byte RAM bang hội khiến ranh giới bảo bảo chập chờn!
                  </p>
                </div>
              </div>

              {/* Code error snippet */}
              <div className="mt-4 bg-slate-900 p-3 rounded border border-slate-850 font-mono text-xs">
                <p className="text-slate-500">// Băng hội kho vật phẩm rò rỉ</p>
                <p className="text-slate-300">int size = 500;</p>
                <p className="text-indigo-400">int* ruong_vang = new int[size];</p>
                <p className="text-slate-500">// ... sử dụng ruong_vang chứa vật phẩm ...</p>
                <p className="text-red-400 font-bold">delete ruong_vang; <span className="text-red-500 text-[10px] font-normal">// 💥 LỖI PHỤC HỒI THIẾU THỪA SỐ</span></p>
              </div>

              {/* Solve Area */}
              <form onSubmit={handleSolvePuzzle} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-mono text-indigo-300 mb-1">
                    Hãy điền lệnh dọn dẹp vùng nhớ mảng động chuẩn mực thay thế cho dòng bị lỗi ở trên:
                  </label>
                  <input 
                    type="text"
                    value={puzzleAnswer}
                    onChange={(e) => setPuzzleAnswer(e.target.value)}
                    placeholder="e.g. delete[] ruong_vang;"
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button 
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2 rounded transition"
                >
                  Giải Nguyện Rò Rỉ
                </button>
              </form>

              {/* Solve feedback */}
              {puzzleFeedback && (
                <div className={`mt-4 p-3 rounded-lg border text-xs leading-relaxed ${puzzleFeedback.success ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' : 'bg-red-950/20 border-red-500/30 text-red-300'}`}>
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    {puzzleFeedback.success ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <HelpCircle className="w-4 h-4 text-red-400" />}
                    {puzzleFeedback.success ? "Khắc chế thành công!" : "Chưa hoàn bích!"}
                  </div>
                  {puzzleFeedback.msg}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
