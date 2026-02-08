"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { ChevronLeft, ChevronRight, X, ArrowLeft } from "lucide-react";
import "react-day-picker/dist/style.css";

interface CalendarDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CalendarDrawer({ isOpen, onClose }: CalendarDrawerProps) {
  const [selected, setSelected] = useState<Date | undefined>(new Date(2023, 10, 16));
  const [month, setMonth] = useState<Date>(new Date(2023, 10));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
      
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[9999] backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-[#0A0A0A] text-white z-[10000] shadow-2xl flex flex-col border-l border-white/10"
          >
           
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <button onClick={onClose} className="hover:text-gray-400">
                  <ArrowLeft size={20} />
                </button>
                <h2 className="text-lg font-medium">Calendar</h2>
              </div>
              <button onClick={onClose} className="hover:text-gray-400">
                <X size={20} />
              </button>
            </div>

          
            <div className="flex-1 p-4">
              <DayPicker
  mode="single"
  selected={selected}
  onSelect={setSelected}
  month={month}
  onMonthChange={setMonth}
  showOutsideDays
 
  classNames={{
    months: "w-full",
    month: "space-y-4 w-full",
    month_caption: "flex justify-between items-center px-8 py-4 mb-4", 
    caption_label: "text-md font-bold text-white",
    nav: "flex items-center gap-4",
    button_previous: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100", 
    button_next: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
    month_grid: "w-full border-collapse", 
    weekdays: "grid grid-cols-7 mb-2", 
    weekday: "text-white/40 font-bold text-[10px] uppercase text-center", 
    weeks: "border-t border-white/5",
    week: "grid grid-cols-7", 
    day: "h-20 border-r border-b border-white/5 flex items-start justify-center p-2 relative text-white/80 hover:bg-white/10 transition-colors", 
    selected: "bg-[#4F46E5] text-white font-bold hover:bg-[#4F46E5] opacity-100",
    outside: "text-white/20", 
    today: "text-[#4F46E5] font-bold underline",
  }}
                components={{
  Chevron: ({ orientation }) => {
    if (orientation === "left") return <ChevronLeft size={20} />;
    return <ChevronRight size={20} />;
  },
}}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}