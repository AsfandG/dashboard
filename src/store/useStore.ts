import { create } from "zustand";

interface User {
  name: string;
  xp: number;
  avatar?: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
}

interface DashboardState {
  // Data State
  user: User | null;
  selectedProject: Project | null;

  // UI State
  activeMenu: string;
  isSidebarOpen: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setSelectedProject: (project: Project | null) => void;
  setActiveMenu: (menu: string) => void;
  toggleSidebar: () => void;
  logout: () => void;
}

export const useStore = create<DashboardState>((set) => ({
  user: {
    name: "Giulia Verdini",
    xp: 500,
    avatar: "https://bachecaa.vercel.app/image/download.jpg",
  }, // Initial mock
  selectedProject: null,
  activeMenu: "Dashboard",
  isSidebarOpen: true,

  setUser: (user) => set({ user }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  setActiveMenu: (menu) => set({ activeMenu: menu }),
  toggleSidebar: () =>
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  logout: () => {
    set({ user: null, selectedProject: null, activeMenu: "Dashboard" });
    console.log("Logged out");
  },
}));
