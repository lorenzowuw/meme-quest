/**
 * 角色选择界面 - 从已解锁角色中选择本次冒险的勇者
 */
import type { CharacterConfig, GlobalUnlocks } from '../types/game';
import { characterData } from '../utils/DataLoader';

interface Props {
  unlocks: GlobalUnlocks;
  onSelect: (char: CharacterConfig) => void;
}

const ROLE_TAGS: Record<string, string> = {
  tank: '坦克', damage: '输出', healer: '治疗',
  support: '辅助', economy: '经济', control: '控制',
};

export function CharacterSelect({ unlocks, onSelect }: Props) {
  const available = characterData.filter(c => unlocks.unlockedCharacters.includes(c.id));

  return (
    <div className="screen-center char-select">
      <div className="title-block">
        <h1>勇者大冒险</h1>
        <p>选择你的英雄，踏上冒险之旅</p>
        <small>已通关 {unlocks.totalVictories} 次 · 总冒险 {unlocks.totalRuns} 次</small>
      </div>

      <div className="char-grid">
        {available.map(char => (
          <button key={char.id} className="char-card" onClick={() => onSelect(char)} type="button">
            {/* 角色火柴人占位 */}
            <div className="char-avatar" style={{ borderColor: char.mainColor }}>
              <span style={{ color: char.mainColor, fontSize: 32 }}>🧑</span>
            </div>
            <strong>{char.name}</strong>
            <small className="char-title">{char.title}</small>
            <div className="char-roles">
              {char.role.map(r => (
                <span key={r} className="role-tag" style={{ background: char.mainColor }}>
                  {ROLE_TAGS[r] ?? r}
                </span>
              ))}
            </div>
            <p className="char-desc">{char.description}</p>
            <div className="char-stats">
              <span>❤️ {char.baseHp}</span>
              <span>⚡ {char.baseEnergy}</span>
            </div>
            <div className="char-passive">
              <small><strong>{char.passiveName}</strong>：{char.passiveDescription}</small>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
