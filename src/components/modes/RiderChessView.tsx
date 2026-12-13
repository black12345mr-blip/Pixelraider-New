import React, { useState } from 'react';
import { Crown, Play, Sparkles, Trophy, Users } from 'lucide-react';
import { CHESS_COMPLETED_ITEMS, CHESS_TRAITS, CHESS_UNITS } from '../../data/riderChessData';
import { STAGE_BACKGROUNDS } from '../../data/stageBackgrounds';
import { PlayerSaveState } from '../../types/game';
import { soundFx } from '../../utils/soundFx';
import { RiderChessArena, RiderChessMatchResult } from './RiderChessArena';

interface RiderChessViewProps {
  save: PlayerSaveState;
  onUpdateSave: (updater: (prev: PlayerSaveState) => PlayerSaveState) => void;
}

export const RiderChessView: React.FC<RiderChessViewProps> = ({ save, onUpdateSave }) => {
  const [arenaOpen, setArenaOpen] = useState(false);

  const stats = save.riderChess || {
    matchesPlayed: 0,
    wins: 0,
    top4: 0,
    bestPlacement: 8,
    bestStage: '1-1',
    chessPoints: 0,
    threeStarMerges: 0,
  };

  const handleFinishMatch = (res: RiderChessMatchResult) => {
    onUpdateSave((prev) => {
      const cur = prev.riderChess || {
        matchesPlayed: 0,
        wins: 0,
        top4: 0,
        bestPlacement: 8,
        bestStage: '1-1',
        chessPoints: 0,
        threeStarMerges: 0,
      };
      return {
        ...prev,
        gems: prev.gems + res.rewards.gems,
        gold: prev.gold + res.rewards.gold,
        commanderExp: (prev.commanderExp || 0) + res.rewards.commanderExp,
        materials: {
          ...prev.materials,
          coreCrystal: prev.materials.coreCrystal + res.rewards.coreCrystal,
        },
        riderChess: {
          matchesPlayed: cur.matchesPlayed + 1,
          wins: cur.wins + (res.placement === 1 ? 1 : 0),
          top4: cur.top4 + (res.placement <= 4 ? 1 : 0),
          bestPlacement: Math.min(cur.bestPlacement, res.placement),
          bestStage: res.finalStage > cur.bestStage ? res.finalStage : cur.bestStage,
          chessPoints: cur.chessPoints + res.rewards.chessPoints,
          threeStarMerges: cur.threeStarMerges + res.threeStarCount,
        },
      };
    });
  };

  return (
    <div className="space-y-4">
      {/* Hero Launch Card */}
      <section className="relative overflow-hidden border-2 border-[#D9B675]/80 bg-[#0A0D18] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-[0_12px_30px_rgba(0,0,0,0.5)]">
        <img
          src={STAGE_BACKGROUNDS.chessColiseum}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090C18]/92 via-[#0A0E1E]/75 to-[#090C18]/45 pointer-events-none" />
        <div className="relative z-10 space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-amber-300">
            <Crown className="w-4 h-4" />
            <span>TACTICAL AUTO-BATTLER · GOLDEN SPATULA EDITION</span>
          </div>
          <h2
            className="text-xl sm:text-2xl font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            RIDER CHESS · ศึกวางหมากไรเดอร์ 8 ผู้เล่น
          </h2>
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
            จัดทีมไรเดอร์ {CHESS_UNITS.length} ตัวบนกระดาน 6 เหลี่ยม สะสมหมากซ้ำ 3 ตัวเพื่ออัปเกรด{' '}
            <strong className="text-amber-300">1★ → 2★ → 3★ (ร่าง Final Form!)</strong>{' '}
            เปิดโบนัส Synergy 9 สาย เก็บดอกเบี้ย +5G เลือก Augment และคราฟต์{' '}
            <strong className="text-yellow-300">Golden Spatula</strong>!
          </p>
        </div>

        <button
          onClick={() => {
            soundFx.ultimate();
            setArenaOpen(true);
          }}
          className="relative z-10 min-h-[48px] px-6 py-2.5 bg-gradient-to-r from-[#FDE047] via-[#F59E0B] to-[#D97706] hover:brightness-110 text-[#090B14] font-bold text-sm pixel-btn inline-flex items-center gap-2 cursor-pointer shrink-0 shadow-[0_0_24px_rgba(245,158,11,0.45)] whitespace-nowrap"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>เปิดกระดาน Rider Chess</span>
        </button>
      </section>

      {/* Player Stats Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-[#0B0E1A] border border-[#2A3555] p-3">
          <div className="text-[10px] font-mono text-slate-400">BEST PLACEMENT</div>
          <div className="text-lg font-mono font-bold text-amber-300 tabular-nums mt-0.5 flex items-center gap-1.5">
            <Trophy className="w-4 h-4" />
            {stats.matchesPlayed > 0 ? `#${stats.bestPlacement}` : '-'}
          </div>
        </div>
        <div className="bg-[#0B0E1A] border border-[#2A3555] p-3">
          <div className="text-[10px] font-mono text-slate-400">WINS / TOP 4</div>
          <div className="text-lg font-mono font-bold text-emerald-300 tabular-nums mt-0.5">
            {stats.wins} / {stats.top4}
          </div>
        </div>
        <div className="bg-[#0B0E1A] border border-[#2A3555] p-3">
          <div className="text-[10px] font-mono text-slate-400">3★ FINAL MERGES</div>
          <div className="text-lg font-mono font-bold text-fuchsia-300 tabular-nums mt-0.5 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            {stats.threeStarMerges}
          </div>
        </div>
        <div className="bg-[#0B0E1A] border border-[#2A3555] p-3">
          <div className="text-[10px] font-mono text-slate-400">CHESS POINTS</div>
          <div className="text-lg font-mono font-bold text-sky-300 tabular-nums mt-0.5 flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {stats.chessPoints.toLocaleString()}
          </div>
        </div>
      </section>

      {/* Traits & Golden Spatula Quick Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <section className="bg-[#0B0E1A] border border-[#27314F] p-3.5 space-y-2">
          <h3 className="text-xs font-mono font-bold text-amber-300">
            SYNERGY TRAITS ({Object.keys(CHESS_TRAITS).length} สาย)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {Object.values(CHESS_TRAITS).map((trait) => (
              <div key={trait.id} className="bg-[#11162A] border border-white/10 p-2 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span style={{ color: trait.accent }}>{trait.name}</span>
                  <span className="text-[10px] font-mono text-slate-400">{trait.kind}</span>
                </div>
                <p className="text-[10px] text-slate-300 leading-snug">{trait.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#0B0E1A] border border-[#27314F] p-3.5 space-y-2">
          <h3 className="text-xs font-mono font-bold text-yellow-300">
            🍳 GOLDEN SPATULA SPECIAL CRAFTS
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {CHESS_COMPLETED_ITEMS.filter((i) => i.isSpatulaCraft).map((item) => (
              <div key={item.id} className="bg-amber-950/25 border border-amber-500/40 p-2 space-y-1">
                <div className="text-xs font-bold text-amber-200">
                  {item.icon} {item.name}
                </div>
                <div className="text-[10px] text-slate-300 leading-snug">{item.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {arenaOpen && (
        <RiderChessArena
          soundEnabled={save.soundEnabled}
          onToggleSound={() =>
            onUpdateSave((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
          }
          onFinishMatch={handleFinishMatch}
          onExitArena={() => setArenaOpen(false)}
        />
      )}
    </div>
  );
};
