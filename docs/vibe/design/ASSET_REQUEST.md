# ASSET REQUEST — M01 最小资产清单

> 生成目标：M01 里程碑"首个可玩版本"
> 生成工具：game-art-gen（AI 美术资产生成）

---

## M01 资产总览

| 类别 | 数量 | 优先级 |
|------|------|--------|
| UI 元素 | 15 | P0 |
| 卡牌（初始牌组）| 6 | P0 |
| 卡牌（扩充池）| 7 | P1 |
| 遭遇/敌人 | 10 | P0 |
| 场景背景 | 2 | P0 |
| 图标 | 7 | P0 |

---

## UI 元素

### UI-01: 结束回合按钮
- **用途**：右侧主操作按钮
- **推荐生成模式**：文生图 → 切图
- **Prompt 关键词**：rounded rectangle button, beige background, brown border, pixel art style, "END TURN" text, game UI element, flat design, 120x40px
- **技术规格**：120×40px，不透明
- **所属 milestone**：M01

### UI-02: 卡牌边框（普通）
- **用途**：普通卡牌外框
- **推荐生成模式**：文生图
- **Prompt 关键词**：card frame, gray border #BDC3C7, rounded corners, paper texture, empty center for content, trading card style, 90x126px
- **技术规格**：90×126px，透明背景，九宫格切片
- **所属 milestone**：M01

### UI-03: 卡牌边框（稀有）
- **用途**：稀有卡牌外框
- **Prompt 关键词**：card frame, blue border #3498DB, glowing edges, rounded corners, empty center, 90x126px
- **技术规格**：90×126px，透明背景
- **所属 milestone**：M01

### UI-04: 卡牌边框（史诗）
- **用途**：史诗卡牌外框
- **Prompt 关键词**：card frame, purple border #9B59B6, magical glow, ornate corners, empty center, 90x126px
- **技术规格**：90×126px，透明背景
- **所属 milestone**：M01

### UI-05: 卡牌边框（传说）
- **用途**：传说卡牌外框
- **Prompt 关键词**：card frame, golden border #F39C12, radiant glow, ornate corners, empty center, 90x126px
- **技术规格**：90×126px，透明背景
- **所属 milestone**：M01

### UI-06: HP 图标
- **用途**：状态面板生命值指示
- **推荐生成模式**：文生图
- **Prompt 关键词**：heart icon, simple flat design, red #C0392B, game UI, 24x24px, pixel art
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

### UI-07: 体力图标
- **用途**：状态面板体力指示
- **Prompt 关键词**：lightning bolt or running figure icon, simple flat design, blue #2980B9, game UI, 24x24px
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

### UI-08: 面板背景
- **用途**：左侧状态面板底图
- **Prompt 关键词**：game UI panel background, dark wood texture, rectangular, rounded corners, 280px wide, warm brown tones
- **技术规格**：280×900px，不透明
- **所属 milestone**：M01

### UI-09: 牌桌背景
- **用途**：中央游戏区域背景
- **推荐生成模式**：文生图
- **Prompt 关键词**：wooden table texture, plank surface, warm brown, slightly dark edges, vignette, game background, 1520x1080px
- **技术规格**：1520×1080px，不透明
- **所属 milestone**：M01

### UI-10: 营地背景
- **用途**：营地场景背景
- **Prompt 关键词**：campfire at night, simple flat illustration, tent silhouette, warm orange glow, stars, minimalist game background, 1920x1080px
- **技术规格**：1920×1080px，不透明
- **所属 milestone**：M01

---

## 初始牌组卡牌（P0）

### CARD-01: 小刀
- **用途**：初始武器牌，攻击+2，近战
- **推荐生成模式**：文生图 → chroma-key 去背
- **Prompt 关键词**：simple flat illustration of a hunting knife, blade, wooden handle, pixel art style, centered on transparent background, item card icon
- **技术规格**：60×60px（卡面图标），透明背景
- **所属 milestone**：M01

### CARD-02: 短弓
- **用途**：初始武器牌，攻击+1，远程
- **Prompt 关键词**：simple flat illustration of a short bow, curved wood, bowstring, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-03: 石斧
- **用途**：初始工具牌，采集+2，砍伐
- **Prompt 关键词**：simple flat stone axe, wooden handle, stone head, primitive tool, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-04: 铁镐
- **用途**：初始工具牌，采集+1，挖掘
- **Prompt 关键词**：simple flat iron pickaxe, wooden handle, metal tip, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-05: 草药包
- **用途**：初始消耗品，恢复HP+5
- **Prompt 关键词**：simple flat herb bundle, green leaves tied with string, medicinal herbs, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-06: 干粮
- **用途**：初始消耗品，恢复体力+3
- **Prompt 关键词**：simple flat dried food ration, bread, wrapped in cloth, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

---

## 扩充卡牌（P1）

### CARD-07: 火把
- **用途**：工具牌，照明/驱赶
- **Prompt 关键词**：simple flat torch, wooden stick with fire flame, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-08: 捕兽夹
- **用途**：陷阱牌，对野兽+3
- **Prompt 关键词**：simple flat bear trap, iron jaws, teeth, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-09: 治疗绷带
- **用途**：消耗品，恢复HP+8
- **Prompt 关键词**：simple flat bandage roll, white gauze, medical wrap, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-10: 皮甲
- **用途**：护具，防御+1
- **Prompt 关键词**：simple flat leather armor vest, brown, stitched, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-11: 骨刀
- **用途**：武器牌，攻击+3
- **Prompt 关键词**：simple flat bone knife, white bone blade, sharp, primitive, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-12: 疾跑
- **用途**：技能牌，跳过战斗
- **Prompt 关键词**：simple flat running figure icon, speed lines, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

### CARD-13: 侦察
- **用途**：技能牌，预览下一节点
- **Prompt 关键词**：simple flat eye with spyglass icon, scouting, pixel art style, centered on transparent background
- **技术规格**：60×60px，透明背景
- **所属 milestone**：M01

---

## 遭遇/敌人（P0）

### ENC-01: 野狼
- **用途**：战斗遭遇，普通敌人
- **推荐生成模式**：文生图 → chroma-key 去背
- **Prompt 关键词**：simple flat grey wolf, standing side view, aggressive posture, pixel art style, game enemy, centered
- **技术规格**：120×168px（遭遇牌全尺寸），透明背景
- **所属 milestone**：M01

### ENC-02: 野猪
- **用途**：战斗遭遇，普通敌人
- **Prompt 关键词**：simple flat wild boar, brown, tusks, aggressive, pixel art style, game enemy, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-03: 毒蛇
- **用途**：战斗遭遇，普通敌人
- **Prompt 关键词**：simple flat green snake, coiled, fangs, pixel art style, game enemy, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-04: 巨熊
- **用途**：战斗遭遇，精英敌人
- **Prompt 关键词**：simple flat large brown bear, standing, massive, roaring, pixel art style, game enemy, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-05: 哥布林
- **用途**：战斗遭遇，普通敌人
- **Prompt 关键词**：simple flat goblin, green skin, small, holding weapon, pixel art style, game enemy, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-06: 巨型蜘蛛
- **用途**：战斗遭遇，普通敌人
- **Prompt 关键词**：simple flat giant spider, black, eight legs, pixel art style, game enemy, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-07: 树木
- **用途**：采集遭遇，资源点
- **Prompt 关键词**：simple flat large tree, green foliage, brown trunk, pixel art style, resource node, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-08: 矿脉
- **用途**：采集遭遇，资源点
- **Prompt 关键词**：simple flat rock/ore deposit, grey stone with glowing crystals, pixel art style, resource node, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-09: 药草丛
- **用途**：采集遭遇，资源点
- **Prompt 关键词**：simple flat green herbs growing, leafy plants, pixel art style, resource node, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

### ENC-10: 猎物尸体
- **用途**：采集遭遇，资源点
- **Prompt 关键词**：simple flat animal carcass, bones, remains, pixel art style, resource node, centered
- **技术规格**：120×168px，透明背景
- **所属 milestone**：M01

---

## 资源图标（P0）

### ICON-01: 木材图标
- **用途**：资源显示
- **Prompt 关键词**：simple wood log icon, brown, flat, 24x24px, pixel art, game ui resource icon
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

### ICON-02: 金属图标
- **用途**：资源显示
- **Prompt 关键词**：simple metal ingot icon, grey, flat, 24x24px, pixel art, game ui resource icon
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

### ICON-03: 食物图标
- **用途**：资源显示
- **Prompt 关键词**：simple food/drumstick icon, orange, flat, 24x24px, pixel art, game ui resource icon
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

### ICON-04: 皮毛图标
- **用途**：资源显示
- **Prompt 关键词**：simple animal pelt/fur icon, brown, flat, 24x24px, pixel art, game ui resource icon
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

### ICON-05: 草药图标
- **用途**：资源显示
- **Prompt 关键词**：simple green leaf/herb icon, flat, 24x24px, pixel art, game ui resource icon
- **技术规格**：24×24px，透明背景
- **所属 milestone**：M01

---

## 优先级与依赖

```
P0（M01 阻塞项，必须先完成）：
  UI-01 ~ UI-09  —— 界面框架
  CARD-01 ~ CARD-06 —— 初始牌组
  ENC-01 ~ ENC-10 —— 所有遭遇
  ICON-01 ~ ICON-05 —— 资源图标

P1（M01 非阻塞，可后补）：
  UI-10（营地背景）
  CARD-07 ~ CARD-13（扩充卡牌）
```
