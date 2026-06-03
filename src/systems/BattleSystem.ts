// ============================================================
// 《勇者大冒险》- 战斗系统
// 遵循 game-vibe patterns.md 的事件/信号模式
// 数据驱动：所有数值引用配置，不硬编码
// ============================================================

import type {
  SkillCard,
  EnemyInstance,
  EnemyConfig,
  EnemyIntent,
  CombatState,
  AppliedStatusEffect,
  Blessing,
  RarityColor,
  SkillEffect,
  StatusEffect,
} from '../types/game';
import { RARITY_MULTIPLIER } from '../types/game';

// —— 辅助函数 ——

let instanceCounter = 0;

function createEnemyInstance(config: EnemyConfig): EnemyInstance {
  return {
    ...config,
    currentHp: config.hp,
    currentEnergy: config.energy,
    currentIntent: config.intents[0],
    statusEffects: [],
  };
}

function generateId(prefix: string): string {
  instanceCounter += 1;
  return `${prefix}_${instanceCounter}`;
}

/** 骰子判定 */
function rollChance(percent: number): boolean {
  return Math.random() * 100 < percent;
}

// —— 伤害计算 ——

interface DamageResult {
  damage: number;
  isCrit: boolean;
  isWeaknessHit: boolean;
}

/**
 * 计算技能卡对敌人造成的伤害
 * 公式：基础伤害 × 稀有度倍率 × 被动加成
 */
export function calculateDamage(
  card: SkillCard,
  playerPassiveBonus: number,
  enemyStatus: AppliedStatusEffect[],
): DamageResult {
  const baseDamage = card.effect.damage ?? 0;
  const rarityMult = RARITY_MULTIPLIER[card.rarity];
  const rawDamage = Math.round(baseDamage * rarityMult * (1 + playerPassiveBonus / 100));

  // 敌人状态修正
  const fragileStacks = enemyStatus
    .filter((s) => s.type === 'fragile')
    .reduce((sum, s) => sum + s.value, 0);
  const finalDamage = Math.max(1, rawDamage + fragileStacks);

  const isCrit = rollChance(10); // 基础暴击率10%

  return {
    damage: isCrit ? Math.round(finalDamage * 1.5) : finalDamage,
    isCrit,
    isWeaknessHit: false,
  };
}

/**
 * 计算回复量
 */
export function calculateHeal(card: SkillCard): number {
  const baseHeal = card.effect.heal ?? 0;
  const rarityMult = RARITY_MULTIPLIER[card.rarity];
  return Math.round(baseHeal * rarityMult);
}

/**
 * 计算护甲值
 */
export function calculateArmor(card: SkillCard): number {
  const baseArmor = card.effect.armor ?? 0;
  const rarityMult = RARITY_MULTIPLIER[card.rarity];
  return Math.round(baseArmor * rarityMult);
}

// —— 敌人意图系统 ——

/**
 * 获取敌人当前回合的意图
 */
export function getEnemyIntent(
  enemy: EnemyInstance,
  turnNumber: number,
): EnemyIntent {
  const isPhase2 = enemy.phaseThreshold !== undefined &&
    enemy.currentHp / enemy.hp <= enemy.phaseThreshold;

  const intentPool = isPhase2 && enemy.phaseIntents
    ? enemy.phaseIntents
    : enemy.intents;

  return intentPool[turnNumber % intentPool.length];
}

/**
 * 执行敌人行动
 */
export function executeEnemyIntent(
  intent: EnemyIntent,
  enemy: EnemyInstance,
  playerArmor: number,
  playerHp: number,
): { damageToPlayer: number; armorGained: number; playerHpAfter: number } {
  let damageToPlayer = 0;
  let armorGained = 0;

  switch (intent.type) {
    case 'attack':
      damageToPlayer = Math.max(0, intent.value - playerArmor);
      break;
    case 'defense':
      armorGained = intent.value;
      break;
    case 'buff':
      // 敌人增益（如回复生命、增加攻击）
      enemy.currentHp = Math.min(enemy.hp, enemy.currentHp + intent.value);
      break;
    case 'debuff':
      damageToPlayer = intent.value; // 无视护甲的debuff伤害
      break;
    case 'summon':
      // 召唤额外敌人（由上层逻辑处理）
      break;
  }

  return {
    damageToPlayer,
    armorGained,
    playerHpAfter: Math.max(0, playerHp - damageToPlayer),
  };
}

// —— 状态效果系统 ——

export function applyStatus(
  status: StatusEffect,
  target: { statusEffects: AppliedStatusEffect[] },
): void {
  const existing = target.statusEffects.find((s) => s.type === status.type);
  if (existing) {
    existing.value += status.value;
    existing.remainingTurns = Math.max(existing.remainingTurns, status.duration);
  } else {
    target.statusEffects.push({
      type: status.type,
      value: status.value,
      remainingTurns: status.duration,
    });
  }
}

export function tickStatusEffects(
  effects: AppliedStatusEffect[],
): { damage: number; remaining: AppliedStatusEffect[] } {
  let damage = 0;

  const remaining = effects
    .map((effect) => {
      // 持续伤害
      if (effect.type === 'burn' || effect.type === 'poison') {
        damage += effect.value;
      }

      return {
        ...effect,
        remainingTurns: effect.remainingTurns - 1,
      };
    })
    .filter((effect) => effect.remainingTurns > 0);

  return { damage, remaining };
}

// —— 祝福系统 ——

/**
 * 应用战斗祝福
 */
export function applyBlessings(
  blessings: Blessing[],
  initialState: Partial<CombatState>,
): Partial<CombatState> {
  const state = { ...initialState };

  for (const blessing of blessings) {
    if (blessing.effect.armor) {
      state.playerArmor = (state.playerArmor ?? 0) + blessing.effect.armor;
    }
    if (blessing.effect.drawCards) {
      // 抽牌数由上层处理
    }
    if (blessing.effect.energyGain) {
      state.playerEnergy = Math.min(
        state.playerMaxEnergy ?? 12,
        (state.playerEnergy ?? 0) + blessing.effect.energyGain,
      );
    }
  }

  return state;
}

// —— 战斗流程控制 ——

export interface BattleAction {
  card: SkillCard;
  targetId: string;
  blessingActive: boolean;
}

export interface BattleTurnResult {
  playerDamageDealt: number;
  playerHealReceived: number;
  playerArmorGained: number;
  enemyDamageDealt: number;
  enemyDefeated: boolean;
  enemyPhaseChanged: boolean;
  statusDamage: number;
  cardPlayed: SkillCard;
  isCrit: boolean;
  messages: string[];
}

/**
 * 执行一个战斗行动（出牌）
 */
export function executeBattleAction(
  action: BattleAction,
  state: CombatState,
): { result: BattleTurnResult; newState: CombatState } {
  const messages: string[] = [];
  const card = action.card;
  const result: BattleTurnResult = {
    playerDamageDealt: 0,
    playerHealReceived: 0,
    playerArmorGained: 0,
    enemyDamageDealt: 0,
    enemyDefeated: false,
    enemyPhaseChanged: false,
    statusDamage: 0,
    cardPlayed: card,
    isCrit: false,
    messages,
  };

  // 1. 扣减能量
  const newEnergy = state.playerEnergy - card.cost;

  // 2. 根据卡牌类型执行效果
  let newEnemy = { ...state.enemy };
  let newPlayerHp = state.playerHp;
  let newPlayerArmor = state.playerArmor;

  switch (card.type) {
    case 'attack': {
      const dmgResult = calculateDamage(card, 0, state.enemy.statusEffects);
      newEnemy.currentHp = Math.max(0, newEnemy.currentHp - dmgResult.damage);
      result.playerDamageDealt = dmgResult.damage;
      result.isCrit = dmgResult.isCrit;
      messages.push(
        `${card.name} 造成 ${dmgResult.damage} 点伤害${dmgResult.isCrit ? '（暴击！）' : ''}。`,
      );

      // 检查敌人是否被击败
      if (newEnemy.currentHp <= 0) {
        result.enemyDefeated = true;
        messages.push(`${state.enemy.name} 被击败！`);
      }

      // 检查阶段转换
      if (
        !result.enemyDefeated &&
        state.enemy.phaseThreshold &&
        newEnemy.currentHp / state.enemy.hp <= state.enemy.phaseThreshold &&
        state.enemy.currentHp / state.enemy.hp > state.enemy.phaseThreshold
      ) {
        result.enemyPhaseChanged = true;
        messages.push(`${state.enemy.name} 进入了第二阶段！`);
      }
      break;
    }

    case 'defense': {
      const armor = calculateArmor(card);
      newPlayerArmor += armor;
      result.playerArmorGained = armor;
      messages.push(`${card.name} 获得 ${armor} 点护甲。`);
      break;
    }

    case 'heal': {
      const heal = calculateHeal(card);
      newPlayerHp = Math.min(state.playerMaxHp, newPlayerHp + heal);
      result.playerHealReceived = heal;
      messages.push(`${card.name} 回复了 ${heal} 点生命。`);
      break;
    }

    case 'buff': {
      // 增益效果，抽牌/加能量等由上层处理
      if (card.effect.drawCards) {
        messages.push(`${card.name} 抽牌数+${card.effect.drawCards}。`);
      }
      if (card.effect.energyGain) {
        messages.push(`${card.name} 能量+${card.effect.energyGain}。`);
      }
      break;
    }

    case 'debuff': {
      if (card.effect.applyStatus) {
        applyStatus(card.effect.applyStatus, newEnemy);
        messages.push(
          `${card.name} 施加了 ${card.effect.applyStatus.type} 效果。`,
        );
      }
      break;
    }

    case 'economy': {
      // 经济牌：消耗金币造成伤害
      if (card.effect.damage && card.effect.goldCost) {
        newEnemy.currentHp = Math.max(0, newEnemy.currentHp - card.effect.damage);
        result.playerDamageDealt = card.effect.damage;
        messages.push(`${card.name} 造成 ${card.effect.damage} 点伤害。`);

        if (newEnemy.currentHp <= 0) {
          result.enemyDefeated = true;
          messages.push(`${state.enemy.name} 被击败！`);
        }
      }
      break;
    }

    case 'special': {
      // 特殊效果
      if (card.effect.applyStatus) {
        applyStatus(card.effect.applyStatus, newEnemy);
        messages.push(`${card.name} 施加了特殊效果。`);
      }
      break;
    }
  }

  // 3. 构建新状态
  const newState: CombatState = {
    ...state,
    playerHp: newPlayerHp,
    playerArmor: newPlayerArmor,
    playerEnergy: newEnergy,
    enemy: newEnemy,
    hand: state.hand.filter((c) => c.id !== card.id),
    exhausted: [...state.exhausted, card],
    turnNumber: state.turnNumber,
  };

  return { result, newState };
}

/**
 * 结束回合，处理敌人行动和状态效果
 */
export function endTurn(state: CombatState): {
  state: CombatState;
  enemyDamage: number;
  statusDamage: number;
  messages: string[];
} {
  const messages: string[] = [];

  // 1. 护甲重置
  let newArmor = 0;

  // 2. 状态效果结算
  const { damage: statusDmg, remaining: remainingEffects } = tickStatusEffects(
    state.enemy.statusEffects,
  );
  let enemyAfterStatus = { ...state.enemy };
  if (statusDmg > 0) {
    enemyAfterStatus.currentHp = Math.max(0, enemyAfterStatus.currentHp - statusDmg);
    messages.push(`持续效果造成 ${statusDmg} 点伤害。`);
  }
  enemyAfterStatus.statusEffects = remainingEffects;

  // 3. 敌人行动
  const intent = getEnemyIntent(enemyAfterStatus, state.turnNumber);
  const enemyResult = executeEnemyIntent(
    intent,
    enemyAfterStatus,
    newArmor,
    state.playerHp,
  );

  if (enemyResult.damageToPlayer > 0) {
    messages.push(
      `${state.enemy.name} 使用 ${intent.description}，造成 ${enemyResult.damageToPlayer} 点伤害。`,
    );
  }

  // 4. 玩家状态效果
  const playerStatusResult = tickStatusEffects(state.playerStatusEffects ?? []);

  const newState: CombatState = {
    ...state,
    playerHp: Math.max(0, enemyResult.playerHpAfter - playerStatusResult.damage),
    playerArmor: newArmor,
    playerEnergy: state.playerMaxEnergy,
    enemy: enemyAfterStatus,
    hand: [],
    deck: [...state.deck],
    discard: [...state.discard, ...state.hand],
    turnNumber: state.turnNumber + 1,
    playerStatusEffects: playerStatusResult.remaining,
  };

  return {
    state: newState,
    enemyDamage: enemyResult.damageToPlayer,
    statusDamage: statusDmg,
    messages,
  };
}

export { createEnemyInstance, generateId };
