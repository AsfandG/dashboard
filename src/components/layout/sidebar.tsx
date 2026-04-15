import {
  LayoutDashboard,
  ClipboardList,
  Cpu,
  ArchiveRestore,
} from "lucide-react";
import { useStore } from "../../store/useStore";

const Sidebar = () => {
  const { logout } = useStore();
  return (
    <div className="w-64 bg-blue-700 text-white flex flex-col justify-between p-6 rounded-r-4xl">
      <div>
        <h1 className="text-2xl font-bold mb-10">Logica</h1>

        <nav className="space-y-4">
          <button className="w-full bg-gray-900 py-3 rounded-xl">
            Dashboard
          </button>

          <a
            href="#"
            className="flex items-center gap-3 py-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            <ClipboardList size={20} className="text-blue-400" />
            <span>Bacheca annunci</span>
          </a>

          <a
            href="#"
            className="flex items-center gap-3 py-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            <Cpu size={20} className="text-purple-400" />
            <span>Simulatore</span>
          </a>

          <a
            href="#"
            className="flex items-center gap-3 py-2 opacity-80 hover:opacity-100 transition-opacity"
          >
            <ArchiveRestore size={20} className="text-emerald-400" />
            <span>Simulazioni archiviate</span>
          </a>
        </nav>
      </div>

      <button
        onClick={logout}
        className="bg-white text-red-500 py-3 rounded-full"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
