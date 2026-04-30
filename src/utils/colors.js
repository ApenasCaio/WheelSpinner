export const DEFAULT_COLORS = [
  '#FF6B6B',
  '#4ECDC4',
  '#FFD166',
  '#06D6A0',
  '#118AB2',
  '#F78C6B',
  '#A29BFE',
  '#EF476F',
  '#8AC926',
  '#1982C4'
]

export function colorByIndex(index) {
  return DEFAULT_COLORS[index % DEFAULT_COLORS.length]
}

