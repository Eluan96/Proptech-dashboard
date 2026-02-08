import { StaticImageData } from "next/image";

export interface StatItem {
  label: string;
  value: string;
}

export interface SidebarStatsProps {
  title: string;
  stats: { label: string; value: string }[];
  icon: StaticImageData;
}

export interface FeaturedCardProps {
  title: string;
  label: string;
  image: string;
  isActive?: boolean;
}