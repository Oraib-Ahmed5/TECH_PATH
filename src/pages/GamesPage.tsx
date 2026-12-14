import React, { useState } from 'react';
import {
  ArrowUp,
  Blocks,
  Play,
  RotateCcw,
  RotateCw,
  Repeat,
  Star,
  Trash2,
  Trophy,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

type BlockType = 'move' | 'right' | 'left' | 'repeat2';
type Direction = 0 | 1 | 2 | 3; // 0: Up, 1: Right, 2: Down, 3: Left

interface CodeBlock {
  id: string;
  type: BlockType;
}

interface Level {
  id: number;
  title: { en: string; ar: string };
  start: { x: number; y: number; dir: Direction };
  goal: { x: number; y: number };
  walls: string[];
  hint: { en: string; ar: string };
}

const levels: Level[] = [
  {
    id: 1,
    title: { en: 'Level 1: First Steps', ar: 'المستوى 1: الخطوات الأولى' },
    start: { x: 1, y: 3, dir: 0 },
    goal: { x: 1, y: 1 },
    walls: [],
    hint: {
      en: 'Snap 2 "Move Forward" blocks (or 1 "Repeat 2x Move") and press Run!',
      ar: 'أضف بلوكين "تحرك للأمام" (أو بلوك "كرر 2x") ثم اضغط تشغيل!',
    },
  },
  {
    id: 2,
    title: { en: 'Level 2: Turn the Corner', ar: 'المستوى 2: الانعطاف' },
    start: { x: 0, y: 4, dir: 0 },
    goal: { x: 2, y: 2 },
    walls: ['0,1', '1,2', '2,3'],
    hint: {
      en: 'Move up twice, turn right, then move forward twice!',
      ar: 'تحرك للأعلى مرتين، انعطف يميناً، ثم تحرك للأمام مرتين!',
    },
  },
  {
    id: 3,
    title: { en: 'Level 3: Maze Navigator', ar: 'المستوى 3: متاهة الروبوت' },
    start: { x: 0, y: 4, dir: 1 },
    goal: { x: 4, y: 0 },
    walls: ['1,4', '1,3', '3,2', '3,1', '2,0'],
    hint: {
      en: 'Combine turns and Repeat 2x blocks to navigate around the walls!',
      ar: 'ادمج الانعطافات مع بلوكات التكرار لتجاوز الجدران والوصول للنجمة!',
    },
  },
];

const blockMeta: Record<
  BlockType,
  {
    label: { en: string; ar: string };
    color: string;
    icon: React.ReactNode;
  }
> = {
  move: {
    label: { en: 'Move Forward', ar: 'تحرك للأمام' },
    color: 'bg-[#2563EB] border-blue-400/50',
    icon: <ArrowUp className="w-4 h-4" />,
  },
  right: {
    label: { en: 'Turn Right 90°', ar: 'انعطف يميناً 90°' },
    color: 'bg-indigo-600 border-indigo-400/50',
    icon: <RotateCw className="w-4 h-4" />,
  },
  left: {
    label: { en: 'Turn Left 90°', ar: 'انعطف يساراً 90°' },
    color: 'bg-violet-600 border-violet-400/50',
    icon: <RotateCcw className="w-4 h-4" />,
  },
  repeat2: {
    label: { en: 'Repeat 2× [Move]', ar: 'كرر مرتين [تحرك]' },
    color: 'bg-amber-600 border-amber-400/50',
    icon: <Repeat className="w-4 h-4" />,
  },
};

export const GamesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [levelIdx, setLevelIdx] = useState(0);
  const level = levels[levelIdx];

  const [script, setScript] = useState<CodeBlock[]>([]);
  const [pos, setPos] = useState(level.start);
  const [isRunning, setIsRunning] = useState(false);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'won' | 'crashed' | 'missed'>('idle');

  const resetLevel = (idx = levelIdx, clearScript = false) => {
    setPos(levels[idx].start);
    setIsRunning(false);
    setActiveBlockId(null);
    setStatus('idle');
    if (clearScript) setScript([]);
  };

  const selectLevel = (idx: number) => {
    setLevelIdx(idx);
    resetLevel(idx, true);
  };

  const addBlock = (type: BlockType) => {
    if (isRunning) return;
    setScript((prev) => [
      ...prev,
      { id: `${type}-${Date.now()}-${Math.random()}`, type },
    ]);
    setStatus('idle');
  };

  const removeBlock = (id: string) => {
    if (isRunning) return;
    setScript((prev) => prev.filter((b) => b.id !== id));
  };

  const runScript = async () => {
    if (isRunning || script.length === 0) return;
    setIsRunning(true);
    setStatus('idle');

    let cur = { ...level.start };
    setPos(cur);

    const stepDelay = (ms: number) =>
      new Promise((resolve) => setTimeout(resolve, ms));

    const moveOne = () => {
      const dx = cur.dir === 1 ? 1 : cur.dir === 3 ? -1 : 0;
      const dy = cur.dir === 2 ? 1 : cur.dir === 0 ? -1 : 0;
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      if (
        nx < 0 ||
        nx > 4 ||
        ny < 0 ||
        ny > 4 ||
        level.walls.includes(`${nx},${ny}`)
      ) {
        return false;
      }
      cur = { ...cur, x: nx, y: ny };
      setPos({ ...cur });
      return true;
    };

    for (const block of script) {
      setActiveBlockId(block.id);
      await stepDelay(420);

      if (block.type === 'move') {
        if (!moveOne()) {
          setStatus('crashed');
          setIsRunning(false);
          setActiveBlockId(null);
          return;
        }
      } else if (block.type === 'right') {
        cur = { ...cur, dir: ((cur.dir + 1) % 4) as Direction };
        setPos({ ...cur });
      } else if (block.type === 'left') {
        cur = { ...cur, dir: ((cur.dir + 3) % 4) as Direction };
        setPos({ ...cur });
      } else if (block.type === 'repeat2') {
        for (let i = 0; i < 2; i++) {
          if (!moveOne()) {
            setStatus('crashed');
            setIsRunning(false);
            setActiveBlockId(null);
            return;
          }
          if (i === 0) await stepDelay(300);
        }
      }
    }

    setActiveBlockId(null);
    setIsRunning(false);
    if (cur.x === level.goal.x && cur.y === level.goal.y) {
      setStatus('won');
    } else {
      setStatus('missed');
    }
  };

  const dirRotation = pos.dir * 90;

  return (
    <div className="min-h-screen bg-tech-grid py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[#22D3EE] text-xs font-semibold">
            <Blocks className="w-4 h-4" />
            <span>
              {lang === 'en' ? 'Scratch-Style Block Coding' : 'برمجة بالبلوكات مثل سكراتش'}
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Block Coding Playground' : 'ساحة البرمجة بالبلوكات'}
          </h1>
          <p className="text-[#94A3B8] max-w-2xl mx-auto text-sm sm:text-base">
            {lang === 'en'
              ? 'Snap visual code blocks together to guide the robot to the star!'
              : 'ركّب البلوكات البرمجية معاً لتوجيه الروبوت نحو النجمة!'}
          </p>
        </div>

        {/* Level Selector */}
        <div className="flex flex-wrap justify-center gap-2">
          {levels.map((lvl, idx) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => selectLevel(idx)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                levelIdx === idx
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#0EA5E9] border-transparent text-white shadow-lg'
                  : 'bg-[#0D1B30]/80 border-slate-800 text-[#94A3B8] hover:text-white'
              }`}
            >
              {lvl.title[lang]}
            </button>
          ))}
        </div>

        {/* Main Playground: Palette + Script + Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 1. Block Palette */}
          <div className="lg:col-span-3 glass-card rounded-2xl p-4 space-y-3">
            <h2 className="font-display font-bold text-sm text-[#22D3EE] uppercase tracking-wider">
              {lang === 'en' ? 'Code Blocks' : 'البلوكات'}
            </h2>
            <p className="text-xs text-[#94A3B8]">
              {lang === 'en' ? 'Click a block to add it:' : 'اضغط على أي بلوك لإضافته:'}
            </p>
            <div className="space-y-2.5">
              {(Object.keys(blockMeta) as BlockType[]).map((type) => {
                const meta = blockMeta[type];
                return (
                  <button
                    key={type}
                    type="button"
                    disabled={isRunning}
                    onClick={() => addBlock(type)}
                    className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-white text-sm font-semibold shadow-md hover:scale-[1.02] active:scale-95 transition-transform ${meta.color}`}
                  >
                    {meta.icon}
                    <span>{meta.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Script Workspace */}
          <div className="lg:col-span-4 glass-card rounded-2xl p-4 space-y-4 min-h-[340px] flex flex-col">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-sm text-[#F8FAFC] uppercase tracking-wider">
                {lang === 'en' ? 'Your Script' : 'مساحة العمل'} ({script.length})
              </h2>
              <button
                type="button"
                disabled={isRunning || script.length === 0}
                onClick={() => resetLevel(levelIdx, true)}
                className="inline-flex items-center gap-1 text-xs text-rose-400 hover:underline disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Clear' : 'مسح'}</span>
              </button>
            </div>

            <div className="flex-1 rounded-xl bg-[#050F1D]/80 border border-slate-800 p-3 space-y-2 overflow-y-auto max-h-[280px]">
              {script.length === 0 ? (
                <p className="text-xs text-[#94A3B8] text-center py-12">
                  {lang === 'en'
                    ? 'Snap blocks here from the left panel...'
                    : 'أضف البلوكات هنا لتكوين برنامجك...'}
                </p>
              ) : (
                script.map((block, idx) => {
                  const meta = blockMeta[block.type];
                  const isActive = activeBlockId === block.id;
                  return (
                    <div
                      key={block.id}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl border text-white text-xs sm:text-sm font-semibold transition-all ${
                        meta.color
                      } ${isActive ? 'ring-2 ring-[#22D3EE] scale-[1.02]' : ''}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="opacity-70 font-mono text-[11px]">
                          {idx + 1}.
                        </span>
                        {meta.icon}
                        <span>{meta.label[lang]}</span>
                      </div>
                      <button
                        type="button"
                        disabled={isRunning}
                        onClick={() => removeBlock(block.id)}
                        className="text-white/70 hover:text-white text-xs px-1"
                        aria-label="Remove block"
                      >
                        ✕
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={isRunning || script.length === 0}
                onClick={runScript}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold text-sm shadow-lg disabled:opacity-40 hover:opacity-90"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{lang === 'en' ? 'Run' : 'تشغيل'}</span>
              </button>
              <button
                type="button"
                disabled={isRunning}
                onClick={() => resetLevel(levelIdx, false)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 text-[#94A3B8] hover:text-white text-sm font-semibold"
              >
                {lang === 'en' ? 'Reset' : 'إعادة'}
              </button>
            </div>
          </div>

          {/* 3. 2D Stage */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#22D3EE]">
                {level.title[lang]}
              </span>
              <span className="text-xs text-[#94A3B8]">{level.hint[lang]}</span>
            </div>

            {/* 5x5 Grid */}
            <div
              dir="ltr"
              className="grid grid-cols-5 gap-2 max-w-[320px] mx-auto bg-[#050F1D] p-3 rounded-2xl border border-slate-800"
            >
              {Array.from({ length: 25 }).map((_, i) => {
                const x = i % 5;
                const y = Math.floor(i / 5);
                const isRobot = pos.x === x && pos.y === y;
                const isGoal = level.goal.x === x && level.goal.y === y;
                const isWall = level.walls.includes(`${x},${y}`);

                return (
                  <div
                    key={i}
                    className={`aspect-square rounded-xl flex items-center justify-center border transition-all ${
                      isWall
                        ? 'bg-slate-800 border-slate-700'
                        : isGoal
                          ? 'bg-amber-500/15 border-amber-400/50'
                          : 'bg-[#0D1B30]/70 border-slate-800/80'
                    }`}
                  >
                    {isRobot ? (
                      <div
                        className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] flex items-center justify-center shadow-lg shadow-cyan-500/30 transition-transform duration-300"
                        style={{ transform: `rotate(${dirRotation}deg)` }}
                      >
                        <ArrowUp className="w-5 h-5 text-white" />
                      </div>
                    ) : isGoal ? (
                      <Star className="w-6 h-6 text-amber-400 fill-amber-400 animate-pulse" />
                    ) : isWall ? (
                      <div className="w-4 h-4 rounded bg-slate-600" />
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Result Banner */}
            {status === 'won' && (
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/50 p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-emerald-300 text-sm font-semibold">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>
                    {lang === 'en'
                      ? 'Awesome! You reached the star!'
                      : 'رائع! وصلت إلى النجمة!'}
                  </span>
                </div>
                {levelIdx + 1 < levels.length && (
                  <button
                    type="button"
                    onClick={() => selectLevel(levelIdx + 1)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-bold"
                  >
                    {lang === 'en' ? 'Next Level →' : 'المستوى التالي ←'}
                  </button>
                )}
              </div>
            )}
            {status === 'crashed' && (
              <div className="rounded-xl bg-rose-500/15 border border-rose-400/50 p-3 text-rose-300 text-xs sm:text-sm font-medium text-center">
                {lang === 'en'
                  ? 'Oops! The robot hit a wall or edge. Try adjusting your blocks!'
                  : 'عفواً! اصطدم الروبوت بجدار أو حافة. عدّل البلوكات وحاول مجدداً!'}
              </div>
            )}
            {status === 'missed' && (
              <div className="rounded-xl bg-amber-500/15 border border-amber-400/50 p-3 text-amber-300 text-xs sm:text-sm font-medium text-center">
                {lang === 'en'
                  ? 'Almost there! Add more blocks to reach the star.'
                  : 'اقتربت! أضف بلوكات أخرى للوصول إلى النجمة.'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
