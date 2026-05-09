import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind classes dynamically
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
