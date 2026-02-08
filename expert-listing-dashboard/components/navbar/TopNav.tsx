"use client";
import React, { useState } from 'react';
import Image from "next/image";
import { motion } from "framer-motion";
import BudgetingModal from '../dashboard/BudgetingModal'; // Ensure this path is correct

import LogoIcon from "../../assets/Logo.png";
import CalculatorImg from "../../assets/Budgeting.png";
import CalendarImg from "../../assets/Calendar.png";
import RotateImg from "../../assets/document-text.png";
import WalletImg from "../../assets/wallet-2.png";
import StoreImg from "../../assets/Payout Center.png";
import ProfileImg from "../../assets/Profile 1.png";
import CalendarDrawer from '../dashboard/CalenderDrawer';

export default function TopNav() {
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const actionIcons = [
    { src: CalculatorImg, alt: "Budgeting", onClick: () => setIsBudgetModalOpen(true) },
    { src: CalendarImg, alt: "Calendar", onClick: () => setIsCalendarOpen(true) },
    { src: RotateImg, alt: "History" },
    { src: WalletImg, alt: "Wallet" },
    { src: StoreImg, alt: "Marketplace" },
  ];

  return (
    <>
      <header className="bg-[#1D4D3F] text-white px-4 md:px-8 py-3 flex items-center justify-between">
       
        <div className="flex items-center gap-3 pl-4 md:pl-12">
          <div className="w-32 md:w-40 h-8 relative">
            <Image
              src={LogoIcon}
              alt="Expert Listing Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

       
        <div className="flex items-center gap-4 md:gap-8 pr-4 md:pr-10">
          <div className="flex items-center gap-3 md:gap-4 overflow-x-auto no-scrollbar">
            {actionIcons.map((icon, index) => (
              <div key={index} className="relative group shrink-0">
                
                {icon.alt === "Budgeting" && (
                   <span className="hidden md:block absolute -bottom-10 left-1/2 -translate-x-1/2 bg-black/80 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-[60]">
                     Budgeting
                   </span>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={icon.onClick} // Triggers only for Budgeting icon
                  className="relative w-8 h-8 opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Image
                    src={icon.src}
                    alt={icon.alt}
                    fill
                    className="object-contain"
                  />
                </motion.button>
              </div>
            ))}
          </div>

          <div className="flex items-center">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-white/20 cursor-pointer group">
              <Image
                src={ProfileImg}
                alt="Ahmed Profile"
                fill
                className="object-cover"
                onError={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-white flex items-center justify-center text-[#1D4D3F] font-bold text-lg">
                D
              </div>
            </div>
          </div>
        </div>
      </header>

      <BudgetingModal 
        isOpen={isBudgetModalOpen} 
        onClose={() => setIsBudgetModalOpen(false)} 
      />

      <CalendarDrawer
        isOpen={isCalendarOpen} 
        onClose={() => setIsCalendarOpen(false)} 
      />
    </>
  );
}