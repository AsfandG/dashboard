import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// Types
interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

const ActivityList = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // TanStack Query Fetcher
  const {
    data: projects,
    isLoading,
    isError,
  } = useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/projects");
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 bg-gray-200 rounded-2xl w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-red-500 p-4">
        Error loading projects. Ensure json-server is running.
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-2">
      <h2 className="text-white text-xl font-bold mb-6">Test List</h2>

      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-gray-400">
        {projects?.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedId(project.id)}
            className={`
              relative p-5 bg-gray-200 rounded-2xl cursor-pointer transition-all duration-300 flex items-center gap-4 border-2
              ${
                selectedId === project.id
                  ? "bg-white border-blue-500 shadow-xl translate-x-1"
                  : "bg-gray-100/10 border-transparent hover:bg-gray-100/20 text-white"
              }
            `}
          >
            {/* Image Section */}
            <div className="relative shrink-0">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-14 h-14 rounded-full object-cover"
              />
              {selectedId === project.id && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-sm" />
              )}
            </div>

            {/* Text Section */}
            <div className="flex-1 min-w-0">
              <h3
                className={`font-extrabold text-lg truncate ${
                  selectedId === project.id ? "text-blue-600" : "text-blue-600"
                }`}
              >
                {project.title}
              </h3>
              <p
                className={`text-xs line-clamp-2 mt-1 leading-relaxed ${
                  selectedId === project.id ? "text-gray-600" : "text-gray-400"
                }`}
              >
                {project.description}
              </p>
            </div>

            {/* Chevron/Indicator for selected */}
            {selectedId === project.id && (
              <div className="text-blue-500 font-bold text-xl">→</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityList;
