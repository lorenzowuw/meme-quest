# 特效（VFX）资产生成

> 特效使用纯黑背景 + `--luma-to-alpha` 提取亮度通道。
> 所有特效 → 禁止 chroma-key。

## 通用特效生成

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model nano-banana-2 --size 512x512 \
  --prompt "[特效描述] sprite sheet, [N] frames horizontal strip.
    Pure black #000000 background. centered in frame.
    Bright glowing effect, high contrast, no character, no ground shadow.
    [颜色] color scheme.
    Expanding then fading animation. SOLID PURE BLACK BACKGROUND." \
  --output assets/raw/vfx_{name}_black_raw.png
```

```bash
# 去黑底（luma-to-alpha）
python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  assets/raw/vfx_{name}_black_raw.png \
  --luma-to-alpha --frames N \
  --output-sheet assets/vfx/{name}.png
```

## 完整特效清单

### 攻击特效（3 帧横排）

| 特效名 | 描述 | 颜色 | 帧数 |
|--------|------|------|------|
| vfx_slash | 斩击弧线，快速利落的半月形刀光 | 白→淡蓝 | 3 |
| vfx_impact | 打击冲击波，圆形扩散波纹 | 白→橙 | 4 |
| vfx_fireburst | 火焰爆发，从小火球到大爆炸扩散 | 橙→红→黄 | 6 |
| vfx_iceshard | 冰锥飞射，尖刺形冰晶向前方射出 | 冰蓝→白 | 4 |
| vfx_lightning | 闪电击落，锯齿状电流从上方劈下 | 亮黄→白 | 5 |
| vfx_heal | 治愈光芒，柔和光粒从中心扩散 | 翠绿→白 | 4 |
| vfx_shield | 护盾展开，六边形能量罩浮现 | 蓝→透明白 | 4 |
| vfx_poison | 毒雾喷发，不透明气体弥散 | 紫→绿 | 5 |
| vfx_thorn | 藤蔓抽击，多根尖刺状藤蔓向前穿刺 | 棕→绿 | 3 |
| vfx_coin | 金币飞溅，多枚金币旋转散开 | 金黄 | 4 |
| vfx_ghost | 幽灵浮现，半透明灵体从下向上飘升 | 幽蓝→紫 | 5 |
| vfx_combo | 连击拳影，多道拳风残影叠加 | 白→橙 | 3 |

```bash
# 示例：斩击特效
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model nano-banana-2 --size 512x512 \
  --prompt "Slashing arc effect sprite sheet, 3 frames horizontal strip.
    Pure black #000000 background. Centered in frame.
    Bright white crescent slash arc with light blue edge, sweeping from upper right to lower left.
    High contrast, glowing, expanding then fading. No character, no ground shadow.
    SOLID PURE BLACK BACKGROUND." \
  --output assets/raw/vfx_slash_black_raw.png

python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  assets/raw/vfx_slash_black_raw.png \
  --luma-to-alpha --frames 3 \
  --output-sheet assets/vfx/slash.png

# 示例：火焰爆发
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model nano-banana-2 --size 512x512 \
  --prompt "Fire explosion effect sprite sheet, 6 frames horizontal strip.
    Pure black #000000 background. Centered in frame.
    Bright orange, yellow, red with white hot core. Small spark to large expanding fireball then dissipating.
    High contrast, bright glowing effect. No character, no ground shadow.
    SOLID PURE BLACK BACKGROUND." \
  --output assets/raw/vfx_fireburst_black_raw.png

python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  assets/raw/vfx_fireburst_black_raw.png \
  --luma-to-alpha --frames 6 \
  --output-sheet assets/vfx/fireburst.png
```
