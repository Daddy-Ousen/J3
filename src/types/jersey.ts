export interface Colorway {
  id: string;
  name: string;
  subTitle: string;
  primary: string;       // Main body hex color
  secondary: string;     // Collar, trim & accent hex color
  accent: string;        // Numbers, crest highlights
  badgeTone: 'gold' | 'silver' | 'volt' | 'black';
  description: string;
  tag: string;
}

export type KitPattern = 'minimal' | 'speedlines' | 'sash' | 'jacquard' | 'monogram';

export type KitFinish = 'matte' | 'satin-sheen' | 'honeycomb-mesh';

export type CameraViewPreset = 'front' | 'back' | 'collar' | 'iso';

export interface JerseyConfig {
  colorway: Colorway;
  playerName: string;
  playerNumber: string;
  slogan: string;
  pattern: KitPattern;
  finish: KitFinish;
  showCrest: boolean;
  showBackSlogan: boolean;
  badgeMetal: 'gold' | 'chrome' | 'matte-black';
}

export interface ProductItem {
  id: string;
  title: string;
  edition: string;
  price: string;
  tagline: string;
  category: string;
  image: string;
  badge: string;
  colorways: { name: string; hex: string }[];
  specs: string[];
  fabricStory: string;
  inStock: boolean;
  limitedCount: number;
}

export interface SavedJerseyVaultItem {
  id: string;
  timestamp: number;
  config: JerseyConfig;
  previewName: string;
  serialNumber: string;
}
