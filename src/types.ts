export interface Tool {
  _id?: string;
  name: string;
  description: string;
  url: string;
  category: 'text' | 'image' | 'video' | 'code' | 'other';
  logoUrl?: string;
  company: string;
  pricing: string;
  version: string;
  clickStats?: {
    date: string;
    count: number;
  }[];
}
