import type { LucideIcon } from 'lucide-react'
import React from 'react'

type colors = {
  green: string,
  amber: string,
  blue: string,
  purple: string
} 
  const colorVariants: colors = {
    green: "text-green-700 bg-green-200", blue: "text-blue-700 bg-blue-200", amber: "text-amber-700 bg-amber-200", purple: "text-purple-700 bg-purple-200"
  } as const;
  type ColorVariant = keyof typeof colorVariants;
export interface StatProps {
  id?: number;
  title: string;
  value: string;
  percentage: string;
  color: ColorVariant;
  icon: LucideIcon;
}
const StatCard = ({title, value, percentage, icon: Icon, color}: StatProps) => {

  
  return (
    <div className='border border-gray-300 bg-white p-6 rounded-lg shadow-sm'>
      <div className='flex justify-between'><p className='text-gray-600'>{title}</p><div className={`p-2 ${colorVariants[color]} rounded-lg`}><Icon /></div></div>
      <p className='text-2xl font-bold'>{value}</p>
      <div className='text-sm flex gap-1'><p className='text-green-500'>{ percentage}</p><p className='text-gray-400'> vs last month</p></div>
    </div>
  )
}

export default StatCard