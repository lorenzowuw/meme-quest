# 《勇者大冒险》美术流水线总览

> 遵循 game-art-gen 角色动画流水线（Layer 0→1→2→anchor→tscn），
> 结合火柴人美术特点，适配卡牌游戏的批量生产需求。

## 流水线概览

```
Layer 0: 全局风格档案（全局只做一次）
  → assets/design/style_guide.png

Layer 1: 角色设计档案（每个角色做一次）
  → assets/design/units/{char}_sheet.png

Layer 2: 角色动画/卡面图生成（raw → 抠图 → 切图）
  → assets/raw/{char}_{action}_green_raw.png
  → assets/units/{char}_{action}.png

Layer 3: 卡牌边框/UI/场景（模板化批量生成）
  → assets/cards/  / assets/ui/  / assets/scenes/
```

## 工具链

```bash
# 图片生成（文生图/图生图）
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model nano-banana-2 --size 1024x1024 \
  --reference <style_guide> \
  --prompt "..." \
  --output assets/raw/{name}.png

# 切图 + 去背 + 基线对齐
python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  --chroma-key green --frames N \
  --keep-largest-component --component-min-pixels 20 \
  --output-sheet assets/units/{name}.png

# 多 Sheet 统一帧尺寸
python .claude/skills/game-art-gen/scripts/unify-sheets.py \
  walk_clean.png:4 attack_clean.png:3 \
  --output-dir assets/units/ --padding 8 \
  --anchor center_bottom --normalize-height
```

## 资产分流检查

| 资产类型 | 方案 | 说明 |
|---------|------|------|
| 火柴人角色（站姿/动作） | AI生成 → chroma-key | 绿幕背景，后处理去背 |
| 卡牌边框（圆角矩形+纯色） | **代码渲染** | 引擎 StyleBox，不要 AI |
| 卡面插画（技能预览图） | AI生成 → 去背景 | 小尺寸，关键帧风格 |
| UI 按钮/面板 | **代码渲染** | 引擎内置样式 |
| 场景背景 | AI生成 | 宽幅构图，无 UI |
| 特效（VFX） | AI生成黑底 → luma-to-alpha | 纯黑背景，亮度=alpha |
| 费用/资源图标 | AI生成 → 切图 | 小图标，绿幕背景 |

## 参考图规范

- 每次生成必须提供参考图
- 参考图选取：2-3 张最佳
- 角色设计档案 → 后续动画帧的 reference
- 已验收的 walk raw → attack/skill 的 reference（防止风格漂移）
