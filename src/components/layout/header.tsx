import { useStore } from "../../store/useStore";

const Header = () => {
  const user = useStore((state) => state.user);

  if (!user) return null;
  return (
    <div className="flex items-center justify-between px-6 py-6 bg-white">
      <div className="flex gap-10">
        <img
          src={"https://bachecaa.vercel.app/image/logo.png"}
          alt=""
          className="w-44 h-16"
        />
        <div className="nunito">
          <h2 className="text-2xl font-bold">Ciao, Dr. Luca!</h2>
          <p className="text-sm text-gray-500">
            Inizia la giornata con un nuovo corso!
          </p>
        </div>

        {/* XP Badge */}
        <div className="relative inline-block w-50">
          {/* Blue back layer */}
          <div className="absolute top-1 left-2 w-full h-14 bg-blue-600 rounded-full" />

          {/* Yellow front */}
          <div className="relative top-2 flex items-center bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full px-6 py-2 pr-14 shadow-md">
            {/* Number */}
            <span className="text-xl font-bold text-gray-900 tracking-wide">
              345
            </span>

            {/* Coin */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-yellow-300 border-4 border-yellow-500 flex items-center justify-center shadow-inner">
              {/* You can replace this with an icon */}
              <span className="text-sm">🪙</span>
            </div>
          </div>
        </div>
      </div>

      {/* Avatar */}
      <img src={user.avatar} className="size-20 rounded-full" />
    </div>
  );
};

export default Header;
