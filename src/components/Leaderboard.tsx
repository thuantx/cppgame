import React from 'react';
import { LeaderboardEntry } from '../types';
import { Trophy, Clock, Medal, Zap, Award } from 'lucide-react';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  const sortedEntries = [...entries].sort((a, b) => b.totalExp - a.totalExp);

  return (
    <div id="rpg-leaderboard" className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 text-slate-100 shadow-2xl">
      {/* Title Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500 fill-amber-500/10" />
          <h2 className="font-bold text-lg text-slate-100">Bảng Vàng Thế Giới (C++ Grandmasters)</h2>
        </div>
        <span className="text-[10px] bg-slate-950 font-mono text-slate-400 px-2 py-1 rounded border border-slate-800 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-indigo-400" /> Cập nhật: Luôn kết nối
        </span>
      </div>

      <p className="text-xs text-slate-400 mt-2 mb-4 leading-relaxed">
        Bảng vàng vinh danh những dũng sĩ dũng mãnh nhất của đại lục. Điểm số dựa trên tổng điểm kinh nghiệm tích lũy qua các ải, tốc độ tối ưu mã (Chương 28 Stream) và số huy hiệu thu thập.
      </p>

      {/* Grid Header */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-[10px] text-slate-400 uppercase font-mono tracking-wider">
              <th className="py-2.5 px-3 text-center w-12">Hạng</th>
              <th className="py-2.5 px-3">Chiến Sĩ</th>
              <th className="py-2.5 px-3 text-center">Cấp</th>
              <th className="py-2.5 px-3 text-right">Tổng EXP</th>
              <th className="py-2.5 px-4 text-center">Tốc Độ Phép</th>
              <th className="py-2.5 px-3 text-center">Boss Diệt</th>
              <th className="py-2.5 px-3 text-center">Huy Hiệu</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {sortedEntries.map((entry, index) => {
              const rank = index + 1;
              const isTop3 = rank <= 3;
              const bgClass = entry.isCurrentUser 
                ? 'bg-indigo-950/40 hover:bg-indigo-950/60 transition-all font-semibold border-l-2 border-l-indigo-500 shadow-[inset_1px_0_0_rgba(99,102,241,0.2)]' 
                : 'hover:bg-slate-800/20';

              return (
                <tr key={entry.name} className={`${bgClass} text-xs transition`}>
                  {/* Rank Column */}
                  <td className="py-3 px-3 text-center font-mono">
                    {rank === 1 ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-amber-500/20 text-amber-500 border border-amber-500/30 rounded-full font-bold">🥇</span>
                    ) : rank === 2 ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-slate-400/20 text-slate-300 border border-slate-400/30 rounded-full font-bold">🥈</span>
                    ) : rank === 3 ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-amber-800/20 text-amber-700 border border-amber-800/30 rounded-full font-bold">🥉</span>
                    ) : (
                      <span className="text-slate-500">{rank}</span>
                    )}
                  </td>

                  {/* Player Name and Title */}
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <span className={entry.isCurrentUser ? "text-indigo-300 font-bold" : "text-slate-200"}>
                        {entry.name}
                      </span>
                      {entry.guildTag && (
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-950 px-1 py-0.2 rounded hover:brightness-110">
                          [{entry.guildTag}]
                        </span>
                      )}
                      {entry.isCurrentUser && (
                        <span className="bg-indigo-500 text-white text-[9px] font-bold px-1.5 py-0.2 rounded uppercase tracking-wide">Bạn</span>
                      )}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5 font-mono">{entry.title}</div>
                  </td>

                  {/* Level */}
                  <td className="py-3 px-3 text-center font-mono text-slate-300">
                    {entry.level}
                  </td>

                  {/* Total EXP */}
                  <td className="py-3 px-3 text-right font-mono font-semibold text-slate-200">
                    {entry.totalExp.toLocaleString()}
                  </td>

                  {/* Avg Compile Time */}
                  <td className="py-3 px-4 text-center font-mono">
                    <span className="inline-flex items-center gap-1 text-sky-400 font-bold bg-sky-950/30 border border-sky-950 px-1.5 py-0.5 rounded">
                      <Zap className="w-3 h-3" /> {entry.avgCompileTime}
                    </span>
                  </td>

                  {/* Solved Bosses */}
                  <td className="py-3 px-3 text-center font-mono text-pink-400 font-semibold">
                    👿 {entry.solvedBosses} / 6
                  </td>

                  {/* Badges Column */}
                  <td className="py-3 px-3 text-center font-mono text-amber-400">
                    <div className="flex items-center justify-center gap-0.5 font-bold">
                      <Award className="w-3.5 h-3.5 shrink-0 text-amber-400" /> {entry.badgeCount}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Program speed hint */}
      <div className="mt-4 p-3 bg-indigo-950/20 border border-indigo-900/40 rounded-lg text-slate-300 flex items-start gap-2.5">
        <Medal className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          <strong>Bí quyết tăng Tốc Độ Phép:</strong> Loại bỏ các bản sao không mong muốn bằng cách truyền tham chiếu hằng (`const std::string&`) thay vì tham trị thông thường (Chương 11 - References) giúp giảm thời gian copy tới 80%!
        </p>
      </div>
    </div>
  );
};
