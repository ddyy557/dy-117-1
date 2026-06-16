## 1. 架构设计

```mermaid
flowchart TD
    A["前端 React 应用"] --> B["游戏状态管理 (Zustand)"]
    B --> C["网格数据模型 4×4 矩阵"]
    B --> D["分数与最高分"]
    B --> E["游戏状态 (playing/won/over)"]
    A --> F["UI 组件层"]
    F --> G["GameBoard 网格组件"]
    F --> H["ScorePanel 分数面板"]
    F --> I["GameOverOverlay 结束遮罩"]
    F --> J["Controls 操作指引"]
    B --> K["localStorage 持久化"]
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript
- **样式方案**：Tailwind CSS@3
- **构建工具**：Vite
- **状态管理**：Zustand
- **数据持久化**：localStorage（最高分存储）
- **后端**：无（纯前端应用）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 游戏主页面（唯一页面） |

## 4. 数据模型

### 4.1 游戏状态数据模型

```typescript
type CellValue = number;

interface GameState {
  grid: CellValue[][];       // 4×4 矩阵，0 表示空格
  score: number;             // 当前得分
  bestScore: number;         // 历史最高分
  status: 'playing' | 'won' | 'over';  // 游戏状态
}
```

### 4.2 游戏核心逻辑

```typescript
interface GameActions {
  move: (direction: 'up' | 'down' | 'left' | 'right') => void;
  restart: () => void;
  init: () => void;
}
```

### 4.3 核心算法说明

- **移动合并**：将每行/列视为一维数组，去除零值，从移动方向的前端开始两两比较，相同则合并（仅合并一次），剩余位置补零
- **新数字生成**：收集所有空格位置，随机选择一个，90% 概率生成 2，10% 概率生成 4
- **游戏结束判定**：无空格且无相邻相同数字时判定为游戏结束
- **胜利判定**：任意格子达到 2048

## 5. 项目结构

```
src/
├── components/
│   ├── GameBoard.tsx       # 4×4 网格组件
│   ├── Tile.tsx            # 单个方块组件
│   ├── ScorePanel.tsx      # 分数面板
│   ├── GameOverOverlay.tsx # 游戏结束遮罩
│   └── Controls.tsx        # 操作指引
├── hooks/
│   └── useKeyboard.ts      # 键盘事件监听
├── store/
│   └── gameStore.ts        # Zustand 游戏状态
├── utils/
│   └── gameLogic.ts        # 游戏核心逻辑（移动、合并、生成、判定）
├── pages/
│   └── Home.tsx            # 主页面
├── App.tsx
└── main.tsx
```
