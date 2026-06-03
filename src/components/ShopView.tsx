/**
 * 商店界面 - 购买卡牌、删除卡牌
 */
import type { SkillCard } from '../types/game';

interface Props {
  gold: number;
  items: SkillCard[];
  onBuy: (cardId: string, price: number) => void;
  onDelete: () => void;
  onLeave: () => void;
  deleteCost: number;
}

export function ShopView({ gold, items, onBuy, onDelete, onLeave, deleteCost }: Props) {
  return (
    <div className="screen-center shop-view">
      <div className="shop-card">
        <h2>🏪 商店</h2>
        <p>当前金币：💰 {gold}</p>

        <div className="shop-items">
          {items.map(item => {
            const price = item.cost * 10;
            const canAfford = gold >= price;
            return (
              <button
                key={item.id}
                className="shop-item"
                disabled={!canAfford}
                onClick={() => onBuy(item.id, price)}
                type="button"
              >
                <div className="shop-item-rarity" style={{
                  background: item.rarity === 'white' ? '#CCC' :
                    item.rarity === 'green' ? '#2ECC71' :
                    item.rarity === 'blue' ? '#3498DB' :
                    item.rarity === 'purple' ? '#9B59B6' : '#E67E22',
                }} />
                <strong>{item.name}</strong>
                <small>{item.description}</small>
                <span className="shop-price">{price}💰</span>
              </button>
            );
          })}
        </div>

        <div className="shop-actions">
          <button className="btn-delete" onClick={onDelete} type="button">
            🗑️ 删除卡牌 ({deleteCost}💰)
          </button>
          <button className="btn-leave" onClick={onLeave} type="button">
            离开商店
          </button>
        </div>
      </div>
    </div>
  );
}
