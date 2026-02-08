"use client";
import React, { useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronLeft, ChevronRight } from "lucide-react";

const data = [
  { name: "Jan", blue: 40, green: 25, red: 10 },
  { name: "Feb", blue: 30, green: 28, red: 15 },
  { name: "Mar", blue: 15, green: 10, red: 8 },
  { name: "Apr", blue: 20, green: 18, red: 12 },
  { name: "May", blue: 12, green: 10, red: 8 },
  { name: "Jun", blue: 45, green: 55, red: 15 },
  { name: "Jul", blue: 25, green: 38, red: 20 },
  { name: "Aug", blue: 28, green: 15, red: 22 },
  { name: "Sep", blue: 35, green: 32, red: 14 },
  { name: "Oct", blue: 25, green: 38, red: 20 },
  { name: "Nov", blue: 28, green: 15, red: 22 },
  { name: "Dec", blue: 35, green: 32, red: 14 },
];

export default function SalesOverviewChart() {
  const scrollRef = useRef<HTMLDivElement>(null);

 
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 200;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full h-full flex items-center group">
      
      <button
        onClick={() => scroll("left")}
        className="absolute -left-8 z-10 w-8 h-8 bg-gray-100/80 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-all"
      >
        <ChevronLeft size={16} className="text-gray-600" />
      </button>

      
      <div
        ref={scrollRef}
        className="w-full h-full overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing"
      >

        <div className="h-full w-[133%] min-w-[600px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: -36, right: 20, left: -20, bottom: 0 }}
              barGap={4}
            >
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke="#F1F5F9"
              />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                ticks={[0, 10, 20, 30, 40, 50]}
                unit="m"
              />
              <Tooltip
                cursor={{ fill: "#F8FAFC" }}
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              />

              <Bar
                dataKey="blue"
                fill="#4F46E5"
                radius={[2, 2, 0, 0]}
                barSize={4}
              />
              <Bar
                dataKey="green"
                fill="#10B981"
                radius={[2, 2, 0, 0]}
                barSize={4}
              />
              <Bar
                dataKey="red"
                fill="#F43F5E"
                radius={[2, 2, 0, 0]}
                barSize={4}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

     
      <button
        onClick={() => scroll("right")}
        className="absolute -right-8 z-10 w-8 h-8 bg-gray-100/80 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-all"
      >
        <ChevronRight size={16} className="text-gray-600" />
      </button>
    </div>
  );
}
