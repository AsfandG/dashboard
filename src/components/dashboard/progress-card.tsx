// const ProgressCard = () => {
//   return (
//     <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-28 rounded-2xl px-6 text-white flex items-center justify-between">
//       <img
//         src="https://bachecaa.vercel.app/image/doc.png"
//         alt=""
//         className="w-32 h-28"
//       />
//       <div className="w-full">
//         <div className="bg-white/30 h-4 rounded-full relative">
//           <div className="bg-yellow-300 h-4 w-[60%] rounded-full" />
//         </div>

//         <div className="flex justify-between text-sm mt-2">
//           <span>500 XP</span>
//           <span>800 XP</span>
//         </div>
//       </div>

//       <img
//         src="https://bachecaa.vercel.app/image/appendicamice%203.png"
//         alt=""
//         className="w-32 h-28"
//       />
//     </div>
//   );
// };

// export default ProgressCard;

// const ProgressCard = ({ currentXp = 500, totalXp = 800 }) => {
//   // Calculate percentage (clamped between 0 and 100)
//   const percentage = Math.min(Math.max((currentXp / totalXp) * 100, 0), 100);

//   return (
//     <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-28 rounded-2xl px-6 text-white flex items-center gap-4">
//       <img
//         src="https://bachecaa.vercel.app/image/doc.png"
//         alt="doc"
//         className="w-24 h-24 object-contain"
//       />

//       <div className="flex-1 flex flex-col justify-center">
//         {/* Progress Container */}
//         <div className="relative pt-6">
//           {/* Floating Indicator/Pin */}
//           <div
//             className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
//             style={{ left: `${percentage}%` }}
//           >
//             <div className="bg-white text-blue-600 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">
//               {currentXp}
//             </div>
//             {/* Small triangle pointer */}
//             <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[6px] border-t-white"></div>
//           </div>

//           {/* Background Track */}
//           <div className="bg-white/30 h-4 rounded-full overflow-hidden">
//             {/* Active Progress */}
//             <div
//               className="bg-yellow-300 h-full rounded-full transition-all duration-500 ease-out"
//               style={{ width: `${percentage}%` }}
//             />
//           </div>
//         </div>

//         {/* Labels */}
//         <div className="flex justify-between text-xs mt-1 font-medium">
//           <span>0 XP</span>
//           <span>{totalXp} XP</span>
//         </div>
//       </div>

//       <img
//         src="https://bachecaa.vercel.app/image/appendicamice%203.png"
//         alt="icon"
//         className="w-24 h-24 object-contain"
//       />
//     </div>
//   );
// };

// export default ProgressCard;

import React, { useState, useRef, useEffect, useCallback } from "react";

interface ProgressCardProps {
  initialXp?: number;
  totalXp?: number;
  onChange?: (val: number) => void;
}

const ProgressCard: React.FC<ProgressCardProps> = ({
  initialXp = 500,
  totalXp = 800,
  onChange,
}) => {
  const [currentXp, setCurrentXp] = useState(initialXp);
  const [isDragging, setIsDragging] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const calculateXp = useCallback(
    (clientX: number) => {
      if (!barRef.current) return;

      const rect = barRef.current.getBoundingClientRect();
      const offsetX = clientX - rect.left;
      const rawPercentage = Math.max(0, Math.min(1, offsetX / rect.width));
      const newXp = Math.round(rawPercentage * totalXp);

      setCurrentXp(newXp);
      if (onChange) onChange(newXp);
    },
    [totalXp, onChange],
  );

  // Handle Dragging Logic
  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging) calculateXp(e.clientX);
    },
    [isDragging, calculateXp],
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const percentage = (currentXp / totalXp) * 100;

  return (
    <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-28 rounded-2xl px-6 text-white flex items-center gap-4 select-none">
      <img
        src="https://bachecaa.vercel.app/image/doc.png"
        className="w-24 h-24 object-contain"
        alt="doc"
      />

      <div className="flex-1 flex flex-col justify-center">
        <div className="relative pt-8 pb-2">
          {/* Draggable Indicator */}
          <div
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center cursor-grab active:cursor-grabbing z-10"
            style={{ left: `${percentage}%` }}
            onMouseDown={() => setIsDragging(true)}
          >
            <div className="bg-white text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded shadow-lg border border-blue-200">
              {currentXp}
            </div>
            <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[7px] border-t-white" />
          </div>

          {/* Progress Track */}
          <div
            ref={barRef}
            className="bg-white/30 h-4 rounded-full relative cursor-pointer overflow-hidden"
            onClick={(e) => calculateXp(e.clientX)}
          >
            <div
              className="bg-orange-300 h-full rounded-full transition-all duration-75 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="flex justify-between text-xs mt-1 font-bold">
          <span>0 XP</span>
          <span>{totalXp} XP</span>
        </div>
      </div>

      <img
        src="https://bachecaa.vercel.app/image/appendicamice%203.png"
        className="w-24 h-24 object-contain"
        alt="badge"
      />
    </div>
  );
};

export default ProgressCard;
