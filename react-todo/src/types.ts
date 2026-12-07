export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  id: number;
  text: string;
  done: boolean;
  priority: Priority;
}