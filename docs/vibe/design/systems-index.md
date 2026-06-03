# Systems Index — 卡牌生存探索

> 基于 `game-brief.md` 的系统架构设计。
> 分类：Foundation / Core / Feature / Presentation / Meta

---

## 系统依赖总览

```
Foundation
  ├── EventBus (全局事件总线)
  └── SaveSystem
          │
          ▼
Core
  ├── TurnManager ──► CardSystem ──► EncounterSystem
  ├── ResourceSystem
  └── EquipmentSystem
          │
          ▼
Feature
  ├── EventSystem
  ├── RewardSystem
  ├── CampSystem
  └── ProgressionSystem
          │
          ▼
Presentation
  ├── BoardUI
  ├── HandUI
  ├── StatusPanel
  └── EventPopup
          │
          ▼
Meta
  └── RunManager
```

---

## Foundation（基础层）

### F1. EventBus（全局事件总线）

- **描述**：系统间通信的中枢，所有跨系统事件通过 EventBus 派发
- **依赖**：无
- **数据承载**：代码内定义的事件类型枚举
- **MVP 必须**：是
- **说明**：系统数量 >5 且有跨系统数据流，必须启用

### F2. SaveSystem（存档系统）

- **描述**：管理游戏存档（本地 localStorage/IndexedDB）
- **依赖**：EventBus（监听存档事件）
- **数据承载**：JSON 序列化存档
- **MVP 必须**：是
- **说明**：至少支持自动存档和手动读档

---

## Core（核心层）

### C1. TurnManager（回合管理器）

- **描述**：管理回合流程：抽牌阶段 → 行动阶段 → 结束阶段 → 敌方结算 → 节点推进
- **依赖**：EventBus
- **数据承载**：回合状态枚举（DRAW / ACTION / END / ENEMY / ADVANCE）
- **MVP 必须**：是
- **说明**：全局状态机，控制整个游戏循环

### C2. CardSystem（卡牌系统）

- **描述**：卡牌定义、生成、使用、流转（手牌/牌库/弃牌/消耗）
- **依赖**：TurnManager（回合流程中触发抽牌/结算）、ResourceSystem（卡牌消耗资源）
- **数据承载**：
  - `data/cards.csv` — 卡牌配置表（ID/名称/类型/效果/数值/稀有度/标签）
  - 运行时的牌库状态（JSON）
- **MVP 必须**：是
- **说明**：最核心的系统，所有玩法围绕卡牌展开

### C3. EncounterSystem（遭遇系统）

- **描述**：管理每个节点的遭遇生成、处理和结算
- **依赖**：CardSystem（出牌处理遭遇）、TurnManager（回合推进节点）
- **数据承载**：
  - `data/encounters.csv` — 遭遇配置表（区域/类型/条件/掉落池）
  - 区域遭遇池（JSON）
- **MVP 必须**：是
- **说明**：战斗/采集/事件三种节点类型的统一管理器

### C4. ResourceSystem（资源系统）

- **描述**：管理玩家持有的各类资源数值（HP、体力、木材、食物等）
- **依赖**：EventBus（资源变化时广播）
- **数据承载**：运行时资源状态对象（JSON）
- **MVP 必须**：是
- **说明**：单一真相源，所有其他系统通过 EventBus 查询/修改资源

### C5. EquipmentSystem（装备系统）

- **描述**：管理装备槽位、装备属性、耐久度
- **依赖**：CardSystem（部分卡牌可变为装备）、ResourceSystem（修复消耗资源）
- **数据承载**：
  - `data/equipment.csv` — 装备配置表（名称/类型/属性/耐久/特效）
  - 运行时装备状态（JSON）
- **MVP 必须**：是

---

## Feature（功能层）

### F1. EventSystem（事件系统）

- **描述**：管理文本叙事事件、选项分支、结果判定
- **依赖**：EncounterSystem（事件作为遭遇的一种类型触发）、ResourceSystem（选项消耗/获得资源）
- **数据承载**：
  - `data/events.csv` — 事件配置表（ID/文本/选项/条件/结果）
- **MVP 必须**：是
- **说明**：提供非战斗的叙事节点，增加游戏深度

### F2. RewardSystem（奖励系统）

- **描述**：管理战后/事件后的奖励发放、多选一弹窗、卡牌获得
- **依赖**：EventSystem（事件结果触发奖励）、CardSystem（奖励中包含卡牌）
- **数据承载**：`data/rewards.csv` — 奖励池配置表
- **MVP 必须**：是
- **说明**：构筑成长的核心驱动力

### F3. CampSystem（营地系统）

- **描述**：管理 Run 之间的营地界面：升级、修复、制作、治疗
- **依赖**：ResourceSystem（消耗资源升级/制作）、EquipmentSystem（修复装备）
- **数据承载**：
  - `data/camp_upgrades.csv` — 营地升级表
  - 营地等级状态（JSON）
- **MVP 必须**：是（简化版）

### F4. ProgressionSystem（进度系统）

- **描述**：管理区域解锁、新卡解锁、难度递进
- **依赖**：SaveSystem（持久化进度）
- **数据承载**：`data/progression.csv` — 解锁条件表
- **MVP 必须**：否（可在 MVP 后添加）

---

## Presentation（表现层）

### P1. BoardUI（牌桌界面）

- **描述**：中央游戏区域渲染：遭遇牌显示、卡牌拖拽交互、动画效果
- **依赖**：CardSystem、EncounterSystem
- **数据承载**：无（纯视图层，监听 EventBus）
- **MVP 必须**：是

### P2. HandUI（手牌界面）

- **描述**：底部手牌区域：手牌排列、选中高亮、拖拽、数量显示
- **依赖**：CardSystem
- **数据承载**：无（纯视图层）
- **MVP 必须**：是

### P3. StatusPanel（状态面板）

- **描述**：左侧角色状态面板：HP、体力、装备槽、资源列表
- **依赖**：ResourceSystem、EquipmentSystem
- **数据承载**：无（纯视图层，监听 EventBus 更新）
- **MVP 必须**：是

### P4. TurnControls（回合控件）

- **描述**：右侧回合控件：结束回合按钮、动作计数器、区域进度 X/10
- **依赖**：TurnManager
- **数据承载**：无（纯视图层）
- **MVP 必须**：是

### P5. EventPopup（事件弹窗）

- **描述**：事件/奖励弹窗 UI：文本说明、选项按钮、卡牌展示
- **依赖**：EventSystem、RewardSystem
- **数据承载**：无（纯视图层）
- **MVP 必须**：是

### P6. CampUI（营地界面）

- **描述**：营地场景 UI：升级选项、修复、治疗、制作面板
- **依赖**：CampSystem
- **数据承载**：无（纯视图层）
- **MVP 必须**：是（简化版）

---

## Meta（元层）

### M1. RunManager（局管理器）

- **描述**：管理单次 Run 的生命周期：开始→推进→结束（成功/失败）→结算
- **依赖**：所有 Core + Feature 系统
- **数据承载**：运行时 Run 状态对象（JSON）
- **MVP 必须**：是
- **说明**：控制游戏整体流程，在 Run 结束时调用 SaveSystem

### M2. GameConfig（游戏全局配置）

- **描述**：全局常量、难度参数、界面配置
- **依赖**：无
- **数据承载**：`data/constants.json` — 全局数值常量
- **MVP 必须**：是
- **说明**：所有可调数值集中管理，方便平衡性调整

---

## 数据承载汇总

| 数据文件 | 所属系统 | 用途 |
|---------|---------|------|
| `data/cards.csv` | CardSystem | 卡牌定义 |
| `data/encounters.csv` | EncounterSystem | 遭遇配置 |
| `data/equipment.csv` | EquipmentSystem | 装备定义 |
| `data/events.csv` | EventSystem | 事件配置 |
| `data/rewards.csv` | RewardSystem | 奖励池 |
| `data/camp_upgrades.csv` | CampSystem | 营地升级 |
| `data/progression.csv` | ProgressionSystem | 解锁进度 |
| `data/constants.json` | GameConfig | 全局常量 |

**单一真相源原则**：同一数据不出现在两个系统中。例如卡牌的攻击力只存在于 `cards.csv`，EquipmentSystem 引用 CardSystem 的卡牌 ID，不重复定义数值。

---

## 非 MVP 系统标注

以下系统/功能标记为 **非 MVP**（来自 brief 的 Out of Scope）：
- 多角色/职业选择 → ProgressionSystem 扩展
- Boss 战独立演出 → EncounterSystem 扩展
- 卡牌合成/升级 → CampSystem 扩展
- 排行榜/每日挑战 → Meta 层新增系统
- 联机/PVP → **不做**
