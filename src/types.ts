export type UserRole = 'user' | 'admin';

export interface UserSession {
  name: string;
  department: string;
  role: UserRole;
}

export interface Term {
  id: string;
  name: string;
  fullName: string;
  description: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  creator: string;
  updater: string;
  version: number;
}

export interface TermHistory {
  id: string;
  termId: string;
  version: number;
  name: string;
  fullName: string;
  description: string;
  category: string;
  tags: string[];
  updatedAt: string;
  updater: string;
  editReason: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string; // Used to dynamically map Lucide icons
}

export interface AdminLog {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  details: string;
}
