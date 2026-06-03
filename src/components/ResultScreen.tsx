/**
 * 结算界面 - 胜利/失败结果展示
 */
interface Props {
  victory: boolean;
  level: number;
  gold: number;
  areaName: string;
  onRestart: () => void;
}

export function ResultScreen({ victory, level, gold, areaName, onRestart }: Props) {
  return (
    <div className="screen-center result-screen">
      <div className={`result-card ${victory ? 'victory' : 'defeat'}`}>
        <span className="result-icon">{victory ? '🏆' : '💀'}</span>
        <h1>{victory ? '冒险胜利！' : '冒险失败'}</h1>
        <p>{victory ? `你成功通过了 ${areaName}！` : '你倒在了冒险的途中…'}</p>

        <div className="result-stats">
          <div className="result-stat">
            <span>达到等级</span>
            <strong>Lv.{level}</strong>
          </div>
          <div className="result-stat">
            <span>获得金币</span>
            <strong>{gold}💰</strong>
          </div>
        </div>

        <button className="btn-restart" onClick={onRestart} type="button">
          🔄 再来一次
        </button>
      </div>
    </div>
  );
}
