// src/context/AppContext.tsx
"use client";
import { createContext, useContext, useState, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';

export type User = { id: string; name: string; department: string; role: string; status: 'Active' | 'Inactive' };
export type Task = { id: string; userId: string; title: string; description: string; deadline: string; status: 'Pending' | 'In Progress' | 'Completed' };
type Department = { id: string; name: string };

interface AppContextType {
  users: User[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, updatedUser: Partial<User>) => void;
  deleteUser: (id: string) => void;
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'status'>) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  departments: Department[];
  addDepartment: (dept: Omit<Department, 'id'>) => void; // Optional, but for completeness
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>([
    { id: uuidv4(), name: 'John Doe', department: 'Engineering', role: 'Developer', status: 'Active' },
    { id: uuidv4(), name: 'Jane Smith', department: 'Marketing', role: 'Manager', status: 'Active' },
  ]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [departments, setDepartments] = useState<Department[]>([
    { id: uuidv4(), name: 'Engineering' },
    { id: uuidv4(), name: 'Marketing' },
  ]);

  const addUser = (user: Omit<User, 'id'>) => {
    setUsers([...users, { id: uuidv4(), ...user }]);
  };

  const updateUser = (id: string, updatedUser: Partial<User>) => {
    setUsers(users.map(u => (u.id === id ? { ...u, ...updatedUser } : u)));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const addTask = (task: Omit<Task, 'id' | 'status'>) => {
    setTasks([...tasks, { id: uuidv4(), status: 'Pending', ...task }]);
  };

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, status } : t)));
  };

  const addDepartment = (dept: Omit<Department, 'id'>) => {
    setDepartments([...departments, { id: uuidv4(), ...dept }]);
  };

  return (
    <AppContext.Provider value={{ users, addUser, updateUser, deleteUser, tasks, addTask, updateTaskStatus, departments, addDepartment }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};