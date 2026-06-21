import React, { useState, useEffect } from 'react';
import { Chapter, QuizQuestion, CharacterState, EquipmentItem } from '../types';
import { RPG_EQUIPMENT_ITEMS } from './CharacterSheet';
import { Swords, Heart, Shield, RefreshCw, Trophy, ChevronRight, HelpCircle, AlertCircle } from 'lucide-react';

interface BossFightProps {
  chapter: Chapter;
  character: CharacterState;
  onVictory: (chapterId: string, goldReward: number, expReward: number, epicGear: EquipmentItem | null) => void;
  onBackToMap: () => void;
}

export const BossFight: React.FC<BossFightProps> = ({
  chapter,
  character,
  onVictory,
  onBackToMap,
}) => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [bossHp, setBossHp] = useState(chapter.bossHp);
  const [playerHp, setPlayerHp] = useState(character.hp);
  const [combatMessages, setCombatMessages] = useState<string[]>([
    `⚔️ CHUẨN BỊ CHIẾN ĐẤU: Bạn chạm trán Boss giữ thành '${chapter.bossName}'!`,
    `🛡️ Kẻ địch gầm rú gieo sấm sát với ${chapter.bossHp} HP cường lực. Hãy trả lời các pháp chú câu hỏi trắc nghiệm bên dưới để gây chí mạng!`
  ]);
  const [isFinished, setIsFinished] = useState(false);
  const [victoryState, setVictoryState] = useState<'won' | 'lost' | null>(null);
  
  // Animation Triggers
  const [bossDamaged, setBossDamaged] = useState(false);
  const [playerDamaged, setPlayerDamaged] = useState(false);
  const [floatingDamage, setFloatingDamage] = useState<{ amount: number; target: 'boss' | 'player' } | null>(null);
  const [answerResult, setAnswerResult] = useState<{ isCorrect: boolean; show: boolean; explanation: string } | null>(null);

  const questions = chapter.quiz;
  const currentQuestion: QuizQuestion | undefined = questions[currentQuestionIdx];

  const handleAnswerSelect = (optionIdx: number) => {
    if (!currentQuestion || answerResult?.show) return;

    const isCorrect = optionIdx === currentQuestion.correctAnswer;
    const damage = currentQuestion.damage;

    if (isCorrect) {
      // Direct hit against boss
      const newBossHp = Math.max(0, bossHp - damage);
      setBossHp(newBossHp);
      setBossDamaged(true);
      setFloatingDamage({ amount: damage, target: 'boss' });
      setCombatMessages(prev => [
        `🔥 CHÍ MẠNG: Bạn dùng sấm chiêu '${currentQuestion.question.slice(0, 30)}...' hóa giải tà thuật!`,
        `💥 Gây -${damage} SÁT THƯƠNG lên ${chapter.bossName}!`,
        ...prev
      ]);

      setAnswerResult({
        isCorrect: true,
        show: true,
        explanation: currentQuestion.explanation
      });

      if (newBossHp <= 0) {
        setIsFinished(true);
        setVictoryState('won');
        setCombatMessages(prev => [`🏆 CHIẾN THẮNG: Lực thần chủ đạt đỉnh, ${chapter.bossName} đã vị tiêu diệt!`, ...prev]);
      }
    } else {
      // Boss reciprocates with attack
      const counterDamage = 30; // standard counter rating
      const newPlayerHp = Math.max(0, playerHp - counterDamage);
      setPlayerHp(newPlayerHp);
      setPlayerDamaged(true);
      setFloatingDamage({ amount: counterDamage, target: 'player' });
      setCombatMessages(prev => [
        `⚠️ SAI LẦM: Ma pháp bất toàn! ${chapter.bossName} triển đòn chí nguy hiểm trả đũa!`,
        `🩸 Bạn chịu -${counterDamage} HP sát thương trực diện!`,
        ...prev
      ]);

      setAnswerResult({
        isCorrect: false,
        show: true,
        explanation: currentQuestion.explanation
      });

      if (newPlayerHp <= 0) {
        setIsFinished(true);
        setVictoryState('lost');
        setCombatMessages(prev => [`💀 THẤT BẠI: Bạn kiệt sức bên thềm đấu trường. Hãy quay lại rèn dũa kiến thức!`, ...prev]);
      }
    }
  };

  // Reset damage animations
  useEffect(() => {
    if (bossDamaged) {
      const timer = setTimeout(() => setBossDamaged(false), 800);
      return () => clearTimeout(timer);
    }
  }, [bossDamaged]);

  useEffect(() => {
    if (playerDamaged) {
      const timer = setTimeout(() => setPlayerDamaged(false), 800);
      return () => clearTimeout(timer);
    }
  }, [playerDamaged]);

  useEffect(() => {
    if (floatingDamage) {
      const timer = setTimeout(() => setFloatingDamage(null), 1200);
      return () => clearTimeout(timer);
    }
  }, [floatingDamage]);

  const handleNextStep = () => {
    setAnswerResult(null);
    if (isFinished) return;
    
    if (currentQuestionIdx + 1 < questions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      // Loop or finish evaluation if quiz ends without mortal damage
      if (bossHp <= 0) {
        setIsFinished(true);
        setVictoryState('won');
      } else {
        setIsFinished(true);
        setVictoryState('lost');
      }
    }
  };

  const handleCollectLoot = () => {
    // Collect customized epic gear based on Chapter number
    let gear: EquipmentItem | null = null;
    if (chapter.chapterNumber === 1) gear = RPG_EQUIPMENT_ITEMS[1]; // Armor (Encapsulation Shell)
    if (chapter.chapterNumber === 2) gear = RPG_EQUIPMENT_ITEMS[0]; // Weapon (Pointer Blade)
    if (chapter.chapterNumber === 8) gear = RPG_EQUIPMENT_ITEMS[2]; // Accessory (Vector Ring)
    if (chapter.chapterNumber === 14) gear = RPG_EQUIPMENT_ITEMS[3]; // Shield (Polymorphic Aegis)

    onVictory(chapter.id, 120, 300, gear);
  };

  const bossHpPercentage = Math.round((bossHp / chapter.bossHp) * 100);
  const playerHpPercentage = Math.round((playerHp / character.maxHp) * 100);

  return (
    <div id="rpg-boss-fight-scene" className="bg-slate-900 border border-slate-700/60 rounded-xl p-5 text-slate-100 shadow-2xl relative overflow-hidden">
      
      {/* Background Combat Flashes */}
      {bossDamaged && (
        <div className="absolute inset-0 bg-emerald-500/10 border-2 border-emerald-500 pointer-events-none z-10 animate-pulse duration-100" />
      )}
      {playerDamaged && (
        <div className="absolute inset-0 bg-red-600/20 border-2 border-red-500 pointer-events-none z-10 animate-flash-red duration-100" />
      )}

      {/* Header Info */}
      <div className="flex justify-between items-center pb-4 border-b border-slate-800">
        <div>
          <span className="text-[10px] bg-red-950 font-mono text-red-400 px-2 py-0.5 rounded border border-red-900/50 uppercase tracking-widest font-bold">
            ⚔️ TRẬN ĐẤU BOSS CUỐI CHƯƠNG
          </span>
          <h2 className="text-lg font-extrabold text-slate-100 mt-1 tracking-tight">Ải Pháp Trận: {chapter.title}</h2>
        </div>
        <button 
          onClick={onBackToMap}
          className="text-xs bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-400 px-3 py-1.5 rounded transition"
        >
          Trốn Chạy khỏi Boss
        </button>
      </div>

      {/* 1. VISUAL FIGHT ARENA STAGE (Two columns showing healths & avatars) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5 bg-gradient-to-b from-slate-950 to-slate-900/60 p-5 rounded-xl border border-slate-850 relative">
        
        {/* PLAYER COLUMN HERO */}
        <div className="flex flex-col items-center justify-between p-3 border-r border-slate-800/40 relative">
          {floatingDamage && floatingDamage.target === 'player' && (
            <div className="absolute top-1/3 text-lg font-extrabold text-red-500 font-mono animate-[floatUp_1s_ease-out_forwards]">
              -{floatingDamage.amount} HP 🩸
            </div>
          )}

          <div className="text-center">
            <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-3xl border border-slate-700 mx-auto shadow-inner">
              🧙‍♂️
            </div>
            <h3 className="font-bold text-sm text-slate-200 mt-2">{character.name} <span className="text-xs text-slate-500">(Cấp {character.level})</span></h3>
            <p className="text-[10px] text-indigo-400 font-mono">{character.title}</p>
          </div>

          <div className="w-full mt-4">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Huyết Lượng (Player HP)</span>
              <span>{playerHp} / {character.maxHp}</span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
              <div 
                style={{ width: `${playerHpPercentage}%` }}
                className="bg-red-500 h-full transition-all duration-300 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
              />
            </div>
          </div>
        </div>

        {/* MENACING BOSS COLUMN */}
        <div className="flex flex-col items-center justify-between p-3 relative">
          {floatingDamage && floatingDamage.target === 'boss' && (
            <div className="absolute top-1/3 text-xl font-black text-emerald-400 font-mono animate-[floatUp_1s_ease-out_forwards]">
              ⚔️ -{floatingDamage.amount} DMG
            </div>
          )}

          <div className="text-center">
            <svg 
              className={`w-20 h-20 fill-red-600 stroke-red-400 stroke-2 filter drop-shadow-[0_0_12px_rgba(220,38,38,0.4)] ${
                bossDamaged ? 'animate-bounce brightness-125' : 'animate-[pulse_4s_infinite]'
              }`}
              viewBox="0 0 100 100"
            >
              <path d={chapter.bossImage} />
            </svg>
            <h3 className="font-black text-sm text-red-400 mt-2 flex items-center gap-1">
              💀 {chapter.bossName}
            </h3>
            <p className="text-[10px] text-slate-400 font-mono bg-red-950/40 border border-red-950 text-red-300 px-1.5 rounded inline-block mt-0.5">
              Hộ Vệ LearnCpp
            </p>
          </div>

          <div className="w-full mt-4">
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Hắc Lực (Boss HP)</span>
              <span>{bossHp} / {chapter.bossHp}</span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
              <div 
                style={{ width: `${bossHpPercentage}%` }}
                className="bg-emerald-500 h-full transition-all duration-300 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN INTERACTIVE CARD STAGE */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* QUIZ PORTION / RESOLUTION PANEL (8 cols) */}
        <div className="lg:col-span-8 bg-slate-950/60 p-5 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[320px]">
          {/* Victory View */}
          {victoryState === 'won' && (
            <div className="text-center py-6 space-y-4 animate-fade-in">
              <Trophy className="w-16 h-16 text-amber-400 fill-amber-500/10 mx-auto animate-bounce" />
              <h3 className="text-xl font-extrabold text-emerald-400">DIỆT BOSS THÀNH CÔNG!</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                Quá xuất sắc! Bạn đã vượt qua chương thần vĩ **{chapter.title}** bẻ khóa thành công tà chú LearnCpp. Sát khí bạo tàn tiêu tan, để lại hòm chiến lợi phẩm rực sáng sắc kim bảo!
              </p>
              
              <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 max-w-sm mx-auto flex items-center justify-between">
                <div className="text-left font-mono">
                  <p className="text-[10px] text-indigo-400 font-bold uppercase">Pháp bảo rụng rơi</p>
                  <p className="text-xs font-bold text-amber-300 mt-1">
                    {chapter.chapterNumber === 1 && "🛡️ Màng Giáp Đóng Gói (Encapsulation Shell)"}
                    {chapter.chapterNumber === 2 && "⚔️ Kiếm Con Trỏ C++ (Pointer Blade)"}
                    {chapter.chapterNumber === 8 && "💍 Nhẫn Không Gian std::vector"}
                    {chapter.chapterNumber === 14 && "🛡️ Khiên Thừa Kế Đa Hình"}
                    {![1, 2, 8, 14].includes(chapter.chapterNumber) && "💎 Tinh thạch ma thuật C++"}
                  </p>
                </div>
                <div className="text-2xl">🎁</div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleCollectLoot}
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-100 font-bold text-xs px-6 py-2.5 rounded-lg transition-colors shadow-md uppercase tracking-wider"
                >
                  Nhận Thưởng & Trở Lại Bản Đồ
                </button>
              </div>
            </div>
          )}

          {/* Defeat View */}
          {victoryState === 'lost' && (
            <div className="text-center py-8 space-y-4 animate-fade-in">
              <AlertCircle className="w-14 h-14 text-rose-500 mx-auto animate-pulse" />
              <h3 className="text-lg font-bold text-rose-400">BẠN ĐÃ BỊ ĐÁNH BẠI!</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Rất tiếc, hắc lực sấm sét đã bẽ gãy thanh gươm tập sự ban dầu của bạn! Đừng nản chí dũng sĩ, quay về các nhiệm vụ để rèn dũa lại chỉ số ma pháp dũng mãnh rồi trở lại thách đấu tiếp kỳ quan này.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  onClick={() => {
                    setCurrentQuestionIdx(0);
                    setBossHp(chapter.bossHp);
                    setPlayerHp(character.hp);
                    setIsFinished(false);
                    setVictoryState(null);
                    setAnswerResult(null);
                    setCombatMessages([
                      `⚔️ CHUẨN BỊ CHIẾN ĐẤU: Trận đấu tái sanh bắt đầu!`,
                      `🛡️ Lấy lại dũng phong phục thù quái thú!`
                    ]);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-5 py-2 rounded-lg transition flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Thử Thách Lại
                </button>
                <button
                  onClick={onBackToMap}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs px-5 py-2 rounded-lg transition"
                >
                  Quay lại Bản Đồ
                </button>
              </div>
            </div>
          )}

          {/* Active Quiz Question */}
          {!victoryState && currentQuestion && (
            <div className="space-y-4 animate-fade-in flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-mono text-indigo-400 font-bold">CÂU HỎI {currentQuestionIdx + 1} / {questions.length}</p>
                <h4 className="text-xs font-semibold text-slate-100 flex items-start gap-1.5 mt-1 leading-relaxed">
                  <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  {currentQuestion.question}
                </h4>
              </div>

              {/* Multiple options options */}
              <div className="grid grid-cols-1 gap-2.5 mt-3">
                {currentQuestion.options.map((option, idx) => {
                  let optStyle = "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700";
                  
                  // Highlight chosen feedback
                  if (answerResult?.show) {
                    if (idx === currentQuestion.correctAnswer) {
                      optStyle = "bg-emerald-950/40 border-emerald-500/50 text-emerald-300 font-semibold";
                    } else {
                      optStyle = "bg-slate-900/40 border-slate-950 text-slate-600 leading-none";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={answerResult?.show}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`w-full text-left p-3 rounded-lg border text-xs transition duration-150 flex items-center gap-2 ${optStyle}`}
                    >
                      <span className="w-5 h-5 bg-slate-950 rounded-full flex items-center justify-center font-mono text-[10px] text-slate-400 font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {/* Question Feedback Explanation */}
              {answerResult?.show && (
                <div className={`mt-3 p-3 rounded-lg border text-xs animate-fade-in leading-relaxed ${
                  answerResult.isCorrect ? 'bg-emerald-950/20 border-emerald-500/20 text-emerald-300' : 'bg-red-950/20 border-red-500/20 text-red-300'
                }`}>
                  <div className="font-bold flex items-center gap-1.5 mb-1 text-[11px] uppercase">
                    {answerResult.isCorrect ? "🎯 Đánh Trúng Thần Huyệt!" : "💥 Ma Trận Tê Liệt!"}
                  </div>
                  <p>{answerResult.explanation}</p>
                  
                  <div className="mt-3 text-right">
                    <button
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-1.5 rounded transition shadow-md"
                    >
                      Tiếp tục hành trình <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* COMBAT FEED LOGS COLUMN (4 cols) */}
        <div className="lg:col-span-4 bg-slate-950/90 border border-slate-850 p-4 rounded-xl flex flex-col font-mono max-h-[320px]">
          <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-2 flex items-center gap-1.5 border-b border-slate-850 pb-1.5">
            <Swords className="w-3.5 h-3.5 text-red-400" /> Bản tin trận thế RPG
          </span>
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 text-[11px] text-slate-400">
            {combatMessages.map((msg, idx) => {
              let color = "text-slate-400";
              if (msg.startsWith("⚔️")) color = "text-indigo-300 font-bold";
              else if (msg.startsWith("🏆")) color = "text-emerald-400 font-bold bg-emerald-950/20 p-1.5 rounded border border-emerald-900";
              else if (msg.startsWith("💀")) color = "text-red-400 font-bold bg-red-950/20 p-1.5 rounded border border-red-950";
              else if (msg.startsWith("🔥") || msg.startsWith("💥")) color = "text-emerald-300 font-semibold";
              else if (msg.startsWith("⚠️") || msg.startsWith("🩸")) color = "text-rose-400";

              return (
                <div key={idx} className={`${color} leading-relaxed shrink-0 animate-fade-in`}>
                  {msg}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
