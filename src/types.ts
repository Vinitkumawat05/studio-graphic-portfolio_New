
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  size: 'small' | 'medium' | 'large' | 'tall';
  hasAccent?: boolean;
  subtitle?: string;
}
export const toWorkSlug = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export interface NavItem {
  label: string;
  href: string;
}

export enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  image?: {
    data: string; // base64 string
    mimeType: string;
  };
}
