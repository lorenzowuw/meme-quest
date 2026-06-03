# KICKOFF — 工程启动清单

> 基于 `game-brief.md` + `systems-index.md` + `milestone.md`
> 本文件输出"启动建议"，不直接操作引擎。制作人确认后，用 `game-vibe` skill 接手实际工程搭建。

---

## 1. 引擎与根节点建议

### 推荐方案：纯 Web 技术栈（HTML/CSS/JS）

| 维度 | 建议 |
|------|------|
| **技术栈** | 原生 HTML + CSS + JavaScript（ES Module）|
| **根节点** | `#app` 容器，全屏 1920×1080 |
| **UI框架** | 无框架，手写 DOM 操作或 Canvas 渲染 |
| **构建工具** | Vite（快速开发 + HMR）|
| **数据格式** | JSON 配置表 + localStorage 存档 |
| **状态管理** | 自定义 EventBus 模式 |

**选择理由**：
- 网页端目标平台，零安装
- 纯卡牌 UI，无 3D/物理需求
- MVP 规模小，框架增加复杂度
- EventBus + 状态管理器 替代框架状态方案

### 备选方案：Godot 4 导出 Web

| 维度 | 建议 |
|------|------|
| **引擎** | Godot 4.3+ 导出 HTML5 |
| **根节点** | Control 根节点，全屏 Layout |
| **UI 系统** | Godot Control 节点 + Theme |
| **数据格式** | Resource 文件 + JSON 配置 |

**选择理由**：
- 如果未来计划扩展到 Steam/移动端
- UI 动画系统更成熟
- 场景管理开箱即用

---

## 2. 场景/预制件规划

### 主场景结构

```
Board.tscn（探索主场景）
  ├── StatusPanel（左侧状态面板）
  │   ├── CharacterIcon
  │   ├── HPBar
  │   ├── StaminaBar
  │   ├── EquipmentSlots（3× 槽位）
  │   ├── DescriptionText
  │   └── ResourceRow（5× 资源图标+数值）
  ├── BoardArea（中央牌桌）
  │   ├── EncounterCard（遭遇目标牌）
  │   ├── DropTarget（卡牌放置区）
  │   └── AnimationLayer（结算动画）
  ├── HandArea（底部手牌区）
  │   └── Card（×5 手牌预制件）
  └── RightControls（右侧控件）
      ├── EndTurnButton
      ├── ActionCounter（0/1）
      └── ProgressIndicator（X/10）
```

### 叠加层场景

```
EventPopup.tscn（事件弹窗）
  ├── Overlay（半透明遮罩）
  ├── EventCard（弹窗主体）
  │   ├── TitleText
  │   ├── DescriptionText
  │   ├── OptionButtons（2-3 个）
  │   └── RewardDisplay
  └── CloseButton

RewardPopup.tscn（奖励弹窗）
  ├── Overlay
  ├── RewardCard
  │   ├── CardDisplay（获得卡牌展示）
  │   ├── OptionRow（多选一）
  │   └── ConfirmButton
  └──

Camp.tscn（营地场景）
  ├── CampBackground
  ├── HealButton（消耗食物恢复HP）
  ├── RepairButton（消耗木材修复装备）
  └── DepartButton（出发探索）
```

---

## 3. 全局服务配置

### 事件总线 / 全局状态管理

**启用判断**：系统数量 = 18 个（含 Presentation 层），>5 且有跨系统数据流 → **必须启用**

### 必须注册的全局服务

| 服务 | 职责 | 数据范围 |
|------|------|---------|
| EventBus | 系统间事件派发 | 全局单例 |
| GameState | 运行时状态对象 | 全局单例 |
| CardManager | 牌库/手牌管理 | 单例 |
| EncounterManager | 遭遇生成与结算 | 单例 |
| ResourceManager | 资源数值管理 | 单例 |
| TurnManager | 回合状态机 | 单例 |
| RunManager | Run 生命周期 | 单例 |

### 事件总线事件列表（M01）

| 事件名 | 触发方 | 监听方 |
|--------|--------|--------|
| `turn:draw` | TurnManager | CardManager, HandUI |
| `turn:action` | TurnManager | BoardUI, RightControls |
| `turn:end` | TurnManager | EncounterManager |
| `turn:advance` | TurnManager | StatusPanel |
| `card:play` | BoardUI | CardManager, EncounterManager |
| `card:discard` | CardManager | HandUI |
| `card:obtain` | RewardSystem | CardManager, HandUI |
| `resource:change` | ResourceManager | StatusPanel |
| `encounter:resolve` | EncounterManager | RewardSystem, ProgressIndicator |
| `encounter:fail` | EncounterManager | ResourceManager |
| `event:show` | EventSystem | EventPopup |
| `event:choose` | EventPopup | EventSystem |
| `reward:show` | RewardSystem | RewardPopup |
| `reward:choose` | RewardPopup | RewardSystem |
| `run:start` | RunManager | 所有系统 |
| `run:end` | RunManager | 所有系统 |
| `run:enter_camp` | RunManager | CampUI |
| `camp:heal` | CampUI | ResourceManager |
| `camp:repair` | CampUI | EquipmentSystem |

---

## 4. 数据层规划

### 适合 CSV/JSON 配置表的系统

| 数据文件 | 所属系统 | 说明 |
|---------|---------|------|
| `data/cards.json` | CardSystem | 所有卡牌定义（名称/类型/效果/数值/标签/稀有度） |
| `data/encounters.json` | EncounterSystem | 遭遇配置（区域/类型/条件/掉落池/标签） |
| `data/events.json` | EventSystem | 事件配置（文本/选项/条件/结果） |
| `data/rewards.json` | RewardSystem | 奖励池配置（可获得的卡牌/资源范围） |
| `data/equipment.json` | EquipmentSystem | 装备属性（攻击/防御/耐久/特效） |
| `data/camp_upgrades.json` | CampSystem | 营地升级配置（消耗/效果/等级） |
| `data/constants.json` | GameConfig | 全局数值常量 |

### 适合全局单例的系统

| 系统 | 理由 |
|------|------|
| EventBus | 通信中枢，必须唯一 |
| GameState | 运行时的全局真相源 |
| CardManager | 牌库和手牌的单一入口 |
| ResourceManager | 所有资源数值的单一控制器 |

### M01 数据初始化流程

```
1. 加载 constants.json → 设置全局数值
2. 加载 cards.json → CardManager 初始化牌库
3. 加载 encounters.json → EncounterManager 初始化遭遇池
4. 加载 events.json → EventSystem 初始化事件池
5. 加载 equipment.json → EquipmentSystem 初始化装备表
6. 加载 rewards.json → RewardSystem 初始化奖励池
7. ResourceManager 设置初始资源值
8. RunManager.start() → 开始第一轮探索
```

---

## 5. M01 最小验收路径

### 能运行 ✅
- 浏览器打开 index.html（或 `npm run dev`）
- 游戏加载显示主界面
- 所有 UI 元素正常渲染

### 核心循环可手动跑通 ✅

**完整测试路径：**

```
1. 游戏启动 → 显示主界面
2. 抽牌阶段 → 手牌区出现 3 张牌
3. 节点 1 遭遇显示（野狼）
4. 玩家拖拽"小刀"到遭遇牌
5. 标签匹配（近战→野兽）→ 成功结算
6. 野狼 HP 归零 → 掉落皮毛×1
7. 节点推进到 2/10
8. 抽新牌
9. 节点 2 采集（树木）
10. 拖拽"石斧" → 获得木材×2
11. 重复直到 10/10
12. 到达最终节点 → 战斗胜利
13. 进入营地场景
14. 消耗食物治疗恢复 HP
15. 点击出发 → 重置探索
```

### 边界情况

| 场景 | 预期行为 |
|------|---------|
| HP 归零 | Run 结束，返回营地 |
| 手牌打空 | 自动弃牌堆洗回牌库 |
| 装备耐久归零 | 装备损坏（显示 BROKEN），属性失效 |
| 资源不足 | 按钮置灰/提示资源不足 |
| 所有节点完成 | 进入营地 |
