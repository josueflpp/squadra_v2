import { nanoid } from 'nanoid';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface User {
  id: string;
  name: string;
  avatar: string;
  initials: string;
}

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  columnId: string;
  title: string;
  description?: string;
  priority: Priority;
  assignees: string[]; // User IDs
  labels: string[]; // Label IDs
  tags?: string[]; // Tags
  createdAt: string;
  attachments?: number;
  comments?: number;
  checklist?: { total: number; completed: number };
}

export interface Column {
  id: string;
  boardId: string;
  title: string;
  order: number;
  background?: string;
}

export interface Board {
  id: string;
  title: string;
  description: string;
  color: string; // bg color or image placeholder
  members: string[]; // User IDs
  createdAt: string;
}

// Mock Data
export const USERS: User[] = [
  { id: 'u1', name: 'Ana Silva', avatar: '', initials: 'AS' },
  { id: 'u2', name: 'Carlos Souza', avatar: '', initials: 'CS' },
  { id: 'u3', name: 'Marina Costa', avatar: '', initials: 'MC' },
  { id: 'u4', name: 'Pedro Santos', avatar: '', initials: 'PS' },
];

export const LABELS: Label[] = [
  { id: 'l1', name: 'Design', color: 'bg-pink-500' },
  { id: 'l2', name: 'Dev', color: 'bg-blue-500' },
  { id: 'l3', name: 'Marketing', color: 'bg-yellow-500' },
  { id: 'l4', name: 'Urgente', color: 'bg-red-500' },
];

export const BOARDS: Board[] = [
  { 
    id: 'b1', 
    title: 'Desenvolvimento Plataforma', 
    description: 'Squadra MVP Development', 
    color: 'bg-gradient-to-r from-blue-900 to-slate-900', 
    members: ['u1', 'u2', 'u3'],
    createdAt: new Date().toISOString()
  },
  { 
    id: 'b2', 
    title: 'Campanha de Marketing Q1', 
    description: 'Planejamento e execução', 
    color: 'bg-gradient-to-r from-green-600 to-emerald-900', 
    members: ['u1', 'u4'],
    createdAt: new Date().toISOString()
  },
  { 
    id: 'b3', 
    title: 'Roadmap de Produto', 
    description: 'Planejamento 2025', 
    color: 'bg-gradient-to-r from-indigo-600 to-purple-900', 
    members: ['u2', 'u3'],
    createdAt: new Date().toISOString()
  }
];

export const COLUMNS: Column[] = [
  { id: 'c1', boardId: 'b1', title: 'A Fazer', order: 0 },
  { id: 'c2', boardId: 'b1', title: 'Em Andamento', order: 1 },
  { id: 'c3', boardId: 'b1', title: 'Code Review', order: 2 },
  { id: 'c4', boardId: 'b1', title: 'Concluído', order: 3 },
  // Board 2 columns
  { id: 'c5', boardId: 'b2', title: 'Ideias', order: 0 },
  { id: 'c6', boardId: 'b2', title: 'Produção', order: 1 },
  { id: 'c7', boardId: 'b2', title: 'Publicado', order: 2 },
];

export const TASKS: Task[] = [
  { 
    id: 't1', 
    columnId: 'c1', 
    title: 'Definir arquitetura do Front-end', 
    priority: 'high', 
    assignees: ['u1', 'u2'], 
    labels: ['l2'], 
    tags: ['MVP', 'Crítico'],
    createdAt: new Date().toISOString(),
    checklist: { total: 5, completed: 2 },
    comments: 3
  },
  { 
    id: 't2', 
    columnId: 'c1', 
    title: 'Criar componentes base UI', 
    priority: 'medium', 
    assignees: ['u1'], 
    labels: ['l1', 'l2'], 
    tags: ['Design'],
    createdAt: new Date().toISOString() 
  },
  { 
    id: 't3', 
    columnId: 'c2', 
    title: 'Implementar Drag & Drop', 
    priority: 'urgent', 
    assignees: ['u2'], 
    labels: ['l2'], 
    tags: ['Feature', 'Frontend'],
    createdAt: new Date().toISOString(),
    description: 'Usar biblioteca dnd-kit para melhor performance.'
  },
  { 
    id: 't4', 
    columnId: 'c3', 
    title: 'Integração com API Mock', 
    priority: 'low', 
    assignees: ['u3'], 
    labels: ['l2'], 
    tags: ['Backend'],
    createdAt: new Date().toISOString() 
  },
  { 
    id: 't5', 
    columnId: 'c4', 
    title: 'Kick-off do projeto', 
    priority: 'medium', 
    assignees: ['u1', 'u2', 'u3', 'u4'], 
    labels: [], 
    tags: ['Reunião'],
    createdAt: new Date().toISOString() 
  },
  // Board 2 tasks
  {
    id: 't6',
    columnId: 'c5',
    title: 'Brainstorming temas',
    priority: 'medium',
    assignees: ['u4'],
    labels: ['l3'],
    tags: ['Ideação'],
    createdAt: new Date().toISOString()
  }
];
