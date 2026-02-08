"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Settings, BarChart3, TrendingUp } from "lucide-react";
import CalculatorImg from "../../assets/Budgeting.png";

interface BudgetingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BudgetingModal({ isOpen, onClose }: BudgetingModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
         
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white w-full max-w-[420px] rounded-[32px] overflow-hidden shadow-2xl z-[10000]"
          >
       
            <div className="bg-[#0B1B2B] h-48 flex items-center justify-center relative overflow-hidden">
               
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 to-transparent"></div>
                
                <div className="relative w-20 h-20 border-2 border-white/20 rounded-2xl flex items-center justify-center bg-[#0B1B2B] shadow-inner">
                    <Image 
                        src={CalculatorImg} 
                        alt="Budgeting Icon" 
                        width={40} 
                        height={40} 
                        className="brightness-0 invert opacity-90" 
                    />
                </div>
            </div>

            <div className="p-8 space-y-8">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Settings size={22} className="text-gray-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-[15px] leading-snug">Set up annual budgets by account category</h4>
                    <p className="text-sm text-gray-500 mt-1">Allocate funds across income and expense lines with full visibility.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <TrendingUp size={22} className="text-gray-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-[15px] leading-snug">Track actuals vs budget in real time</h4>
                    <p className="text-sm text-gray-500 mt-1">See how your community is performing against plan, month by month.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <BarChart3 size={22} className="text-gray-400 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-gray-800 text-[15px] leading-snug">Adjust figures and forecast with ease</h4>
                    <p className="text-sm text-gray-500 mt-1">Edit amounts, apply percentage changes, or roll forward last year&apos;s data.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={onClose}
                className="w-full bg-[#1A1A1A] text-white font-bold py-4 rounded-full hover:bg-black transition-all active:scale-95 shadow-lg"
              >
                Create Budget
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}