import { SidebarStatsProps } from "@/types/dashboard";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function SidebarStats({
  title,
  stats,
  icon,
}: SidebarStatsProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm h-auto min-h-[160px] w-full">
      <div className="flex justify-between items-center mb-5 bg-gray-100 border-b border-gray-100 p-3 rounded-t-2xl">
        <div className="flex gap-2">
          <Image
            src={icon}
            alt={title}
            sizes="40"
            className="rounded-lg shadow-lg"
          />
          <h3 className="mt-1 text-xs">{title}</h3>
        </div>
        <button className="text-xs font-semibold text-blue-600 flex items-center hover:underline">
          View all <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-3">
        {stats.map((stat, idx) => (
          <div key={idx}>
            <p className="text-[11px] mb-3">{stat.label}</p>
            <p className="text-xl font-extrabold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
