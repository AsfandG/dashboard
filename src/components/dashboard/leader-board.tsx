import { useQuery } from "@tanstack/react-query";

interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  stars: number;
  avatar: string;
}

const Leaderboard = () => {
  const {
    data: users,
    isLoading,
    isError,
  } = useQuery<LeaderboardEntry[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3001/leaderboard");
      if (!response.ok) throw new Error("Failed to fetch leaderboard");
      return response.json();
    },
  });

  if (isLoading)
    return (
      <div className="p-10 text-white text-center">Loading rankings...</div>
    );
  if (isError)
    return (
      <div className="p-10 text-red-400 text-center">
        Error loading leaderboard
      </div>
    );

  return (
    <div className="bg-blue-900 text-white rounded-3xl pb-6">
      <h2 className="text-center text-3xl font-bold mb-6 border-t border-b border-amber-400 mt-6 py-2">
        LEADERBOARD
      </h2>

      <div className="space-y-4 p-3 px-5">
        {users?.map((user, i) => (
          <div
            key={user.id}
            className="bg-white text-[#002B5B] rounded-2xl p-2 flex justify-between items-center shadow-sm border border-gray-100"
          >
            <div className="flex items-center gap-6">
              {/* Rank Number with Circle */}
              <div className="size-6 flex items-center justify-center rounded-full border border-yellow-500">
                <span className="font-bold text-sm text-yellow-600">
                  {i + 1}
                </span>
              </div>

              {/* Avatar with Winner Badge */}
              <div className="relative">
                <img
                  src={user.avatar}
                  className="w-10 h-10 rounded-full border-2 border-blue-100 object-cover"
                  alt="Avatar"
                />
                {/* Badge shown for Top Rank only or as per design */}
                {i === 0 && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#F05454] text-white text-[10px] font-black px-3 py-1 rounded-md italic uppercase tracking-tighter">
                    Winner
                  </div>
                )}
              </div>

              {/* Name and Stars */}
              <div className="flex flex-col ml-2">
                <span className="text-sm font-black tracking-tight">
                  {user.name}
                </span>
                <div className="flex text-yellow-400 text-sm">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < user.stars ? "opacity-100" : "opacity-30"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Points */}
            <span className="text-sm font-medium text-yellow-500/70 mr-4">
              {user.points}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
