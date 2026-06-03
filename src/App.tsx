/**
 * 《勇者大冒险》- 主应用
 * 状态机路由：select → exploration → combat/event/shop/rest → victory/defeat
 * 遵循 game-vibe patterns.md 场景架构模式
 */
import { useState, useCallback } from 'react';
import type { CharacterConfig, RunState, CombatState, GameEvent, Blessing, SkillCard, GlobalUnlocks } from './types/game';
import { characterData, skillData, blessingData, eventData } from './utils/DataLoader';
import {
  createInitialRunState, getAvailableNodes, enterNode, advanceToNextLayer,
  playSkillCard, endCombatTurn, restHeal, chooseBlessing,
  getGlobalUnlocks, saveGlobalUnlocks, recordRunEnd,
  getRandomBlessings, getLevelProgress, getLevelBonus,
} from './systems/RunManager';

import { CharacterSelect } from './components/CharacterSelect';
import { MapView } from './components/MapView';
import { BattleView } from './components/BattleView';
import { EventView } from './components/EventView';
import { RestView } from './components/RestView';
import { ShopView } from './components/ShopView';
import { ResultScreen } from './components/ResultScreen';

type Screen = 'select' | 'exploration' | 'combat' | 'event' | 'shop' | 'rest' | 'victory' | 'defeat';

interface AppState {
  screen: Screen;
  run: RunState | null;
  character: CharacterConfig | null;
  unlocks: GlobalUnlocks;
  event: GameEvent | null;
  shopItems: SkillCard[];
  blessings: Blessing[];
  message: string;
}

const initialAppState: AppState = {
  screen: 'select',
  run: null,
  character: null,
  unlocks: getGlobalUnlocks(),
  event: null,
  shopItems: [],
  blessings: [],
  message: '',
};

export function App() {
  const [app, setApp] = useState<AppState>(initialAppState);

  // —— 角色选择 ——
  const handleSelectCharacter = useCallback((char: CharacterConfig) => {
    const run = createInitialRunState(char.id);
    setApp(prev => ({
      ...prev,
      screen: 'exploration',
      character: char,
      run,
      message: `选择了 ${char.name}，冒险开始！`,
    }));
  }, []);

  // —— 进入节点 ——
  const handleEnterNode = useCallback((nodeIndex: number) => {
    setApp(prev => {
      if (!prev.run) return prev;
      const next = enterNode(prev.run, nodeIndex);

      if (next.phase === 'combat' && next.combat) {
        return { ...prev, run: next, screen: 'combat', message: next.message };
      }
      if (next.phase === 'event' && next.activeEvent) {
        return { ...prev, run: next, screen: 'event', event: next.activeEvent, message: next.message };
      }
      if (next.phase === 'shop') {
        // 生成商店物品
        const pool = skillData.filter(s => s.rarity !== 'red').sort(() => Math.random() - 0.5).slice(0, 4);
        return { ...prev, run: next, screen: 'shop', shopItems: pool, message: next.message };
      }
      if (next.phase === 'rest') {
        const blessings = getRandomBlessings(3);
        return { ...prev, run: next, screen: 'rest', blessings, message: next.message };
      }

      return { ...prev, run: next, message: next.message };
    });
  }, []);

  // —— 出牌 ——
  const handlePlayCard = useCallback((cardId: string) => {
    setApp(prev => {
      if (!prev.run || prev.screen !== 'combat') return prev;
      const next = playSkillCard(prev.run, cardId);
      if (next.phase !== 'combat') {
        // 战斗结束
        return { ...prev, run: next, screen: 'exploration', message: next.message };
      }
      return { ...prev, run: next, message: next.message };
    });
  }, []);

  // —— 结束回合 ——
  const handleEndTurn = useCallback(() => {
    setApp(prev => {
      if (!prev.run || prev.screen !== 'combat') return prev;
      const next = endCombatTurn(prev.run);
      if (next.phase === 'defeat') {
        recordRunEnd(false);
        return { ...prev, run: next, screen: 'defeat', message: next.message };
      }
      return { ...prev, run: next, message: next.message };
    });
  }, []);

  // —— 事件选择 ——
  const handleEventChoice = useCallback((choiceId: string) => {
    setApp(prev => {
      if (!prev.run || !prev.event) return prev;
      const choice = prev.event.choices.find(c => c.id === choiceId);
      if (!choice) return prev;

      let run = { ...prev.run };
      const effects = choice.effects;

      // 应用效果
      if (effects.hpChange && run.combat) {
        run = { ...run, combat: { ...run.combat, playerHp: Math.max(0, run.combat.playerHp + effects.hpChange) } };
      }
      if (effects.goldChange) {
        run = { ...run, gold: Math.max(0, run.gold + effects.goldChange) };
      }
      if (effects.cardReward) {
        const card = skillData.find((s: any) => s.id === effects.cardReward);
        if (card && run.combat) {
          run = { ...run, combat: { ...run.combat, deck: [...run.combat.deck, card] } };
        }
      }

      run = { ...run, phase: 'exploration', activeEvent: null, message: choice.outcomeText };
      return { ...prev, run, screen: 'exploration', event: null, message: choice.outcomeText };
    });
  }, []);

  // —— 商店 ——
  const handleBuy = useCallback((cardId: string, price: number) => {
    setApp(prev => {
      if (!prev.run || prev.run.gold < price) return prev;
      const card = prev.shopItems.find(i => i.id === cardId);
      if (!card) return prev;
      if (!prev.run.combat) return prev;

      return {
        ...prev,
        run: {
          ...prev.run,
          gold: prev.run.gold - price,
          combat: { ...prev.run.combat, deck: [...prev.run.combat.deck, card] },
        },
        shopItems: prev.shopItems.filter(i => i.id !== cardId),
        message: `购买了 ${card.name}。`,
      };
    });
  }, []);

  const handleDeleteCard = useCallback(() => {
    setApp(prev => {
      if (!prev.run || prev.run.gold < 15) return prev;
      if (!prev.run.combat || prev.run.combat.deck.length === 0) return prev;
      // 删除一张随机卡牌
      const newDeck = [...prev.run.combat.deck];
      newDeck.pop();
      return {
        ...prev,
        run: { ...prev.run, gold: prev.run.gold - 15, combat: { ...prev.run.combat, deck: newDeck } },
        message: '删除了一张卡牌。',
      };
    });
  }, []);

  const handleLeaveShop = useCallback(() => {
    setApp(prev => {
      if (!prev.run) return prev;
      const next = { ...prev.run, phase: 'exploration' as const };
      return { ...prev, run: next, screen: 'exploration', message: '离开商店。' };
    });
  }, []);

  // —— 休息 ——
  const handleHeal = useCallback(() => {
    setApp(prev => {
      if (!prev.run || !prev.run.combat) return prev;
      const healAmount = Math.round(prev.run.combat.playerMaxHp * 0.3);
      return {
        ...prev,
        run: {
          ...prev.run,
          combat: {
            ...prev.run.combat,
            playerHp: Math.min(prev.run.combat.playerMaxHp, prev.run.combat.playerHp + healAmount),
          },
        },
        message: `回复了 ${healAmount} 点生命。`,
      };
    });
  }, []);

  const handleChooseBlessing = useCallback((id: string) => {
    const blessing = blessingData.find((b: any) => b.id === id);
    if (!blessing) return;
    setApp(prev => ({
      ...prev,
      run: prev.run ? { ...prev.run, phase: 'exploration' as const } : null,
      screen: 'exploration',
      message: `获得祝福：${blessing.name}`,
    }));
  }, []);

  const handleLeaveRest = useCallback(() => {
    setApp(prev => {
      if (!prev.run) return prev;
      return { ...prev, run: { ...prev.run, phase: 'exploration' as const }, screen: 'exploration' };
    });
  }, []);

  // —— 重新开始 ——
  const handleRestart = useCallback(() => {
    setApp(initialAppState);
  }, []);

  // —— 渲染 ——
  const { screen, run, character, unlocks, event, shopItems, blessings, message } = app;

  // 角色选择
  if (screen === 'select') {
    return <CharacterSelect unlocks={unlocks} onSelect={handleSelectCharacter} />;
  }

  // 结算
  if (screen === 'victory' || screen === 'defeat') {
    return (
      <ResultScreen
        victory={screen === 'victory'}
        level={run?.progress.level ?? 1}
        gold={run?.gold ?? 0}
        areaName={run?.currentArea ?? ''}
        onRestart={handleRestart}
      />
    );
  }

  // 战斗中
  if (screen === 'combat' && run?.combat) {
    const { level, exp } = run.progress;
    const expNext = getLevelProgress(exp).expForNext;
    return (
      <>
        <BattleView
          combat={run.combat}
          level={level}
          exp={exp}
          expNext={expNext}
          gold={run.gold}
          message={message}
          onPlayCard={handlePlayCard}
          onEndTurn={handleEndTurn}
        />
        {event && <EventView event={event} onChoose={handleEventChoice} />}
      </>
    );
  }

  // 事件
  if (screen === 'event' && event) {
    return <EventView event={event} onChoose={handleEventChoice} />;
  }

  // 商店
  if (screen === 'shop') {
    return (
      <ShopView
        gold={run?.gold ?? 0}
        items={shopItems}
        onBuy={handleBuy}
        onDelete={handleDeleteCard}
        onLeave={handleLeaveShop}
        deleteCost={15}
      />
    );
  }

  // 休息
  if (screen === 'rest') {
    const healAmount = run?.combat ? Math.round(run.combat.playerMaxHp * 0.3) : 0;
    return (
      <RestView
        healAmount={healAmount}
        blessings={blessings}
        onHeal={handleHeal}
        onChooseBlessing={handleChooseBlessing}
        onLeave={handleLeaveRest}
      />
    );
  }

  // 地图探索
  if (screen === 'exploration' && run) {
    return <MapView state={run} onEnterNode={handleEnterNode} />;
  }

  // 兜底回选择
  return <CharacterSelect unlocks={unlocks} onSelect={handleSelectCharacter} />;
}
