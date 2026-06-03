# 角色美术资产生成 — Layer 1 & Layer 2

> 每个角色分两步：设计档案（L1）→ 动作帧（L2）。
> 后续所有动画帧必须引用已验收的 walk raw 以保持外观一致。

## 角色设计档案生成（L1）

每个角色执行一次，生成三视图风格的设定图。

### 通用 Prompt 模板

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, [角色名] [角色描述] for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Stick figure with [识别特征描述].
    Main color: [主题色].
    Bold black outline, flat shading, white background, professional character sheet layout." \
  --output assets/design/units/{角色id}_sheet.png
```

### 全部角色设计档案命令

<details>
<summary>点击展开全部 14 个角色的生成命令</summary>

#### 1. 铁壁守卫（Ironwall Guardian）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Ironwall Guardian for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Wide-shouldered stick figure holding a large rectangular tower shield.
    Wearing heavy plate armor outline, helmet with visor, standing firmly.
    Main color: steel blue #4A90D9. Bold black outline, flat shading, white background." \
  --output assets/design/units/ironwall_sheet.png
```

#### 2. 影刃刺客（Shadow Blade）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Shadow Blade assassin for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Slim and tall stick figure wearing a dark hooded cloak with a cowl hiding the face.
    Dual-wielding short daggers, one in each hand, crouched slightly.
    Main color: deep purple #8E44AD. Bold black outline, flat shading, white background." \
  --output assets/design/units/shadowblade_sheet.png
```

#### 3. 生命贤者（Life Sage）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Life Sage healer for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Tall stick figure in flowing long robes, holding a wooden staff with a green crystal on top.
    Gentle round face, warm expression, long beard.
    Main color: emerald green #2ECC71. Bold black outline, flat shading, white background." \
  --output assets/design/units/lifesage_sheet.png
```

#### 4. 太极武僧（Tai Chi Monk）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Tai Chi Monk for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Lean stick figure in loose martial arts training uniform, long hair tied back.
    Standing on one leg with arms in open palm ready stance.
    Main color: warm orange #E67E22. Bold black outline, flat shading, white background." \
  --output assets/design/units/taichimonk_sheet.png
```

#### 5. 游侠商人（Ranger Merchant）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Ranger Merchant for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Slim stick figure wearing a ranger's hooded cloak and a coin pouch on belt.
    Carrying a short bow on back, one hand holding a gold coin, light armor.
    Main color: golden yellow #F1C40F. Bold black outline, flat shading, white background." \
  --output assets/design/units/rangermerchant_sheet.png
```

#### 6. 圣光战士（Holy Light Warrior）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Holy Light Warrior for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Upright stick figure in gleaming plate armor with golden trim, holding a longsword pointed down.
    Glowing light effect lines around shoulders and sword.
    Main color: crimson red #E74C3C with gold accents. Bold black outline, flat shading, white background." \
  --output assets/design/units/holylight_sheet.png
```

#### 7. 财富商人（Wealth Merchant）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Wealth Merchant for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Slightly plump stick figure wearing a merchant's hat and vest, multiple gold coin pouches hanging from belt.
    Holding an abacus in one hand and counting coins with the other.
    Main color: gold #F1C40F with burgundy accents. Bold black outline, flat shading, white background." \
  --output assets/design/units/wealthmerchant_sheet.png
```

#### 8. 亡灵祭司（Undead Priest）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Undead Priest for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    A group of 4 mini stick figures in black robes carrying a rectangular coffin on their shoulders.
    Coffin has faint blue ghostly glow lines around it.
    Main color: dark gray with blue #3498DB ghost glow. Bold black outline, flat shading, white background." \
  --output assets/design/units/undeadpriest_sheet.png
```

#### 9. 破甲战士（Armor Breaker）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Armor Breaker warrior for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Burly rugged stick figure in heavy spiked armor, holding a massive war hammer over one shoulder.
    Visible scar line across one eye, broad shoulders.
    Main color: dark steel gray #7F8C8D with red #E74C3C accents. Bold black outline, flat shading, white background." \
  --output assets/design/units/armorbreaker_sheet.png
```

#### 10. 元素法师（Element Mage）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Element Mage for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Tall thin stick figure in flowing elemental robes with colored elemental motes floating around (red fire, blue water, yellow lightning).
    Holding a tall staff with a multi-colored crystal orb on top.
    Main color: deep purple #8E44AD with multi-colored elemental accents. Bold black outline, flat shading, white background." \
  --output assets/design/units/elementmage_sheet.png
```

#### 11. 全能贤者（Omni Sage）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Omni Sage for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Balanced build stick figure with long flowing white beard, wearing scholarly robes with a large book tucked under one arm.
    Mysterious gentle smile, one hand raised in a wise gesture.
    Main color: ivory white with gold #F1C40F trim. Bold black outline, flat shading, white background." \
  --output assets/design/units/omnisage_sheet.png
```

#### 12. 格斗大师（Combat Master）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Combat Master fighter for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Athletic stick figure with fighting wraps on hands and feet, wearing a sleeveless training vest.
    Dynamic fighting stance with fists raised, body coiled like a spring.
    Main color: fiery orange #E67E22 with white wraps. Bold black outline, flat shading, white background." \
  --output assets/design/units/combatmaster_sheet.png
```

#### 13. 冰霜祭司（Frost Priest）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Frost Priest for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Cool serene stick figure with long ice-blue hair, wearing pale blue priestly robes with frost patterns.
    Holding a crystal staff with floating ice crystals around the top, cold mist lines at feet.
    Main color: ice blue #3498DB with white frost accents. Bold black outline, flat shading, white background." \
  --output assets/design/units/frostpriest_sheet.png
```

#### 14. 荆棘守卫（Thorn Guardian）

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/style_guide.png \
  --model nano-banana-2 --size 1024x1024 \
  --prompt "character design sheet, Thorn Guardian tank for a stick figure fantasy card RPG.
    Shows: front view (facing right), idle pose, color callouts.
    Sturdy stick figure covered in vine-like thorn armor, with a large spiked wooden shield.
    Roots extending from feet into the ground, nature-themed protector look.
    Main color: forest green #27AE60 with brown wood #8B4513. Bold black outline, flat shading, white background." \
  --output assets/design/units/thornguardian_sheet.png
```

</details>

## 角色动作帧生成（L2）

卡牌游戏中角色动画需求有限，主要需要：
- **Idle**：站立待机（1 帧即可，用于卡面图）
- **Attack**：攻击动作（2-3 帧，用于技能释放动画）
- **Skill**：技能释放（2-3 帧，用于技能卡预览）

### Idle 卡面图（单帧）

对于卡牌游戏，每个角色只需要 1 帧高质量的 idle 站姿作为卡面图。

```bash
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference assets/design/units/{角色id}_sheet.png \
  --model nano-banana-2 --size 512x512 \
  --prompt "Create ONE stick figure [角色名], identical to reference design sheet.
    Full body idle stance, facing right, confident pose.
    Same [外观特征] as reference: [关键特征].
    Character fills 80 percent of frame.
    SOLID PURE GREEN #00FF00 BACKGROUND. no text, no grid lines, no guide lines." \
  --output assets/raw/{角色id}_idle_green_raw.png
```

```bash
# 去背
python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  assets/raw/{角色id}_idle_green_raw.png \
  --chroma-key green --frames 1 \
  --keep-largest-component \
  --output-sheet assets/units/portraits/{角色id}_idle.png
```

### Attack/Skill 动作（2-3 帧 Sprite Sheet）

后续动作必须只引用已验收的 idle raw（而不是设计档案），防止风格漂移。

```bash
# 第一步：从 idle raw 裁剪第 0 帧作为外观锚点
python -c "from PIL import Image; \
  img=Image.open('assets/raw/{角色id}_idle_green_raw.png'); \
  fw=img.size[0]; \
  img.crop((0,0,fw,img.size[1])).save('.tmp/{角色id}_frame0_ref.png')"

# 第二步：生成 attack 动作
node .claude/skills/game-art-gen/scripts/gen-image.js \
  --reference .tmp/{角色id}_frame0_ref.png \
  --reference assets/raw/{角色id}_idle_green_raw.png \
  --model nano-banana-2 --size 512x512 \
  --prompt "Generate ONE ROW with EXACTLY 3 [角色名], all IDENTICAL to the reference.
    3-frame attack action sprite sheet: wind up, strike, recovery.
    Same [外观特征] as reference: [关键特征].
    3 equal rectangular cells arranged horizontally in a single row.
    DO NOT create a second row. Each frame has at least 35 percent empty safe margin.
    NO magic effects, NO glow, NO sparkles, NO particles.
    Weapon stays NEAR-VERTICAL, does NOT extend horizontally.
    SOLID PURE GREEN #00FF00 BACKGROUND. no grid lines, no text." \
  --output assets/raw/{角色id}_attack_green_raw.png

# 第三步：去背 + 切图
python .claude/skills/game-art-gen/scripts/slice-sheet.py \
  assets/raw/{角色id}_attack_green_raw.png \
  --chroma-key green --frames 3 \
  --keep-largest-component --component-min-pixels 20 \
  --output-sheet assets/units/actions/{角色id}_attack.png
```

### 全部角色关键特征速查

| 角色 ID | 角色名 | 关键识别特征 |
|---------|--------|------------|
| ironwall | 铁壁守卫 | wide shoulders, large rectangular shield, heavy armor outline, helmet |
| shadowblade | 影刃刺客 | hooded cloak, dual daggers, slim build, crouched stance |
| lifesage | 生命贤者 | long robes, wooden staff with green crystal, long beard, gentle face |
| taichimonk | 太极武僧 | loose training uniform, long hair tied back, one-leg stance |
| rangermerchant | 游侠商人 | hooded cloak, short bow on back, coin pouch, light armor |
| holylight | 圣光战士 | gleaming plate armor, longsword, golden glow lines |
| wealthmerchant | 财富商人 | plump, merchant hat, coin pouches, abacus |
| undeadpriest | 亡灵祭司 | 4 mini figures, black robes, coffin, blue ghost glow |
| armorbreaker | 破甲战士 | spiked armor, massive war hammer, scarred face, burly |
| elementmage | 元素法师 | elemental robes, floating motes, staff with crystal orb |
| omnisage | 全能贤者 | long white beard, scholarly robes, large book, gentle smile |
| combatmaster | 格斗大师 | fighting wraps, sleeveless vest, dynamic fist stance |
| frostpriest | 冰霜祭司 | ice-blue hair, frost robes, crystal staff, ice crystals |
| thornguardian | 荆棘守卫 | vine thorn armor, spiked wooden shield, root feet |

## 角色动画场景文件模板

> 引擎场景文件直接写源码（如 Godot .tscn 或 Unity .prefab），不用 MCP 逐步搭建。

```tscn
[gd_scene format=3 uid="uid://xxx"]

[ext_resource type="Texture2D" uid="uid://aaa" path="res://assets/units/portraits/{char}_idle.png" id="1_idle"]
[ext_resource type="Texture2D" uid="uid://bbb" path="res://assets/units/actions/{char}_attack.png" id="2_attack"]

[sub_resource type="Animation" id="Anim_idle"]
length = 1.0
loop_mode = 1
tracks/0/type = "value"
tracks/0/path = NodePath("Sprite2D:texture")
tracks/0/keys = {
"times": PackedFloat32Array(0),
"transitions": PackedFloat32Array(1),
"update": 1,
"values": [ExtResource("1_idle")]
}
tracks/1/type = "value"
tracks/1/path = NodePath("Sprite2D:region_rect")
tracks/1/keys = {
"times": PackedFloat32Array(0),
"transitions": PackedFloat32Array(1),
"update": 1,
"values": [Rect2(0,0,512,512)]
}

[sub_resource type="Animation" id="Anim_attack"]
length = 0.3
tracks/0/type = "value"
tracks/0/path = NodePath("Sprite2D:texture")
tracks/0/keys = {
"times": PackedFloat32Array(0),
"transitions": PackedFloat32Array(1),
"update": 1,
"values": [ExtResource("2_attack")]
}
tracks/1/type = "value"
tracks/1/path = NodePath("Sprite2D:region_rect")
tracks/1/keys = {
"times": PackedFloat32Array(0, 0.1, 0.2),
"transitions": PackedFloat32Array(1, 1, 1),
"update": 1,
"values": [Rect2(0,0,170,512), Rect2(170,0,170,512), Rect2(340,0,170,512)]
}

[node name="{Char}Sprite" type="Node2D"]
[node name="Sprite2D" type="Sprite2D" parent="."]
texture = ExtResource("1_idle")
region_enabled = true
region_rect = Rect2(0, 0, 512, 512)
```

> 实际使用前替换 uid、角色名和帧尺寸。帧尺寸由 slice-sheet.py 的实际输出决定。
