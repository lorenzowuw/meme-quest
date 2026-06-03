/**
 * 卡牌组件 - 游戏中所有卡片的统⼀渲染
 * 数据驱动：所有样式从稀有度配置获取，不硬编码颜色
 */
import type { SkillCard, RarityColor } from '../types/game';

const RARITY_COLORS: Record<RarityColor, string> = {
  white: '#CCCCCC',
  green: '#2ECC71',
  blue: '#3498DB',
  purple: '#9B59B6',
  orange: '#E67E22',
  red: '#E74C3C',
};

const RARITY_NAMES: Record<RarityColor, string> = {
  white: '普通', green: '优秀', blue: '精良',
  purple: '史诗', orange: '传说', red: '神话',
};

const TYPE_LABELS: Record<string, string> = {
  attack: '攻击', defense: '防御', heal: '回复',
  buff: '增益', debuff: '减益', economy: '经济', special: '特殊',
};

interface Props {
  card: SkillCard;
  size?: 'normal' | 'small' | 'large';
  disabled?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export function CardComponent({ card, size = 'normal', disabled, selected, onClick }: Props) {
  const borderColor = RARITY_COLORS[card.rarity];

  const sizeStyles = {
    normal: { width: 110, height: 160, fontSize: 12 },
    small: { width: 90, height: 130, fontSize: 10 },
    large: { width: 140, height: 200, fontSize: 14 },
  };

  const s = sizeStyles[size];

  return (
    <button
      className="rpg-card"
      style={{
        width: s.width,
        height: s.height,
        borderColor,
        fontSize: s.fontSize,
        opacity: disabled ? 0.5 : 1,
        transform: selected ? 'translateY(-12px)' : undefined,
        boxShadow: selected ? `0 0 0 3px ${borderColor}, 0 8px 20px rgba(0,0,0,0.4)` : `0 4px 12px rgba(0,0,0,0.25)`,
      }}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      {/* 费用 */}
      <span className="card-cost">{card.cost}⚡</span>

      {/* 稀有度标签 */}
      <span className="card-rarity-badge" style={{ background: borderColor }}>
        {RARITY_NAMES[card.rarity]}
      </span>

      {/* 卡面区域 */}
      <div className="card-art-area">
        <span className="card-type-icon">{TYPE_LABELS[card.type]}</span>
      </div>

      {/* 卡名 */}
      <strong className="card-name">{card.name}</strong>

      {/* 描述 */}
      <p className="card-desc">{card.description}</p>

      {/* 背景描述 */}
      <small className="card-flavor">{card.flavorText}</small>
    </button>
  );
}
