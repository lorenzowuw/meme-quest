/**
 * 事件弹窗 - 多选项事件交互
 */
import type { GameEvent } from '../types/game';

interface Props {
  event: GameEvent;
  onChoose: (choiceId: string) => void;
}

export function EventView({ event, onChoose }: Props) {
  return (
    <div className="modal-overlay">
      <div className="event-panel">
        <h2 className="event-title">{event.title}</h2>
        <p className="event-desc">{event.description}</p>
        <div className="event-choices">
          {event.choices.map(choice => (
            <button
              key={choice.id}
              className="choice-btn"
              onClick={() => onChoose(choice.id)}
              type="button"
            >
              <strong>{choice.label}</strong>
              <span>{choice.description}</span>
              {choice.effects.goldChange && (
                <span className="choice-cost">
                  {choice.effects.goldChange > 0 ? '+' : ''}{choice.effects.goldChange}💰
                </span>
              )}
              {choice.effects.hpChange && (
                <span className="choice-cost">
                  {choice.effects.hpChange > 0 ? '+' : ''}{choice.effects.hpChange}❤️
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
