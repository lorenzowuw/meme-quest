/**
 * 休息界面 - 回血 + 选择祝福
 */
import type { Blessing } from '../types/game';

interface Props {
  healAmount: number;
  blessings: Blessing[];
  onHeal: () => void;
  onChooseBlessing: (id: string) => void;
  onLeave: () => void;
}

export function RestView({ healAmount, blessings, onHeal, onChooseBlessing, onLeave }: Props) {
  return (
    <div className="screen-center rest-view">
      <div className="rest-card">
        <span className="rest-icon">🏕️</span>
        <h2>休息营地</h2>
        <p>你可以在这里恢复体力，选择一个祝福增强战力。</p>

        <button className="btn-heal" onClick={onHeal} type="button">
          ❤️ 休息回复 ({healAmount} HP)
        </button>

        {blessings.length > 0 && (
          <>
            <h3>选择祝福</h3>
            <div className="blessing-grid">
              {blessings.map(b => (
                <button
                  key={b.id}
                  className="blessing-card"
                  onClick={() => onChooseBlessing(b.id)}
                  type="button"
                >
                  <strong>{b.name}</strong>
                  <p>{b.description}</p>
                  <small>{b.duration === 'battle' ? '本场战斗有效' : '整局有效'}</small>
                </button>
              ))}
            </div>
          </>
        )}

        <button className="btn-leave" onClick={onLeave} type="button">
          继续前进 →
        </button>
      </div>
    </div>
  );
}
