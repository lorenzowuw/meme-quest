# 全局风格档案 — Layer 0

> 定义整个游戏的美术风格，所有后续资产生成以此为锚点。

## 风格定位

| 维度 | 描述 |
|------|------|
| 美术风格 | 极简火柴人（Stick Figure）+ 平涂卡通 |
| 角色比例 | 2-4 头身，头稍大以增强识别 |
| 描边 | 2-3px 黑色轮廓线 |
| 着色 | 平涂（Flat shading），无渐变 |
| 配色 | 黑白线稿为主 + 1-2 种角色主题色点缀 |
| 背景 | 浅色（草稿纸/羊皮纸质感） |
| 整体感觉 | 会动的冒险涂鸦本 |

## 全局风格档案生成

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model gpt-image-2 --size 1024x1792 --timeout 600000 \
  --prompt "game art style guide sheet for a stick figure fantasy card RPG game.
    Shows: color palette (#FFFFFF white, #000000 black lineart, #4A90D9 blue, #E74C3C red, #2ECC71 green, #F1C40F yellow),
    character proportion guide (2-4 head chibi stick figure, round head, thin body, simple limbs),
    outline style (bold 2-3px black outline, clean vector-like edges),
    shading style (flat shading, solid colors, no gradients),
    example stick figure characters: a knight with shield, a mage with staff, an archer with bow.
    Clean white background, professional concept art style, game asset reference sheet." \
  --output assets/design/style_guide.png
```

## 后续生成的颜色参考

| 用途 | 十六进制 |
|------|---------|
| 线稿/轮廓 | `#1a1a1a` |
| 白色（高光/留白）| `#FFFFFF` |
| 铁壁守卫主题色 | `#4A90D9`（蓝） |
| 影刃刺客主题色 | `#8E44AD`（紫） |
| 生命贤者主题色 | `#2ECC71`（绿） |
| 太极武僧主题色 | `#E67E22`（橙） |
| 游侠商人主题色 | `#F1C40F`（黄） |
| 圣光战士主题色 | `#E74C3C`（红） |
| 敌人色调 | `#7F8C8D`（灰）暗色调 |
| UI 主色 | `#FFFDF5`（米白） |
| UI 强调色 | `#E74C3C`（红） |
