# 场景背景资产生成

> 每个区域一张宽幅战斗背景图。使用 `game-scene-bg` slug 的 Prompt Schema。

## 区域背景一览

| 区域 | 主题 | 色调 | 元素 |
|------|------|------|------|
| 迷雾森林 | 幽暗神秘，古木参天 | 深绿+墨蓝 | 大树、雾气、藤蔓、蘑菇 |
| 古城遗迹 | 荒废文明，机关遍布 | 灰褐+苔绿 | 石柱、断壁、符文、青苔 |
| 烈焰之地 | 火山地狱，熔岩横流 | 红橙+暗灰 | 熔岩、火山、焦土、灰烬 |
| 冰封神殿 | 极寒之地，风雪肆虐 | 冰蓝+雪白 | 冰柱、雪地、冰晶、寒风 |
| 混沌深渊 | 终极禁区，法则混乱 | 深紫+黑红 | 扭曲空间、暗影、裂隙 |

## 生成命令（全部使用 gpt-image-2）

```bash
# 迷雾森林（Misty Forest）
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model gpt-image-2 --size 1792x1024 --timeout 600000 \
  --prompt "Misty forest battle background for stick figure fantasy card RPG, game background, no UI elements, no characters.
    Wide landscape composition with layered depth: foreground ancient tree roots, mid layer dense fog and giant mushrooms, background dark canopy with dim light rays piercing through.
    Color palette: deep forest green #1B4D3E, dark teal #2C3E50, mist gray #BDC3C7, bioluminescent blue #3498DB.
    Atmospheric depth, magical twilight mood, painterly style with flat shading hints.
    Game background suitable for card game, atmospheric and immersive." \
  --output assets/scenes/bg_forest.png

# 古城遗迹（Ancient Ruins）
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model gpt-image-2 --size 1792x1024 --timeout 600000 \
  --prompt "Ancient ruins battle background for stick figure fantasy card RPG, game background, no UI elements, no characters.
    Wide landscape composition: foreground fallen stone pillars with glowing runes, mid layer crumbling temple arches overgrown with moss, background hazy sky with floating dust particles.
    Color palette: weathered stone gray #7F8C8D, moss green #27AE60, faded gold #D4A857, sky blue #85C1E9.
    Ancient mysterious mood, flat cartoon style with painterly atmosphere.
    Game background suitable for card game combat." \
  --output assets/scenes/bg_ruins.png

# 烈焰之地（Flame Lands）
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model gpt-image-2 --size 1792x1024 --timeout 600000 \
  --prompt "Volcanic flame lands battle background for stick figure fantasy card RPG, game background, no UI elements, no characters.
    Wide landscape: foreground cracked volcanic rock with glowing lava streams, mid layer rivers of molten lava with fire geysers, background active volcano against ash-filled orange sky.
    Color palette: lava red #E74C3C, molten orange #E67E22, volcanic black #2C3E50, ash gray #95A5A6.
    Dramatic fiery mood, flat cartoon style with heat haze.
    Game background suitable for card game combat." \
  --output assets/scenes/bg_flame.png

# 冰封神殿（Frost Temple）
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model gpt-image-2 --size 1792x1024 --timeout 600000 \
  --prompt "Frozen temple battle background for stick figure fantasy card RPG, game background, no UI elements, no characters.
    Wide landscape: foreground jagged ice crystals and snow-covered stone steps, mid layer ancient frozen temple columns with frost patterns, background aurora borealis in dark blue sky.
    Color palette: ice blue #3498DB, snow white #ECF0F1, deep frost #1A5276, aurora green #2ECC71.
    Cold serene mood, flat cartoon style with icy atmosphere.
    Game background suitable for card game combat." \
  --output assets/scenes/bg_frost.png

# 混沌深渊（Chaos Abyss）
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --model gpt-image-2 --size 1792x1024 --timeout 600000 \
  --prompt "Chaos abyss battle background for stick figure fantasy card RPG, game background, no UI elements, no characters.
    Wide landscape: foreground twisted void-touched rocks with floating debris, mid layer dimensional rifts with purple energy crackling, background swirling dark vortex against blood-red sky.
    Color palette: void purple #6C3483, abyss black #1C1C1C, rift red #E74C3C, chaotic magenta #AF7AC5.
    Dark dramatic ominous mood, flat cartoon style with cosmic horror atmosphere.
    Game background suitable for final boss card game combat." \
  --output assets/scenes/bg_chaos.png
```
