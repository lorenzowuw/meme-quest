// ============================================================
// 《勇者大冒险》- 核心类型定义
// 数据驱动：所有角色/卡牌/敌人/地图为 JSON 配置
// ============================================================

// —— 稀有度体系 ——
export type RarityColor = 'white' | 'green' | 'blue' | 'purple' | 'orange' | 'red';

export const RARITY_ORDER: Record<RarityColor, number> = {
  white: 0,
  green: 1,
  blue: 2,
  purple: 3,
  orange: 4,
  red: 5,
};

export const RARITY_MULTIPLIER: Record<RarityColor, number> = {
  white: 1.0,
  green: 1.4,
  blue: 1.8,
  purple: 2.3,
  orange: 3.0,
  red: 4.0,
};

// —— 角色系统 ——
export type CharacterClass =
  | 'ironwall'       // 铁壁守卫
  | 'shadowblade'    // 影刃刺客
  | 'lifesage'       // 生命贤者
  | 'taichimonk'     // 太极武僧
  | 'rangermerchant' // 游侠商人
  | 'holylight'      // 圣光战士
  | 'wealthmerchant' // 财富商人
  | 'undeadpriest'   // 亡灵祭司
  | 'armorbreaker'   // 破甲战士
  | 'elementmage'    // 元素法师
  | 'omnisage'       // 全能贤者
  | 'combatmaster'   // 格斗大师
  | 'frostpriest'    // 冰霜祭司
  | 'thornguardian'; // 荆棘守卫

export type RoleTag = 'tank' | 'damage' | 'healer' | 'support' | 'economy' | 'control';

export interface CharacterConfig {
  id: CharacterClass;
  name: string;
  title: string;
  role: RoleTag[];
  baseHp: number;
  baseEnergy: number;
  description: string;
  passiveName: string;
  passiveDescription: string;
  unlockCondition: 'starter' | 'boss1' | 'boss2' | 'boss3';
  mainColor: string;
}

// —— 技能卡牌系统 ——
export type SkillType = 'attack' | 'defense' | 'heal' | 'buff' | 'debuff' | 'economy' | 'special';

export interface SkillEffect {
  damage?: number;
  heal?: number;
  armor?: number;
  drawCards?: number;
  energyGain?: number;
  applyStatus?: StatusEffect;
  damageMultiplier?: number;
  goldCost?: number;
  goldGain?: number;
}

export interface StatusEffect {
  type: 'burn' | 'poison' | 'fragile' | 'weak' | 'armor' | 'agile' | 'taunt' | 'stun';
  value: number;
  duration: number;
}

export interface SkillCard {
  id: string;
  name: string;
  tier: number;
  rarity: RarityColor;
  cost: number;
  type: SkillType;
  effect: SkillEffect;
  description: string;
  upgradeTo: string | null;
  characterBind: CharacterClass;
  flavorText: string;
}

// —— 敌人系统 ——
export type EnemyTier = 'normal' | 'elite' | 'boss';

export interface EnemyIntent {
  type: 'attack' | 'defense' | 'buff' | 'debuff' | 'summon';
  value: number;
  description: string;
}

export interface EnemyConfig {
  id: string;
  name: string;
  tier: EnemyTier;
  hp: number;
  energy: number;
  description: string;
  intents: EnemyIntent[];       // 行为循环
  phaseThreshold?: number;       // 阶段转换血量百分比
  phaseIntents?: EnemyIntent[];  // 第二阶段行为
  rewards: {
    exp: number;
    gold: number;
    cardRarity: RarityColor;
  };
  area: AreaId;
}

// —— 区域/地图系统 ——
export type AreaId =
  | 'forest'
  | 'ruins'
  | 'flame'
  | 'frost'
  | 'chaos';

export interface AreaConfig {
  id: AreaId;
  name: string;
  bossId: string;
  bossNumber: 1 | 2 | 3;
  minEnemyTier: EnemyTier;
  maxEnemyTier: EnemyTier;
}

export interface MapNode {
  type: 'battle' | 'elite' | 'boss' | 'shop' | 'event' | 'rest' | 'reward' | 'skill_altar' | 'burn_altar';
  id: string;
  label: string;
  enemies?: string[];
}

export interface MapLayer {
  nodes: MapNode[];
}

export interface MapConfig {
  id: string;
  areaId: AreaId;
  layers: MapLayer[];
  boss: MapNode;
}

// —— 事件系统 ——
export interface EventChoice {
  id: string;
  label: string;
  description: string;
  effects: {
    goldChange?: number;
    hpChange?: number;
    energyChange?: number;
    cardReward?: string;
    removeCard?: boolean;
  };
  outcomeText: string;
}

export interface GameEvent {
  id: string;
  title: string;
  description: string;
  choices: EventChoice[];
  areaId: AreaId;
}

// —— 祝福系统 ——
export interface Blessing {
  id: string;
  name: string;
  description: string;
  effect: SkillEffect;
  duration: 'battle' | 'run';
}

// —— 游戏运行时状态 ——
export interface CombatState {
  playerHp: number;
  playerMaxHp: number;
  playerEnergy: number;
  playerMaxEnergy: number;
  playerArmor: number;
  enemy: EnemyInstance;
  hand: SkillCard[];
  deck: SkillCard[];
  discard: SkillCard[];
  exhausted: SkillCard[];
  blessings: Blessing[];
  turnNumber: number;
  playerStatusEffects: AppliedStatusEffect[];
}

export interface EnemyInstance extends EnemyConfig {
  currentHp: number;
  currentEnergy: number;
  currentIntent: EnemyIntent;
  statusEffects: AppliedStatusEffect[];
}

export interface AppliedStatusEffect {
  type: StatusEffect['type'];
  value: number;
  remainingTurns: number;
}

export interface PlayerProgress {
  level: number;
  exp: number;
  skillSlots: number;
  passiveSlots: number;
  hpMultiplier: number;
  energyMultiplier: number;
}

export interface RunState {
  character: CharacterConfig;
  progress: PlayerProgress;
  combat: CombatState | null;
  gold: number;
  mapPosition: { layer: number; nodeIndex: number };
  currentArea: AreaId;
  chosenBlessings: Blessing[];
  activeEvent: GameEvent | null;
  phase: 'exploration' | 'combat' | 'reward' | 'event' | 'shop' | 'rest' | 'victory' | 'defeat';
  message: string;
}

// —— 全局解锁进度 ——
export interface GlobalUnlocks {
  unlockedCharacters: CharacterClass[];
  unlockedBlessings: string[];
  maxLevel: number;
  achievements: string[];
  totalRuns: number;
  totalVictories: number;
}

// —— 配置 ——
export interface GameConstants {
  baseHandSize: number;
  maxHandSize: number;
  baseEnergyPerTurn: number;
  maxEnergy: number;
  startingGold: number;
  shopPriceMultiplier: number;
  levelExpCurve: number[];
  levelBonuses: LevelBonus[];
}

export interface LevelBonus {
  hpBonus: number;
  energyBonus: number;
  unlocksSlot: boolean;
  skillUpgrade: boolean;
  passiveSlot: boolean;
}

// ============================================================
// 向后兼容类型（与原 gameSystems.ts / App.tsx 兼容）
// ============================================================

export type OldResourceKey =
  | 'hp'
  | 'maxHp'
  | 'stamina'
  | 'maxStamina'
  | 'food'
  | 'wood'
  | 'metal'
  | 'pelt'
  | 'herb'
  | 'bone'
  | 'parts'
  | 'poison'
  | 'silk';

export type OldResourceBag = Record<OldResourceKey, number>;
export type ResourceBag = OldResourceBag;
export type ResourceKey = OldResourceKey;

export type OldCardType = 'weapon' | 'tool' | 'consumable' | 'trap' | 'armor' | 'skill';
export type OldCardEffect = 'attack' | 'gather' | 'healHp' | 'healStamina' | 'special' | 'defense' | 'skipCombat' | 'scout';
export type OldRarity = 'common' | 'rare' | 'epic' | 'legendary';

export interface CardDefinition {
  id: string;
  name: string;
  type: OldCardType;
  effect: OldCardEffect;
  value: number;
  description: string;
  tags: string[];
  rarity: OldRarity;
  starter: boolean;
  icon: string;
}

export interface CardInstance extends CardDefinition {
  instanceId: string;
}

export type OldEncounterType = 'combat' | 'gather';

export interface EncounterDefinition {
  id: string;
  name: string;
  type: OldEncounterType;
  hp: number;
  attack: number;
  tags: string[];
  weaknessTags: string[];
  rewards: Partial<Record<OldResourceKey, number>>;
  description: string;
  icon: string;
}

export interface ActiveEncounter extends EncounterDefinition {
  currentHp: number;
  maxHp: number;
}

export interface EventOption {
  id: string;
  label: string;
  description: string;
  requires?: Partial<Record<OldResourceKey, number>>;
  resourceChanges: Partial<Record<OldResourceKey, number>>;
  cardRewards?: string[];
  message: string;
}

export interface StoryEvent {
  id: string;
  title: string;
  description: string;
  options: EventOption[];
}

export type OldEquipmentSlot = 'weapon' | 'armor' | 'tool';
export type OldEquipmentBonusType = 'attack' | 'defense' | 'gather';

export interface EquipmentItem {
  id: string;
  name: string;
  slot: OldEquipmentSlot;
  bonusType: OldEquipmentBonusType;
  bonus: number;
  durability: number;
  description: string;
}

export interface EquippedItem extends EquipmentItem {
  currentDurability: number;
}

export type EquipmentState = Record<OldEquipmentSlot, EquippedItem | null>;
export type OldTurnPhase = 'draw' | 'action' | 'end' | 'advance';
export type OldScene = 'board' | 'camp';

export interface GameMessage {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'danger';
}

export interface GameState {
  scene: OldScene;
  resources: OldResourceBag;
  equipment: EquipmentState;
  deck: CardInstance[];
  hand: CardInstance[];
  discard: CardInstance[];
  exhausted: CardInstance[];
  currentEncounter: ActiveEncounter | null;
  pendingEvent: StoryEvent | null;
  rewardChoices: CardDefinition[];
  phase: OldTurnPhase;
  actionsLeft: number;
  progress: number;
  runNumber: number;
  nextNodePreview: string | null;
  message: GameMessage;
}

export interface ConstantsConfig {
  areaName: string;
  maxProgress: number;
  drawCount: number;
  maxHandSize: number;
  actionsPerTurn: number;
  initialResources: OldResourceBag;
  camp: {
    healFoodCost: number;
    healAmount: number;
    repairWoodCost: number;
    repairAmount: number;
  };
}

export interface SaveData {
  version: 1;
  savedAt: string;
  state: GameState;
}
