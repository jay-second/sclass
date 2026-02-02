
export interface Character {
  id: number;
  name: string;
  codeName: string;
  quote: string;
  mbti: string;
  description: string;
  background: string;
  appearance: string;
  imageUrl: string;
  color: string;
}

export interface Ability {
  name: string;
  description: string;
  sideEffect: string;
  rarity: 'Common' | 'Rare' | 'S-Class' | 'Cursed';
}

export type GuidingStatus = number; // 0 to 100

export enum TabType {
  SUMMARY = 'SUMMARY',
  CHECK = 'CHECK',
  BOARD = 'BOARD',
  REVIEW = 'REVIEW',
  EVENT = 'EVENT'
}
