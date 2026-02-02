/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  price: string;
  description: string;
  day: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum Section {
  HERO = 'hero',
  COLLECTION = 'collection',
  CONCEPT = 'concept'
}

// UI Component Props
export interface ProductCardProps {
  artist: Product;
  onClick: () => void;
}

export interface AIChatProps {
  className?: string;
}

export interface FluidBackgroundProps {
  className?: string;
}

export interface CustomCursorProps {
  className?: string;
}

export interface GlitchTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  className?: string;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;
