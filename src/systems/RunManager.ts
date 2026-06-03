// ============================================================
// 《勇者大冒险》- 冒险流程管理器
// 遵循 game-vibe patterns.md 场景架构模式
// 所有数值引用配置，不硬编码
// ============================================================

import type {
  CharacterConfig,
  SkillCard,
  CombatState,
  RunState,
  PlayerProgress,
  MapConfig,
  MapNode,
  Blessing,
  GameEvent,
  GlobalUnlocks,
  CharacterClass,
  AreaId,
  EnemyInstance,
} from '../types/game';
import constantsData from '../data/constants.json';
import charactersData from '../data/characters.json';
import skillsData from '../data/skills.json';
import mapsData from '../data/maps.json';
import enemiesData from '../data/enemies.json';
import eventsData from '../data/events.json';
import blessingsData from '../data/blessings.json';
import {
  createEnemyInstance,
  getEnemyIntent,
  executeBattleAction,
  endTurn,
  executeEnemyIntent,
} from './BattleSystem';
import { eventBus } from './EventBus';

// —— 类型断言 ——
const constants = constantsData as typeof constantsData;
const characters = charactersData as CharacterConfig[];
const allSkills = skillsData as SkillCard[];
const maps = mapsData as MapConfig[];
const allEnemies = enemiesData as any[];
const allEvents = eventsData as GameEvent[];
const allBlessings = blessingsData as Blessing[];

// —— 数据查询 ——

export function getCharacter(id: CharacterClass): CharacterConfig {
  return characters.find((c) => c.id === id) ?? characters[0];
}

export function getStarterSkills(characterId: CharacterClass): SkillCard[] {
  return allSkills.filter(
    (s) => s.characterBind === characterId && s.tier === 1,
  );
}

export function getMapForArea(areaId: AreaId): MapConfig {
  return maps.find((m) => m.areaId === areaId) ?? maps[0];
}

export function getEnemyById(id: string): any {
  return allEnemies.find((e) => e.id === id) ?? allEnemies[0];
}

export function getEventsForArea(areaId: AreaId): GameEvent[] {
  return allEvents.filter((e) => e.areaId === areaId);
}

export function getRandomBlessings(count: number): Blessing[] {
  const shuffled = [...allBlessings].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// —— 等级系统 ——

const LEVEL_BONUSES = constants.levelBonuses;

export function getLevelProgress(exp: number): { level: number; expForNext: number } {
  for (let i = LEVEL_BONUSES.length - 1; i >= 0; i--) {
    if (exp >= constants.levelExpCurve[i]) {
      return { level: i + 1, expForNext: constants.levelExpCurve[i + 1] ?? 999 };
    }
  }
  return { level: 1, expForNext: constants.levelExpCurve[1] };
}

export function getLevelBonus(level: number) {
  const index = Math.min(level - 1, LEVEL_BONUSES.length - 1);
  return LEVEL_BONUSES[index];
}

// —— 初始状态 ——

export function createInitialRunState(characterId: CharacterClass): RunState {
  const character = getCharacter(characterId);
  const starterSkills = getStarterSkills(characterId);

  const starterDeck = starterSkills.map((skill) => ({
    ...skill,
    id: skill.id,
    name: skill.name,
    tier: skill.tier,
    rarity: skill.rarity as any,
    cost: skill.cost,
    type: skill.type as any,
    effect: { ...skill.effect },
    description: skill.description,
    upgradeTo: skill.upgradeTo,
    characterBind: skill.characterBind,
    flavorText: skill.flavorText,
  }));

  return {
    character,
    progress: {
      level: 1,
      exp: 0,
      skillSlots: 1,
      passiveSlots: 0,
      hpMultiplier: 1.0,
      energyMultiplier: 1.0,
    },
    combat: null,
    gold: constants.startingGold,
    mapPosition: { layer: 0, nodeIndex: -1 },
    currentArea: 'forest',
    chosenBlessings: [],
    activeEvent: null,
    phase: 'exploration',
    message: '冒险开始！选择你的第一个目标。',
  };
}

// —— 地图导航 ——

export function getCurrentNode(state: RunState): MapNode | null {
  const map = getMapForArea(state.currentArea);
  const { layer, nodeIndex } = state.mapPosition;

  if (layer < map.layers.length) {
    const layerNodes = map.layers[layer].nodes;
    return nodeIndex >= 0 && nodeIndex < layerNodes.length
      ? layerNodes[nodeIndex]
      : null;
  }

  // 最后一层 -> Boss
  if (layer === map.layers.length) {
    return map.boss;
  }

  return null;
}

export function getAvailableNodes(state: RunState): MapNode[] {
  const map = getMapForArea(state.currentArea);
  const { layer } = state.mapPosition;

  if (layer < map.layers.length) {
    return map.layers[layer].nodes;
  }

  return layer === map.layers.length ? [map.boss] : [];
}

export function enterNode(state: RunState, nodeIndex: number): RunState {
  const map = getMapForArea(state.currentArea);
  const { layer } = state.mapPosition;

  if (layer >= map.layers.length) {
    return { ...state, message: '没有更多节点了。' };
  }

  const node = map.layers[layer].nodes[nodeIndex];
  if (!node) {
    return { ...state, message: '无效的节点。' };
  }

  eventBus.emit('node:enter', { node: node.id, layer });

  let newState: RunState = {
    ...state,
    mapPosition: { layer, nodeIndex },
  };

  switch (node.type) {
    case 'battle':
    case 'elite':
    case 'boss': {
      const enemyIds = node.enemies ?? [];
      const enemies = enemyIds.map((id) => {
        const config = getEnemyById(id);
        return config ? createEnemyInstance(config) : null;
      }).filter(Boolean) as EnemyInstance[];

      if (enemies.length > 0) {
        const firstEnemy = enemies[0];
        const combat: CombatState = {
          playerHp: Math.round(state.character.baseHp * state.progress.hpMultiplier),
          playerMaxHp: Math.round(state.character.baseHp * state.progress.hpMultiplier),
          playerEnergy: state.character.baseEnergy,
          playerMaxEnergy: Math.round(state.character.baseEnergy * state.progress.energyMultiplier),
          playerArmor: 0,
          enemy: firstEnemy,
          hand: [],
          deck: [],
          discard: [],
          exhausted: [],
          blessings: [],
          turnNumber: 0,
          playerStatusEffects: [],
        };

        newState = {
          ...newState,
          combat,
          phase: 'combat',
          message: `遭遇了 ${firstEnemy.name}！`,
        };
      }
      break;
    }

    case 'shop':
      newState = {
        ...newState,
        phase: 'shop',
        message: '欢迎光临！看看有什么需要的吗？',
      };
      break;

    case 'event': {
      const areaEvents = getEventsForArea(state.currentArea);
      const randomEvent = areaEvents[Math.floor(Math.random() * areaEvents.length)];
      if (randomEvent) {
        newState = {
          ...newState,
          activeEvent: randomEvent,
          phase: 'event',
          message: randomEvent.description,
        };
      }
      break;
    }

    case 'rest':
      newState = {
        ...newState,
        phase: 'rest',
        message: '你找到一个安全的地方休息。',
      };
      break;

    case 'reward': {
      // 随机奖励卡
      const rewardPool = allSkills.filter((s) => s.rarity === 'white' || s.rarity === 'green');
      const choices = rewardPool
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      newState = {
        ...newState,
        phase: 'reward',
        message: '你发现了一些有价值的技能卡！',
      };
      break;
    }

    case 'skill_altar':
      newState = {
        ...newState,
        phase: 'event',
        activeEvent: allEvents.find((e) => e.id === 'universal_altar') ?? null,
        message: '一座散发着神秘能量的祭坛出现在你面前。',
      };
      break;

    case 'burn_altar':
      newState = {
        ...newState,
        message: '焚卡炉：弃掉卡牌换取强力Buff。',
      };
      break;
  }

  return newState;
}

export function advanceToNextLayer(state: RunState): RunState {
  const map = getMapForArea(state.currentArea);
  const nextLayer = state.mapPosition.layer + 1;

  if (nextLayer > map.layers.length) {
    // 通关当前区域
    eventBus.emit('area:complete', { areaId: state.currentArea });
    return {
      ...state,
      phase: 'victory',
      message: `你成功通过了 ${state.currentArea}！`,
    };
  }

  return {
    ...state,
    mapPosition: { layer: nextLayer, nodeIndex: -1 },
    phase: 'exploration',
    message: '你继续前行，前方有多条路可以选择。',
  };
}

// —— 战斗流程 ——

export function playSkillCard(state: RunState, skillCardId: string): RunState {
  if (state.phase !== 'combat' || !state.combat) {
    return { ...state, message: '现在不能出牌。' };
  }

  const card = state.combat.hand.find((c) => c.id === skillCardId);
  if (!card) {
    return { ...state, message: '这张卡不在手牌中。' };
  }

  if (card.cost > state.combat.playerEnergy) {
    return { ...state, message: '能量不足！' };
  }

  const action = {
    card,
    targetId: state.combat.enemy.id,
    blessingActive: state.combat.blessings.length > 0,
  };

  const { result, newState: combatAfterAction } = executeBattleAction(action, state.combat);

  const nextState: RunState = {
    ...state,
    combat: combatAfterAction,
    message: result.messages.join(' '),
  };

  // 击败敌人
  if (result.enemyDefeated) {
    const expGain = state.combat.enemy.rewards.exp;
    const goldGain = state.combat.enemy.rewards.gold;

    nextState.progress.exp += expGain;
    nextState.gold += goldGain;
    nextState.phase = 'exploration';
    nextState.combat = null;
    nextState.message = `胜利！获得 ${expGain} 经验和 ${goldGain} 金币。`;
  }

  return nextState;
}

export function endCombatTurn(state: RunState): RunState {
  if (state.phase !== 'combat' || !state.combat) {
    return state;
  }

  const { state: combatAfterEnd, enemyDamage, messages } = endTurn(state.combat);

  const nextState: RunState = {
    ...state,
    combat: combatAfterEnd,
    message: messages.join(' '),
  };

  if (combatAfterEnd.playerHp <= 0) {
    return {
      ...nextState,
      phase: 'defeat',
      combat: null,
      message: '你被击败了…冒险到此结束。',
    };
  }

  // 抽牌
  const drawCount = Math.min(
    constants.baseHandSize,
    constants.maxHandSize - combatAfterEnd.hand.length,
  );
  const deck = [...combatAfterEnd.deck];
  const hand = [...combatAfterEnd.hand];
  for (let i = 0; i < drawCount; i++) {
    if (deck.length === 0) {
      // 洗牌
      deck.push(...combatAfterEnd.discard);
      // 简单洗牌
      deck.sort(() => Math.random() - 0.5);
    }
    const drawn = deck.shift();
    if (drawn) hand.push(drawn);
  }

  nextState.combat = {
    ...combatAfterEnd,
    deck,
    hand,
    discard: [],
  };

  return nextState;
}

// —— 休息 ——

export function restHeal(state: RunState): RunState {
  if (state.phase !== 'rest') {
    return state;
  }

  const healAmount = Math.round(
    state.character.baseHp * state.progress.hpMultiplier * 0.3,
  );

  // 同时选择祝福
  const blessingChoices = getRandomBlessings(3);

  return {
    ...state,
    phase: 'rest',
    combat: state.combat
      ? {
          ...state.combat,
          playerHp: Math.min(state.combat.playerMaxHp, state.combat.playerHp + healAmount),
        }
      : null,
    message: `休息完毕，回复了 ${healAmount} 点生命。选择一个祝福。`,
  };
}

export function chooseBlessing(state: RunState, blessingId: string): RunState {
  const blessing = allBlessings.find((b) => b.id === blessingId);
  if (!blessing) {
    return state;
  }

  return {
    ...state,
    chosenBlessings: [...state.chosenBlessings, blessing],
    phase: 'exploration',
    message: `获得了祝福：${blessing.name}`,
  };
}

// —— 全局进度 ——

const UNLOCK_KEY = 'card-quest-unlocks';

export function getGlobalUnlocks(): GlobalUnlocks {
  try {
    const raw = window.localStorage.getItem(UNLOCK_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }

  return {
    unlockedCharacters: ['ironwall', 'shadowblade', 'lifesage', 'taichimonk', 'rangermerchant', 'holylight'],
    unlockedBlessings: [],
    maxLevel: 1,
    achievements: [],
    totalRuns: 0,
    totalVictories: 0,
  };
}

export function saveGlobalUnlocks(unlocks: GlobalUnlocks): void {
  window.localStorage.setItem(UNLOCK_KEY, JSON.stringify(unlocks));
}

export function recordRunEnd(victory: boolean): void {
  const unlocks = getGlobalUnlocks();
  unlocks.totalRuns += 1;
  if (victory) unlocks.totalVictories += 1;
  saveGlobalUnlocks(unlocks);
}
