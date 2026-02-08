"use client";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  FileText,
  ClipboardList,
  CheckSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import homeImage from "../../assets/Vector (3).png";
import { StaticImageData } from 'next/image';
import BriefcaseImg from '../../assets/Toolbox.png';
import UsersImg from '../../assets/Profile 1.png';
import RequestImg from '../../assets/Article.png';
import ApplicationsImg from '../../assets/Scroll.png';
import TasksImg from '../../assets/task-square.png';

interface NavItem {
  name: string;
  icon: StaticImageData; 
  active?: boolean;
}

const navItems: NavItem[] = [
  { name: "Listings", icon: BriefcaseImg },
  { name: "Users", icon: UsersImg },
  { name: "Request", icon: RequestImg },
  { name: "Applications", icon: ApplicationsImg },
  { name: "Tasks", icon: TasksImg },
];

export default function SubNav() {
  return (
    <nav className="bg-white border-b border-gray-100 overflow-x-auto no-scrollbar">
      <div className=" mx-auto flex items-center justify-between pr-30 pl-20 py-1">
        <div className="text-[#105B48] flex gap-2 bg-[#176D5826] rounded-xl p-2 px-5 ">
          <Image
            src={homeImage}
            alt="Description of image"
            sizes="40"
            className="rounded-lg shadow-lg"
          />
          <h1>Dashboard</h1>
        </div>
        {navItems.map((item) => (
          <button
            key={item.name}
            className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
              item.active
                ? "border-[#1D4D3F] text-[#1D4D3F] bg-[#E8F1EE]"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
           <div className="relative w-5 h-5">
              <Image 
                src={item.icon} 
                alt={item.name}
                className={`${item.active ? '' : 'opacity-60 grayscale'}`} 
              />
            </div>
            <span className="text-sm font-medium">{item.name}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
