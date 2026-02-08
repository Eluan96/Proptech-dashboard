"use client";

import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import Image, { StaticImageData } from "next/image";

interface FeaturedCardProps {
  title: string;
  label: string;
  image: string | StaticImageData;
  showChat?: boolean;
}

export default function FeaturedCard({
  title,
  label,
  image,
  showChat,
}: FeaturedCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="relative group h-[280px] rounded-2xl overflow-hidden cursor-pointer shadow-lg"
    >
      
      <Image
        src={image}
        alt={title}
        fill
        sizes="60"
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />

      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      
      <div className="absolute bottom-0 left-0 p-5 w-full">
        <p className="text-[10px] font-bold text-white/80 tracking-widest uppercase mb-1">
          {label}
        </p>
        <h4 className="text-white font-bold text-lg leading-tight">{title}</h4>

       
        <div className="flex items-center justify-center gap-1 mt-3">
          {[1, 2, 3, 4].map((dot) => (
            <div
              key={dot}
              className={`h-1.5 rounded-full transition-all ${dot === 1 ? "w-4 bg-white" : "w-1.5 bg-white/40"}`}
            />
          ))}
        </div>
      </div>

      
      {showChat && (
        <div className="absolute top-4 right-4 bg-gray-900/80 p-2 rounded-full text-white">
          <MessageSquare size={18} />
        </div>
      )}
    </motion.div>
  );
}
