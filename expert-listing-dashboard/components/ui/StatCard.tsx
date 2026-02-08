import { MoveUp, MoveDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  color: string;
}

export default function StatCard({
  title,
  value,
  change,
  color,
}: StatCardProps) {
  const isPositive = change.startsWith("+");

  return (
    <div className="p-4 shadow-sm hover:shadow-md transition-shadow rounded-xl flex flex-col border border-gray-100 bg-white ">
     
      <div>
        <p className={`text-md font-extrabold truncate ${color}`}>{value}</p>
      </div>

      <div className="flex items-center gap-1 mt-2">
        <p className="text-[9.6px] tracking-tight mt-0.5">{title}</p>
        <div
          className={`flex items-center justify-center w-4 h-3 rounded-full p-0.5 ${
            isPositive ? "bg-[#12B76A]" : "bg-[#F04438]"
          }`}
        >
          {isPositive ? (
            <MoveUp size={6} className="text-white" strokeWidth={3} />
          ) : (
            <MoveDown size={6} className="text-white" strokeWidth={3} />
          )}
        </div>
        <span
          className={`text-[10px] font-bold ${
            isPositive ? "text-emerald-500" : "text-rose-500"
          }`}
        >
          {change}
        </span>
      </div>
    </div>
  );
}
