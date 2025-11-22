export interface Structure {
  id: string;
  name: string;
  category: 'layer' | 'cell' | 'structure' | 'concept';
  shortDescription: string;
  color: string; // Hex color for 3D representation highlight
  layerIndex?: number; // 0 = innermost, 3 = outermost
}

export interface AIExplanation {
  overview: string;
  function: string;
  clinicalSignificance: string;
  microscopicFeatures: string;
}

export enum ViewMode {
  EXPLODE = 'EXPLODE',
  ASSEMBLED = 'ASSEMBLED'
}