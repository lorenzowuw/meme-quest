/**
 * 树形图地图 - 展示当前可选的路径节点
 */
import type { MapNode, MapConfig } from '../types/game';
import { getMapForArea } from '../systems/RunManager';
import type { RunState } from '../types/game';

interface Props {
  state: RunState;
  onEnterNode: (nodeIndex: number) => void;
}

const NODE_LABELS: Record<string, string> = {
  battle: '⚔️ 战斗', elite: '⚠️ 精英', boss: '👑 Boss',
  shop: '🏪 商店', event: '❓ 事件', rest: '🏕️ 休息',
  reward: '🎁 奖励', skill_altar: '🔥 祭坛', burn_altar: '🔥 焚卡',
};

export function MapView({ state, onEnterNode }: Props) {
  const map = getMapForArea(state.currentArea);
  const { layer } = state.mapPosition;

  return (
    <div className="map-view">
      <div className="map-header">
        <h2>{map.areaId === 'forest' ? '迷雾森林' :
            map.areaId === 'ruins' ? '古城遗迹' :
            map.areaId === 'flame' ? '烈焰之地' :
            map.areaId === 'frost' ? '冰封神殿' : '混沌深渊'}</h2>
        <span>第 {layer + 1} 层</span>
      </div>

      <div className="map-tree">
        {layer < map.layers.length && (
          <div className="map-layer">
            {map.layers[layer].nodes.map((node, idx) => (
              <button key={node.id} className={`map-node ${node.type}`} onClick={() => onEnterNode(idx)} type="button">
                <span className="node-icon">{NODE_LABELS[node.type]?.split(' ')[0]}</span>
                <span className="node-label">{NODE_LABELS[node.type]?.split(' ')[1] ?? node.type}</span>
                <small>{node.label}</small>
              </button>
            ))}
          </div>
        )}

        {/* 连接线 */}
        <div className="map-connector">↓</div>

        {/* 预览下一层 */}
        {layer + 1 < map.layers.length && (
          <div className="map-layer preview">
            {map.layers[layer + 1].nodes.map(node => (
              <div key={node.id} className="map-node preview disabled">
                <span className="node-icon">?</span>
                <span className="node-label">???</span>
              </div>
            ))}
          </div>
        )}

        {/* Boss */}
        {layer === map.layers.length && (
          <div className="map-boss">
            <button className="map-node boss" onClick={() => onEnterNode(0)} type="button">
              <span className="node-icon">👑</span>
              <span className="node-label">Boss</span>
              <small>{map.boss.label}</small>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
