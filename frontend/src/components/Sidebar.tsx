import { useDesignStore } from '../store/design'
import { THEMES } from '../themes/palettes'
import type { PatternType } from '../types'

const PATTERNS: { value: PatternType; label: string }[] = [
  { value: 'spiral',  label: '🌀 螺旋' },
  { value: 'fractal', label: '🌳 分形树' },
  { value: 'wave',    label: '🌊 波浪' },
  { value: 'circles', label: '⭕ 圆环' },
  { value: 'noise',   label: '🎲 噪声场' },
]

const PRESETS: { label: string; w: number; h: number }[] = [
  { label: '海报', w: 800, h: 1000 },
  { label: '壁纸', w: 1080, h: 1920 },
  { label: '正方形', w: 800, h: 800 },
  { label: '横幅', w: 1200, h: 630 },
  { label: 'A4', w: 595, h: 842 },
]

export default function Sidebar() {
  const store = useDesignStore()

  const setSize = (w: number, h: number) => {
    store.setParam('width', w)
    store.setParam('height', h)
  }

  const toggleOrientation = () => {
    const w = store.width
    const h = store.height
    store.setParam('width', h)
    store.setParam('height', w)
  }

  return (
    <div className="w-72 bg-gray-900 border-l border-gray-700 p-4 overflow-y-auto flex flex-col gap-4">
      <h2 className="text-lg font-bold">🎨 SVG 海报设计器</h2>

      {/* Size Section */}
      <div className="p-3 rounded bg-gray-800/60 border border-gray-700">
        <label className="text-xs text-gray-400 block mb-2">画布尺寸</label>

        <div className="flex gap-2 mb-3">
          <div className="flex-1">
            <label className="text-[10px] text-gray-500 block mb-1">宽度 W</label>
            <input
              type="number"
              min={100}
              max={4000}
              step={1}
              value={store.width}
              onChange={e => store.setParam('width', Math.max(100, Math.min(4000, Number(e.target.value) || 100)))}
              className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button
            onClick={toggleOrientation}
            title="切换横竖版"
            className="self-end px-2 py-1.5 bg-gray-700 hover:bg-gray-600 border border-gray-600 rounded text-sm"
          >
            ⇅
          </button>
          <div className="flex-1">
            <label className="text-[10px] text-gray-500 block mb-1">高度 H</label>
            <input
              type="number"
              min={100}
              max={4000}
              step={1}
              value={store.height}
              onChange={e => store.setParam('height', Math.max(100, Math.min(4000, Number(e.target.value) || 100)))}
              className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map(p => {
            const active = store.width === p.w && store.height === p.h
            return (
              <button
                key={p.label}
                onClick={() => setSize(p.w, p.h)}
                className={`px-2 py-1 rounded text-[11px] font-medium border ${
                  active
                    ? 'bg-indigo-600 border-indigo-500 text-white'
                    : 'bg-gray-700 border-gray-600 hover:bg-gray-600 text-gray-300'
                }`}
              >
                {p.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Pattern */}
      <div>
        <label className="text-xs text-gray-400 block mb-1">图案类型</label>
        <div className="grid grid-cols-2 gap-2">
          {PATTERNS.map(p => (
            <button key={p.value} onClick={() => store.setPattern(p.value)}
              className={`px-2 py-1.5 rounded text-xs font-medium ${store.pattern===p.value?'bg-indigo-600':'bg-gray-700 hover:bg-gray-600'}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div>
        <label className="text-xs text-gray-400 block mb-1">颜色主题</label>
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map(t => (
            <button key={t.id} onClick={() => store.setTheme(t.id)}
              className="flex items-center gap-1 px-2 py-1 rounded text-xs bg-gray-700 hover:bg-gray-600">
              <div className="flex">{t.colors.map((c,i) => (
                <div key={i} style={{background:c}} className="w-3 h-3 rounded-full" />
              ))}</div>
              <span>{t.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Seed */}
      <div>
        <label className="text-xs text-gray-400">种子: {store.seed}</label>
        <div className="flex gap-2 mt-1">
          <input type="range" min={0} max={99999} value={store.seed}
            onChange={e => store.setParam('seed', Number(e.target.value))} className="flex-1 accent-indigo-500" />
          <button onClick={() => store.randomSeed()} className="px-2 bg-indigo-600 rounded text-xs">🎲</button>
        </div>
      </div>

      {/* Iterations */}
      <div>
        <label className="text-xs text-gray-400">迭代数: {store.iterations}</label>
        <input type="range" min={10} max={500} step={10} value={store.iterations}
          onChange={e => store.setParam('iterations', Number(e.target.value))} className="w-full accent-purple-500" />
      </div>

      {/* Scale */}
      <div>
        <label className="text-xs text-gray-400">缩放: {store.scale.toFixed(2)}</label>
        <input type="range" min={0.1} max={3} step={0.1} value={store.scale}
          onChange={e => store.setParam('scale', Number(e.target.value))} className="w-full accent-green-500" />
      </div>

      {/* Rotation */}
      <div>
        <label className="text-xs text-gray-400">旋转: {store.rotation}°</label>
        <input type="range" min={0} max={360} step={5} value={store.rotation}
          onChange={e => store.setParam('rotation', Number(e.target.value))} className="w-full accent-yellow-500" />
      </div>

      {/* Stroke */}
      <div>
        <label className="text-xs text-gray-400">描边: {store.strokeWidth.toFixed(1)}</label>
        <input type="range" min={0.5} max={5} step={0.5} value={store.strokeWidth}
          onChange={e => store.setParam('strokeWidth', Number(e.target.value))} className="w-full accent-orange-500" />
      </div>

      {/* Opacity */}
      <div>
        <label className="text-xs text-gray-400">透明度: {store.opacity.toFixed(2)}</label>
        <input type="range" min={0.1} max={1} step={0.05} value={store.opacity}
          onChange={e => store.setParam('opacity', Number(e.target.value))} className="w-full accent-pink-500" />
      </div>

      {/* Export */}
      <div className="flex gap-2 mt-2">
        <button onClick={() => store.exportSvg()} className="flex-1 py-2 bg-teal-600 rounded text-sm font-medium">⬇ SVG</button>
        <button onClick={() => store.exportPng()} className="flex-1 py-2 bg-rose-600 rounded text-sm font-medium">⬇ PNG</button>
      </div>
    </div>
  )
}
