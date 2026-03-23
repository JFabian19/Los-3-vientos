import { Leaf, Flame, Fish, Soup, ChefHat, PlusCircle, Cake, GlassWater, Drumstick, LucideIcon } from 'lucide-react';

export interface CategoryTheme {
  icon: LucideIcon;
  gradient: string;
  borderColor: string;
  badgeBg: string;
  badgeText: string;
  accentLine: string;
  glowColor: string;
}

export const getCategoryTheme = (categoryName: string): CategoryTheme => {
  const lower = categoryName.toLowerCase();

  if (lower.includes('principal')) return {
    icon: Flame,
    gradient: 'from-orange-500 via-amber-500 to-yellow-400',
    borderColor: 'border-orange-400',
    badgeBg: 'bg-gradient-to-r from-orange-500 to-amber-500',
    badgeText: 'text-white',
    accentLine: 'from-orange-500 via-amber-400 to-yellow-300',
    glowColor: 'shadow-orange-400/30',
  };

  if (lower.includes('trío') || lower.includes('trio')) return {
    icon: Leaf,
    gradient: 'from-emerald-500 via-green-500 to-teal-400',
    borderColor: 'border-emerald-400',
    badgeBg: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    badgeText: 'text-white',
    accentLine: 'from-emerald-500 via-green-400 to-teal-300',
    glowColor: 'shadow-emerald-400/30',
  };

  if (lower.includes('parrilla')) return {
    icon: Flame,
    gradient: 'from-red-500 via-rose-500 to-pink-400',
    borderColor: 'border-red-400',
    badgeBg: 'bg-gradient-to-r from-red-500 to-rose-500',
    badgeText: 'text-white',
    accentLine: 'from-red-500 via-rose-400 to-pink-300',
    glowColor: 'shadow-red-400/30',
  };

  if (lower.includes('chaufa')) return {
    icon: ChefHat,
    gradient: 'from-violet-500 via-purple-500 to-fuchsia-400',
    borderColor: 'border-violet-400',
    badgeBg: 'bg-gradient-to-r from-violet-500 to-purple-500',
    badgeText: 'text-white',
    accentLine: 'from-violet-500 via-purple-400 to-fuchsia-300',
    glowColor: 'shadow-violet-400/30',
  };

  if (lower.includes('frito')) return {
    icon: Drumstick,
    gradient: 'from-amber-500 via-yellow-500 to-orange-400',
    borderColor: 'border-amber-400',
    badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-500',
    badgeText: 'text-white',
    accentLine: 'from-amber-500 via-yellow-400 to-orange-300',
    glowColor: 'shadow-amber-400/30',
  };

  if (lower.includes('patarashca')) return {
    icon: Leaf,
    gradient: 'from-lime-500 via-green-500 to-emerald-400',
    borderColor: 'border-lime-400',
    badgeBg: 'bg-gradient-to-r from-lime-500 to-green-500',
    badgeText: 'text-white',
    accentLine: 'from-lime-500 via-green-400 to-emerald-300',
    glowColor: 'shadow-lime-400/30',
  };

  if (lower.includes('juane')) return {
    icon: Leaf,
    gradient: 'from-yellow-500 via-amber-500 to-orange-400',
    borderColor: 'border-yellow-400',
    badgeBg: 'bg-gradient-to-r from-yellow-500 to-amber-500',
    badgeText: 'text-white',
    accentLine: 'from-yellow-500 via-amber-400 to-orange-300',
    glowColor: 'shadow-yellow-400/30',
  };

  if (lower.includes('concentrado')) return {
    icon: Soup,
    gradient: 'from-cyan-500 via-teal-500 to-emerald-400',
    borderColor: 'border-cyan-400',
    badgeBg: 'bg-gradient-to-r from-cyan-500 to-teal-500',
    badgeText: 'text-white',
    accentLine: 'from-cyan-500 via-teal-400 to-emerald-300',
    glowColor: 'shadow-cyan-400/30',
  };

  if (lower.includes('ceviche') || lower.includes('marino') || lower.includes('mar')) return {
    icon: Fish,
    gradient: 'from-blue-500 via-sky-500 to-cyan-400',
    borderColor: 'border-blue-400',
    badgeBg: 'bg-gradient-to-r from-blue-500 to-sky-500',
    badgeText: 'text-white',
    accentLine: 'from-blue-500 via-sky-400 to-cyan-300',
    glowColor: 'shadow-blue-400/30',
  };

  if (lower.includes('criollo')) return {
    icon: Flame,
    gradient: 'from-rose-500 via-red-500 to-orange-400',
    borderColor: 'border-rose-400',
    badgeBg: 'bg-gradient-to-r from-rose-500 to-red-500',
    badgeText: 'text-white',
    accentLine: 'from-rose-500 via-red-400 to-orange-300',
    glowColor: 'shadow-rose-400/30',
  };

  if (lower.includes('porcion')) return {
    icon: PlusCircle,
    gradient: 'from-slate-500 via-gray-500 to-zinc-400',
    borderColor: 'border-slate-400',
    badgeBg: 'bg-gradient-to-r from-slate-600 to-gray-500',
    badgeText: 'text-white',
    accentLine: 'from-slate-500 via-gray-400 to-zinc-300',
    glowColor: 'shadow-slate-400/30',
  };

  if (lower.includes('postre')) return {
    icon: Cake,
    gradient: 'from-pink-500 via-rose-400 to-fuchsia-400',
    borderColor: 'border-pink-400',
    badgeBg: 'bg-gradient-to-r from-pink-500 to-rose-400',
    badgeText: 'text-white',
    accentLine: 'from-pink-500 via-rose-400 to-fuchsia-300',
    glowColor: 'shadow-pink-400/30',
  };

  if (lower.includes('bebida')) return {
    icon: GlassWater,
    gradient: 'from-sky-500 via-blue-400 to-indigo-400',
    borderColor: 'border-sky-400',
    badgeBg: 'bg-gradient-to-r from-sky-500 to-blue-400',
    badgeText: 'text-white',
    accentLine: 'from-sky-500 via-blue-400 to-indigo-300',
    glowColor: 'shadow-sky-400/30',
  };

  // Default Amazonian
  return {
    icon: Leaf,
    gradient: 'from-green-500 via-emerald-500 to-teal-400',
    borderColor: 'border-green-400',
    badgeBg: 'bg-gradient-to-r from-green-500 to-emerald-500',
    badgeText: 'text-white',
    accentLine: 'from-green-500 via-emerald-400 to-teal-300',
    glowColor: 'shadow-green-400/30',
  };
};
