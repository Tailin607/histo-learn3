import { Structure } from './types';

export const HISTOLOGY_STRUCTURES: Structure[] = [
  {
    id: 'simple_squamous_epithelium',
    name: 'Simple Squamous Epithelium (单层扁平上皮)',
    category: 'layer',
    shortDescription: 'A single layer of flattened cells, like floor tiles. Allows for rapid diffusion and filtration.',
    color: '#ffb6c1',
    layerIndex: 0
  },
  {
    id: 'nucleus',
    name: 'Flattened Nucleus (扁平细胞核)',
    category: 'structure',
    shortDescription: 'The control center of the cell. In squamous cells, it appears flattened and bulges slightly.',
    color: '#8a2be2',
    layerIndex: 0
  },
  {
    id: 'cytoplasm',
    name: 'Cytoplasm (细胞质)',
    category: 'structure',
    shortDescription: 'The thin volume of the cell containing organelles, spread out to minimize diffusion distance.',
    color: '#ffc0cb',
    layerIndex: 0
  },
  {
    id: 'basement_membrane',
    name: 'Basement Membrane (基底膜)',
    category: 'layer',
    shortDescription: 'A thin, fibrous, extracellular matrix of tissue that separates the lining from underlying connective tissue.',
    color: '#40e0d0', // Turquoise
    layerIndex: 1
  },
  {
    id: 'connective_tissue',
    name: 'Connective Tissue (结缔组织)',
    category: 'layer',
    shortDescription: 'Supportive tissue underlying the epithelium, containing blood vessels and nerves.',
    color: '#ffe4b5', // Moccasin
    layerIndex: 2
  },
  {
    id: 'endothelium',
    name: 'Endothelium (内皮)',
    category: 'concept',
    shortDescription: 'Simple squamous epithelium lining the interior of blood vessels and lymphatic vessels.',
    color: '#e6e6fa',
    layerIndex: 0
  },
  {
    id: 'mesothelium',
    name: 'Mesothelium (间皮)',
    category: 'concept',
    shortDescription: 'Simple squamous epithelium that lines the pleura, peritoneum, and pericardium.',
    color: '#e6e6fa',
    layerIndex: 0
  }
];