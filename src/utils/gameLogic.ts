export type Direction = 'up' | 'down' | 'left' | 'right';
export type CellValue = number;
export type Grid = CellValue[][];
export type GameStatus = 'playing' | 'won' | 'over';

const SIZE = 4;

export function createEmptyGrid(): Grid {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
}

export function getEmptyCells(grid: Grid): [number, number][] {
  const cells: [number, number][] = [];
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === 0) cells.push([r, c]);
    }
  }
  return cells;
}

export function addRandomTile(grid: Grid): Grid {
  const newGrid = grid.map(row => [...row]);
  const empty = getEmptyCells(newGrid);
  if (empty.length === 0) return newGrid;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  newGrid[r][c] = Math.random() < 0.9 ? 2 : 4;
  return newGrid;
}

function slideAndMerge(line: CellValue[]): { result: CellValue[]; score: number } {
  let score = 0;
  const filtered = line.filter(v => v !== 0);
  const result: CellValue[] = [];
  let i = 0;
  while (i < filtered.length) {
    if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
      const merged = filtered[i] * 2;
      result.push(merged);
      score += merged;
      i += 2;
    } else {
      result.push(filtered[i]);
      i++;
    }
  }
  while (result.length < SIZE) {
    result.push(0);
  }
  return { result, score };
}

export function move(grid: Grid, direction: Direction): { newGrid: Grid; score: number; moved: boolean } {
  let totalScore = 0;
  let newGrid = grid.map(row => [...row]);

  if (direction === 'left') {
    for (let r = 0; r < SIZE; r++) {
      const { result, score } = slideAndMerge(newGrid[r]);
      newGrid[r] = result;
      totalScore += score;
    }
  } else if (direction === 'right') {
    for (let r = 0; r < SIZE; r++) {
      const { result, score } = slideAndMerge([...newGrid[r]].reverse());
      newGrid[r] = result.reverse();
      totalScore += score;
    }
  } else if (direction === 'up') {
    for (let c = 0; c < SIZE; c++) {
      const col = newGrid.map(row => row[c]);
      const { result, score } = slideAndMerge(col);
      for (let r = 0; r < SIZE; r++) newGrid[r][c] = result[r];
      totalScore += score;
    }
  } else if (direction === 'down') {
    for (let c = 0; c < SIZE; c++) {
      const col = newGrid.map(row => row[c]).reverse();
      const { result, score } = slideAndMerge(col);
      const reversed = result.reverse();
      for (let r = 0; r < SIZE; r++) newGrid[r][c] = reversed[r];
      totalScore += score;
    }
  }

  const moved = JSON.stringify(newGrid) !== JSON.stringify(grid);
  return { newGrid, score: totalScore, moved };
}

export function hasWon(grid: Grid): boolean {
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === 2048) return true;
    }
  }
  return false;
}

export function isGameOver(grid: Grid): boolean {
  if (getEmptyCells(grid).length > 0) return false;
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const val = grid[r][c];
      if (c + 1 < SIZE && grid[r][c + 1] === val) return false;
      if (r + 1 < SIZE && grid[r + 1][c] === val) return false;
    }
  }
  return true;
}

export function initGame(): Grid {
  let grid = createEmptyGrid();
  grid = addRandomTile(grid);
  grid = addRandomTile(grid);
  return grid;
}
