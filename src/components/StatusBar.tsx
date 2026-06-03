/**
 * 状态栏 - 显示 HP、能量、护甲、金币等核心信息
 * 数据驱动：所有数值从 game-vibe 规范的数据⻚面传入
 */
interface Props {
  hp: number;
  maxHp: number;
  energy: number;
  maxEnergy: number;
  armor: number;
  gold: number;
  level: number;
  exp: number;
  expNext: number;
  message: string;
  messageTone?: 'info' | 'success' | 'danger';
}

export function StatusBar({ hp, maxHp, energy, maxEnergy, armor, gold, level, exp, expNext, message, messageTone }: Props) {
  const hpPct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  const epPct = Math.max(0, Math.min(100, (energy / maxEnergy) * 100));
  const expPct = expNext > 0 ? Math.min(100, (exp / expNext) * 100) : 100;
  const toneClass = messageTone === 'danger' ? 'msg-danger' : messageTone === 'success' ? 'msg-success' : '';

  return (
    <header className="status-bar">
      <div className="sb-group">
        <div className="sb-stat hp-bar">
          <span className="sb-label">HP</span>
          <div className="sb-track">
            <div className="sb-fill sb-fill-hp" style={{ width: `${hpPct}%` }} />
          </div>
          <span className="sb-value">{hp}/{maxHp}</span>
        </div>
        <div className="sb-stat ep-bar">
          <span className="sb-label">⚡</span>
          <div className="sb-track">
            <div className="sb-fill sb-fill-ep" style={{ width: `${epPct}%` }} />
          </div>
          <span className="sb-value">{energy}/{maxEnergy}</span>
        </div>
        {armor > 0 && (
          <div className="sb-stat armor-badge">
            🛡️ {armor}
          </div>
        )}
      </div>

      <div className="sb-message">
        <span className={toneClass}>{message}</span>
      </div>

      <div className="sb-group sb-right">
        <span className="sb-badge">Lv.{level}</span>
        <div className="sb-exp">
          <div className="sb-track sb-exp-track">
            <div className="sb-fill sb-fill-exp" style={{ width: `${expPct}%` }} />
          </div>
        </div>
        <span className="sb-badge sb-gold">💰 {gold}</span>
      </div>
    </header>
  );
}
