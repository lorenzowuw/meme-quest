/**
 * 战斗界面 - 敌人信息 + 手牌 + 操作区
 */
import type { CombatState } from '../types/game';
import { StatusBar } from './StatusBar';
import { CardComponent } from './CardComponent';
import { getEnemyIntent } from '../systems/BattleSystem';

interface Props {
  combat: CombatState;
  level: number;
  exp: number;
  expNext: number;
  gold: number;
  message: string;
  onPlayCard: (cardId: string) => void;
  onEndTurn: () => void;
}

const INTENT_LABELS: Record<string, string> = {
  attack: '⚔️ 攻击', defense: '🛡️ 防御',
  buff: '⬆️ 增益', debuff: '⬇️ 减益', summon: '👥 召唤',
};

export function BattleView({ combat, level, exp, expNext, gold, message, onPlayCard, onEndTurn }: Props) {
  const enemy = combat.enemy;
  const enemyHpPct = Math.max(0, (enemy.currentHp / enemy.hp) * 100);
  const intent = getEnemyIntent(enemy, combat.turnNumber);

  return (
    <div className="battle-view">
      <StatusBar
        hp={combat.playerHp}
        maxHp={combat.playerMaxHp}
        energy={combat.playerEnergy}
        maxEnergy={combat.playerMaxEnergy}
        armor={combat.playerArmor}
        gold={gold}
        level={level}
        exp={exp}
        expNext={expNext}
        message={message}
      />

      {/* 敌人区域 */}
      <div className="battle-enemy-area">
        <div className="enemy-card">
          <div className="enemy-intent">
            <span>{INTENT_LABELS[intent.type] ?? intent.type}</span>
            <strong>{intent.value}</strong>
            <small>{intent.description}</small>
          </div>
          <div className="enemy-sprite">
            {/* 敌人火柴人占位 */}
            <span style={{ fontSize: 48 }}>👾</span>
          </div>
          <strong className="enemy-name">{enemy.name}</strong>
          <div className="enemy-hp-bar">
            <div className="enemy-hp-fill" style={{ width: `${enemyHpPct}%` }} />
          </div>
          <small className="enemy-hp-text">{enemy.currentHp}/{enemy.hp}</small>

          {/* 阶段标签 */}
          {enemy.phaseThreshold && enemy.currentHp / enemy.hp <= enemy.phaseThreshold && (
            <span className="phase-badge">⚠️ 第二阶段</span>
          )}
        </div>
      </div>

      {/* 手牌区域 */}
      <div className="battle-hand-area">
        <div className="hand-label">
          <span>手牌 ({combat.hand.length})</span>
          <span>牌库 {combat.deck.length} | 弃牌 {combat.discard.length} | 消耗 {combat.exhausted.length}</span>
        </div>
        <div className="hand-cards">
          {combat.hand.map(card => (
            <CardComponent
              key={card.id}
              card={card}
              size="small"
              onClick={() => onPlayCard(card.id)}
            />
          ))}
          {combat.hand.length === 0 && (
            <div className="empty-hand">手牌为空，点击结束回合抽牌</div>
          )}
        </div>
        <div className="battle-actions">
          <button className="btn-end-turn" onClick={onEndTurn} type="button">
            结束回合
          </button>
        </div>
      </div>
    </div>
  );
}
