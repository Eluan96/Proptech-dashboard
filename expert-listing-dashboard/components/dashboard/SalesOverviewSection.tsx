"use client";
import React, { useState } from "react";
import SalesOverviewChart from "./SalesOverviewChart"; 
import StatCard from "../ui/StatCard";

export default function SalesOverviewSection() {
  const [activeTab, setActiveTab] = useState("1 Year");

  return (
    <div className="bg-white p-4 px-6 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row justify-between mb-2">
        <div className="mb-4 md:mb-0">
          <h3 className="text-lg font-bold text-gray-800">Sales Overview</h3>
          <p className="text-xs text-gray-400">
            Showing overview Jan 2022 - Sep 2022
          </p>
        </div>
        <div className="flex flex-col items-end w-full md:w-auto">
          <div className="shadow-3xl rounded-3xl border p-3 items-center text-center mb-5 w-full md:w-42 border-gray-200">
            <button>

            <h1 className="text-black text-xs">View Transactions</h1>
            </button>
          </div>
          <div className="flex p-1 rounded-xl mt-4 md:mt-0 self-start w-full md:w-auto overflow-x-auto">
            {["1 Week", "1 Month", "1 Year"].map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`flex-1 md:flex-none px-4 py-1.5 text-sm rounded-lg transition-all whitespace-nowrap border ${t === activeTab ? "bg-gray-200 shadow-md border-gray-300" : "text-gray-500 hover:text-gray-800 border-transparent"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full border-t border-gray-200 pt-4">
      
        <div className="p-4 w-full shadow-lg h-[350px] lg:h-auto">
          <SalesOverviewChart />
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full w-full items-center">
          <StatCard
            title="Total Inflow"
            value="₦120,000,000.00"
            change="+2.5%"
            color="text-[#4545FE]"
          />
          <StatCard
            title="MRR"
            value="₦50,000,000.00"
            change="+2.5%"
            color="text-[#12B76A]"
          />
          <StatCard
            title="Commission Revenue"
            value="₦200,000,000.00"
            change="+0.5%"
            color="text-[#14B8A6]"
          />
          <StatCard
            title="GMV"
            value="₦100,000,000.00"
            change="-0.5%"
            color="text-[#F04438]"
          />
        </div>
      </div>
    </div>
  );
}
