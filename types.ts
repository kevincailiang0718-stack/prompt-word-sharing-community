export interface User {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
  location?: string;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  description?: string;
  imageUrl: string; // The cover image
  gallery?: string[]; // Array of all images (including cover or additional ones)
  prompt: string;
  negativePrompt?: string;
  tool: string; // e.g., Midjourney, Stable Diffusion
  model?: string; // e.g., v6.0, XL
  tags: string[];
  author: User;
  likes: number;
  views: number;
  createdAt: string;
  comments: Comment[];
}

export type ToolType = 'Midjourney' | 'Stable Diffusion' | 'DALL-E 3' | 'Flux' | 'NijiJourney' | 'Other';

export const AI_TOOLS: ToolType[] = [
  'Midjourney',
  'Stable Diffusion',
  'Flux',
  'DALL-E 3',
  'NijiJourney',
  'Other'
];