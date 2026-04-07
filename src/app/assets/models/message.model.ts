export interface Message {
  id?: number;
  origin: 'user' | 'api_recipe' | 'api';
  content: string;
}
