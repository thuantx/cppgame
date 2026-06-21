import React from 'react';
import { CharacterState, EquipmentItem } from '../types';
import { Shield, Swords, Sparkles, Award, Wallet, CircleDot } from 'lucide-react';

interface CharacterSheetProps {
  character: CharacterState;
  onEquipItem: (item: EquipmentItem) => void;
}

export const RPG_EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: "eq_ptr_sword",
    name: "Kiếm Con Trỏ C++ (Pointer Blade)",
    description: "Nhắm trúng trực tiếp địa chỉ sinh mệnh của quái thú. Tăng 25% sát thương.",
    slot: "weapon",
    attrBonus: "+45 Sức Mạnh Biến Số, +20% Sát thương Boss",
    icon: "⚔️",
    levelRequired: 2
  },
  {
    id: "eq_encap_mail",
    name: "Màng Giáp Đóng Gói (Encapsulation Shell)",
    description: "Khóa chặt thuộc tính nhạy cảm, ngăn cản hoàn toàn mọi đòn trừ điểm HP.",
    slot: "armor",
    attrBonus: "+150 Kháng Thần Chú, +10% Hp Tối Đa",
    icon: "🛡️",
    levelRequired: 1
  },
  {
    id: "eq_vector_ring",
    name: "Nhẫn Không Gian std::vector",
    description: "Túi đồ vô hạn dung tích tự nới nở, tăng khả năng nhặt gấp đôi vàng.",
    slot: "accessory",
    attrBonus: "+30 Trí Tuệ Định Tuyến, +50% Vàng Rơi",
    icon: "💍",
    levelRequired: 3
  },
  {
    id: "eq_poly_shield",
    name: "Khiên Thừa Kế Đa Hình (Polymorphic Aegis)",
    description: "Chuyển hóa đòn đánh của Boss thành sức mạnh phục hồi.",
    slot: "shield",
    attrBonus: "+80 Giáp Đa Kế Thừa, +15 Mana Hồi Phục/vượt ải",
    icon: "🛡️",
    levelRequired: 4
  }
];

export const CharacterSheet: React.FC<CharacterSheetProps> = ({ character, onEquipItem }) => {
  const hpPercentage = Math.round((character.hp / character.maxHp) * 100);
  const manaPercentage = Math.round((character.mana / character.maxMana) * 100);
  const expPercentage = Math.round((character.exp / character.expToNextLevel) * 100);

  return (
    <div id="rpg-character-sheet" className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 text-slate-100 shadow-2xl">
      {/* Header: Name, Title, and Profile */}
      <div className="flex items-center gap-4 pb-4 border-b border-slate-800">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-amber-500 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg border-2 border-slate-600">
          🐉
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-slate-100">{character.name}</span>
            <span className="bg-amber-500/20 text-amber-300 text-xs px-2 py-0.5 rounded border border-amber-500/30 flex items-center gap-1 font-mono">
              <Award className="w-3.5 h-3.5" /> {character.title}
            </span>
          </div>
          <p className="text-xs text-slate-400 font-mono mt-0.5">Học viện C++ RPG Specialist · Cấp {character.level}</p>
        </div>
      </div>

      {/* Hero Stats */}
      <div className="mt-5 space-y-4">
        {/* HP Bar */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
            <span className="flex items-center gap-1 text-red-400 font-bold">❤️ Sức Lực (HP)</span>
            <span>{character.hp}/{character.maxHp} ({hpPercentage}%)</span>
          </div>
          <div className="w-full bg-slate-950 h-3.5 rounded-full overflow-hidden border border-slate-800 flex items-center p-[2px]">
            <div 
              style={{ width: `${hpPercentage}%` }} 
              className="bg-gradient-to-r from-red-600 to-rose-400 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
            />
          </div>
        </div>

        {/* Mana Bar */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
            <span className="flex items-center gap-1 text-sky-400 font-bold">🔮 Pháp Lực (MANA)</span>
            <span>{character.mana}/{character.maxMana} ({manaPercentage}%)</span>
          </div>
          <div className="w-full bg-slate-950 h-3.5 rounded-full overflow-hidden border border-slate-800 flex items-center p-[2px]">
            <div 
              style={{ width: `${manaPercentage}%` }} 
              className="bg-gradient-to-r from-sky-600 to-sky-400 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(56,189,248,0.5)]"
            />
          </div>
        </div>

        {/* EXP Bar */}
        <div>
          <div className="flex justify-between text-xs font-mono text-slate-300 mb-1">
            <span className="flex items-center gap-1 text-purple-400 font-bold">✨ Kinh Nghiệm (EXP)</span>
            <span>{character.exp}/{character.expToNextLevel} ({expPercentage}%)</span>
          </div>
          <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800 flex items-center p-[1px]">
            <div 
              style={{ width: `${expPercentage}%` }} 
              className="bg-gradient-to-r from-purple-600 to-fuchsia-400 h-full rounded-full transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* Gold & Quick Inventory Stats */}
      <div className="grid grid-cols-2 gap-3 mt-5 bg-slate-950/70 p-3 rounded-lg border border-slate-800/60">
        <div className="flex items-center gap-2">
          <Wallet className="w-4 h-4 text-amber-500" />
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-mono leading-none">Tiền Vàng</p>
            <span className="text-sm font-bold font-mono text-amber-400">{character.gold} G</span>
          </div>
        </div>
        <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <div>
            <p className="text-[10px] text-slate-400 uppercase font-mono leading-none">Ải Đột Phá</p>
            <span className="text-sm font-bold font-mono text-slate-200">{character.completedChapters.length} / 6</span>
          </div>
        </div>
      </div>

      {/* Equipped Gear Section */}
      <div className="mt-5">
        <h4 className="text-xs font-mono font-bold uppercase text-indigo-300 mb-3 border-b border-indigo-950 pb-1 flex items-center gap-1">
          <Swords className="w-3.5 h-3.5" /> Trang bị Huyền Thoại đang dùng
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {(['weapon', 'armor', 'shield', 'accessory'] as const).map((slot) => {
            const equippedItem = character.equipped[slot];
            return (
              <div key={slot} className="bg-slate-950/50 border border-slate-800/80 rounded-lg p-2 flex flex-col justify-between min-h-[70px]">
                <div className="flex items-start justify-between">
                  <span className="text-[10px] uppercase font-mono text-slate-500">{slot}</span>
                  <span className="text-xs">{equippedItem ? equippedItem.icon : '⭕'}</span>
                </div>
                {equippedItem ? (
                  <div>
                    <p className="text-xs font-bold text-amber-300 truncate">{equippedItem.name.split(' ')[0]}</p>
                    <p className="text-[9px] text-slate-400 leading-none truncate">{equippedItem.attrBonus.split(',')[0]}</p>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-600 font-mono italic">Còn trống</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Available Artifacts to Equip */}
      <div className="mt-5">
        <h4 className="text-xs font-mono font-bold uppercase text-indigo-300 mb-3 border-b border-indigo-950 pb-1 flex items-center gap-1">
          <Shield className="w-3.5 h-3.5" /> Lò rèn Pháp khí khả dụng
        </h4>
        <div className="space-y-2 max-h-[170px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
          {RPG_EQUIPMENT_ITEMS.map((item) => {
            const isEquipped = character.equipped[item.slot]?.id === item.id;
            const meetsLevel = character.level >= item.levelRequired;

            return (
              <div 
                key={item.id} 
                className={`p-2 rounded-lg border flex items-center justify-between transition-all ${
                  isEquipped 
                    ? 'bg-amber-950/10 border-amber-500/40 text-amber-200' 
                    : meetsLevel 
                      ? 'bg-slate-950/40 border-slate-800/80 hover:border-slate-700' 
                      : 'bg-slate-950/20 border-slate-950 text-slate-500 opacity-55'
                }`}
              >
                <div className="flex items-center gap-2 max-w-[70%]">
                  <span className="text-lg bg-slate-900 w-8 h-8 rounded flex items-center justify-center border border-slate-800">{item.icon}</span>
                  <div>
                    <p className="text-xs font-bold truncate leading-snug">{item.name}</p>
                    <p className="text-[10px] text-slate-400 truncate leading-none mt-0.5">{item.attrBonus}</p>
                  </div>
                </div>
                {isEquipped ? (
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 font-mono">Đang dùng</span>
                ) : meetsLevel ? (
                  <button 
                    onClick={() => onEquipItem(item)}
                    className="text-[10px] bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-2 py-1 rounded transition-colors"
                  >
                    Trang bị
                  </button>
                ) : (
                  <span className="text-[9px] text-red-400 font-mono">Y/c Cấp {item.levelRequired}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
