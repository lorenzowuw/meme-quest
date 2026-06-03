# 卡牌美术资产生成

## 卡牌结构分层

```
┌──────────────────────────┐
│  ⚡ 3                    │  ← 左上角：费用标识（代码渲染）
│  ┌────────────────────┐  │
│  │                    │  │
│  │   卡面插画          │  │  ← AI 生成火柴人动作预览
│  │   (stick figure     │  │
│  │   关键帧)           │  │
│  │                    │  │
│  └────────────────────┘  │
│  连环掌                  │  ← 技能名（代码渲染，手写字体）
│  造成 3 点伤害           │  ← 效果说明（代码渲染）
│  ────────────────────    │
│  以柔克刚，四两拨千斤     │  ← 背景描述（代码渲染，小字）
│                      │  │
└──────────────────────────┘
     ↑ 边框颜色由稀有度决定（代码渲染）
```

## 卡面插画生成（每张技能卡 1 帧）

卡面图 = 火柴人施展该技能的关键帧。每张技能卡独立生成。

### 模板

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/units/{角色设计档案}.png \
  --model nano-banana-2 --size 512x512 \
  --prompt "One stick figure [角色名] performing [动作描述].
    Same [外观特征] as reference: [关键特征].
    Single frame, action pose, dynamic motion lines showing [技能效果].
    Character fills 80 percent of frame.
    SOLID PURE GREEN #00FF00 BACKGROUND. no text, no decorations." \
  --output assets/raw/card_{card_id}_green_raw.png
```

### 全技能卡卡面生成

| 卡牌 ID | 角色 | 动作描述 | 效果视觉 |
|---------|------|---------|---------|
| ironwall_shield | 铁壁守卫 | raising shield in front of body | shield glowing with protective energy |
| shadowblade_strike | 影刃刺客 | lunging forward with both daggers | slashing motion lines |
| lifesage_heal | 生命贤者 | holding staff forward, green glow emanating | green healing waves |
| taichimonk_palm | 太极武僧 | pushing palms forward in a forceful strike | shockwave ripples |
| rangermerchant_bounty | 游侠商人 | throwing gold coins toward target | coin trails |
| holylight_cleave | 圣光战士 | swinging longsword in a wide arc | golden light trail |
| wealthmerchant_trade | 财富商人 | exchanging coins for energy glow | resource conversion sparkles |
| undeadpriest_summon | 亡灵祭司 | coffin opening, ghostly spirit emerging | blue spectral mist |
| armorbreaker_smash | 破甲战士 | raising war hammer high, bringing down | impact cracks |
| elementmage_fire | 元素法师 | thrusting staff forward with fire burst | fire explosion |
| omnisage_bless | 全能贤者 | open book glowing, light radiating | wisdom light rays |
| combatmaster_combo | 格斗大师 | rapid punch sequence with afterimage | multiple fist lines |
| frostpriest_freeze | 冰霜祭司 | staff pointed, ice shards flying forward | ice crystal shards |
| thornguardian_thorn | 荆棘守卫 | vines lashing outward from shield | thorny vine whips |

### 去背

```bash
python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  assets/raw/card_{card_id}_green_raw.png \
  --chroma-key green --frames 1 \
  --keep-largest-component \
  --output-sheet assets/cards/illustrations/{card_id}.png
```

## 稀有度颜色规范

| 稀有度 | 边框色 | RGB |
|--------|--------|-----|
| 白（普通） | `#CCCCCC` | 204,204,204 |
| 绿（优秀） | `#2ECC71` | 46,204,113 |
| 蓝（精良） | `#3498DB` | 52,152,219 |
| 紫（史诗） | `#9B59B6` | 155,89,182 |
| 橙（传说） | `#E67E22` | 230,126,34 |
| 红（神话） | `#E74C3C` | 231,76,60 |

> 稀有度边框由**代码渲染**，使用引擎的 StyleBox 或九宫格纹理。
> 不需要为每张卡独立生成边框图。
