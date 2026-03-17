import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number, decimals: number = 0): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

export function getStatusColor(score: number): string {
  if (score >= 80) return "text-green-600 bg-green-50"
  if (score >= 60) return "text-amber-600 bg-amber-50"
  return "text-red-600 bg-red-50"
}

export function getStatusBadgeColor(status: string): string {
  switch (status) {
    case 'Excellent':
    case 'Good':
      return "bg-green-100 text-green-800"
    case 'Warning':
    case 'Needs Attention':
      return "bg-amber-100 text-amber-800"
    case 'Critical':
    case 'Poor':
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}
